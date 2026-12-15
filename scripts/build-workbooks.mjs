#!/usr/bin/env node
// Builds dist/ai-software-acceptance-{en,hu,de}.xlsx from data/*.json.
//
// Sheets: Summary (project details, readiness by area, Go / Hold / No-Go gate),
// Checklist (26 checks), Vendor Scorecard, Handover & Training log (EU AI Act
// Art. 4 evidence) and FDE Spec (decision table + access agreement).
// Every number is a live formula; rows marked N/A drop out of the denominators.
//
// Run with: npm run build:workbooks

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ExcelJS from "exceljs";
import { checklist, evaluateGate, fde, LOCALES, ROOT, UI, workbookLabels } from "./lib/data.mjs";

const FONT = "Arial";
const C = {
  ink: "FF111827",
  body: "FF374151",
  muted: "FF6B7280",
  rule: "FFE5E7EB",
  headerFill: "FFF3F4F6",
  input: "FFEEF4FF",
  passFill: "FFE7F5EC",
  passInk: "FF166534",
  fixFill: "FFFEF3C7",
  fixInk: "FF92400E",
  blockFill: "FFFDE2E1",
  blockInk: "FF991B1B",
  naFill: "FFF3F4F6",
  naInk: "FF6B7280",
};

const HAIR = { style: "thin", color: { argb: C.rule } };
const INK = { style: "medium", color: { argb: C.ink } };

const font = (opts = {}) => ({ name: FONT, size: 10, color: { argb: C.body }, ...opts });
const fill = (argb) => ({ type: "pattern", pattern: "solid", fgColor: { argb } });

/** Excel string literal inside a formula. */
const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
/** Sheet reference for formulas. */
const ref = (name) => `'${name.replace(/'/g, "''")}'`;

function heading(ws, title, subtitle, lastCol) {
  ws.getCell("A1").value = title;
  ws.getCell("A1").font = font({ size: 18, bold: true, color: { argb: C.ink } });
  ws.getRow(1).height = 30;
  ws.mergeCells(1, 1, 1, lastCol);
  ws.getCell("A2").value = subtitle;
  ws.getCell("A2").font = font({ color: { argb: C.muted } });
  ws.getCell("A2").alignment = { wrapText: true, vertical: "top" };
  ws.mergeCells(2, 1, 2, lastCol);
  ws.getRow(2).height = 30;
  for (let c = 1; c <= lastCol; c++) ws.getCell(2, c).border = { bottom: INK };
}

function headerRow(ws, rowNumber, labels, startCol = 1) {
  const row = ws.getRow(rowNumber);
  labels.forEach((label, i) => {
    const cell = row.getCell(startCol + i);
    cell.value = label;
    cell.font = font({ bold: true, color: { argb: C.ink } });
    cell.fill = fill(C.headerFill);
    cell.border = { bottom: INK };
    cell.alignment = { vertical: "middle", wrapText: true };
  });
  row.height = 22;
}

function section(ws, rowNumber, label, lastCol) {
  const cell = ws.getCell(rowNumber, 1);
  cell.value = label;
  cell.font = font({ size: 12, bold: true, color: { argb: C.ink } });
  for (let c = 1; c <= lastCol; c++) ws.getCell(rowNumber, c).border = { bottom: HAIR };
  ws.getRow(rowNumber).height = 22;
}

function bodyCell(cell, value, opts = {}) {
  cell.value = value;
  cell.font = font(opts.font);
  cell.alignment = { vertical: "top", wrapText: true, ...(opts.alignment ?? {}) };
  cell.border = { bottom: HAIR };
  if (opts.input) cell.fill = fill(C.input);
  if (opts.numFmt) cell.numFmt = opts.numFmt;
}

/** Rough row height for wrapped text: ~1 line per (column width * 1.15) chars. */
function fitHeight(ws, row, cols, min = 18) {
  let lines = 1;
  for (const c of cols) {
    const v = ws.getCell(row, c).value;
    if (typeof v !== "string") continue;
    const width = ws.getColumn(c).width ?? 10;
    lines = Math.max(lines, Math.ceil(v.length / (width * 1.15)));
  }
  ws.getRow(row).height = Math.max(min, lines * 13 + 6);
}

function statusFormatting(ws, range, s) {
  const rule = (text, bg, ink, bold = true) => ({
    type: "cellIs",
    operator: "equal",
    formulae: [q(text)],
    style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: bg } }, font: { bold, color: { argb: ink } } },
  });
  ws.addConditionalFormatting({
    ref: range,
    rules: [
      rule(s.pass, C.passFill, C.passInk),
      rule(s.fix, C.fixFill, C.fixInk),
      rule(s.blocker, C.blockFill, C.blockInk),
      rule(s.na, C.naFill, C.naInk, false),
    ],
  });
}

function pageSetup(ws, footer) {
  ws.pageSetup = {
    orientation: "landscape",
    paperSize: 9,
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.6, header: 0.2, footer: 0.3 },
  };
  ws.headerFooter.oddFooter = `&L${footer.replace(/&/g, "&&")}&R&P / &N`;
  ws.views = [{ showGridLines: false }];
}

export const LAYOUT = {
  checklist: { header: 4, first: 5, last: 4 + checklist.items.length },
  summary: { kpiRow: 14, verdictRow: 17, areaHeader: 20, areaFirst: 21 },
  scorecard: { header: 5, first: 6 },
  handover: { kpiRow: 5, assetHeader: 8, assetFirst: 9, trainingHeaderOffset: 3 },
};

export async function buildWorkbook(locale, outDir = path.join(ROOT, "dist")) {
  const L = workbookLabels.labels[locale];
  const ui = UI[locale];
  const S = Object.fromEntries(Object.entries(checklist.statuses).map(([k, v]) => [k, v[locale]]));
  const P = Object.fromEntries(Object.entries(checklist.priorities).map(([k, v]) => [k, v[locale]]));
  const categories = [...checklist.categories].sort((a, b) => a.order - b.order);
  const items = categories.flatMap((cat) => checklist.items.filter((i) => i.category === cat.id));
  const initial = evaluateGate();

  const wb = new ExcelJS.Workbook();
  wb.creator = "ai-software-acceptance-kit";
  wb.title = L.title;
  wb.created = new Date(Date.UTC(2026, 0, 1));
  wb.modified = wb.created;
  wb.calcProperties.fullCalcOnLoad = true;

  const wsSum = wb.addWorksheet(L.sheets.summary, { properties: { tabColor: { argb: C.ink } } });
  const wsChk = wb.addWorksheet(L.sheets.checklist);
  const wsSc = wb.addWorksheet(L.sheets.scorecard);
  const wsHo = wb.addWorksheet(L.sheets.handover);
  const wsFde = wb.addWorksheet(L.sheets.fde);
  const chk = ref(L.sheets.checklist);
  const ho = ref(L.sheets.handover);

  // ---------------------------------------------------------------- Checklist
  {
    const ws = wsChk;
    const { header, first, last } = LAYOUT.checklist;
    ws.columns = [
      { width: 9 }, { width: 22 }, { width: 12 }, { width: 34 }, { width: 46 }, { width: 46 }, { width: 40 },
      { width: 14 }, { width: 16 }, { width: 13 }, { width: 28 },
    ];
    heading(ws, L.checklist.title, L.checklist.subtitle, 11);
    headerRow(ws, header, L.checklist.columns);
    const statusList = `"${[S.pass, S.fix, S.blocker, S.open, S.na].join(",")}"`;
    items.forEach((item, i) => {
      const r = first + i;
      const cat = categories.find((c) => c.id === item.category);
      const row = ws.getRow(r);
      bodyCell(row.getCell(1), item.id, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(row.getCell(2), `${cat.order}. ${cat.title[locale]}`, { font: { color: { argb: C.muted } } });
      bodyCell(row.getCell(3), P[item.priority], { font: { bold: item.priority === "must", color: { argb: C.ink } } });
      bodyCell(row.getCell(4), item.title[locale], { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(row.getCell(5), item.howToCheck[locale]);
      bodyCell(row.getCell(6), item.expectedPass[locale]);
      bodyCell(row.getCell(7), item.redFlag[locale]);
      bodyCell(row.getCell(8), S.open, { input: true });
      row.getCell(8).dataValidation = {
        type: "list",
        allowBlank: false,
        formulae: [statusList],
        showErrorMessage: true,
        errorStyle: "stop",
      };
      bodyCell(row.getCell(9), null, { input: true });
      bodyCell(row.getCell(10), null, { input: true, numFmt: "yyyy-mm-dd" });
      row.getCell(10).dataValidation = { type: "date", operator: "greaterThan", allowBlank: true, formulae: [new Date(Date.UTC(2000, 0, 1))] };
      bodyCell(row.getCell(11), null, { input: true });
      fitHeight(ws, r, [4, 5, 6, 7]);
    });
    statusFormatting(ws, `H${first}:H${last}`, S);
    ws.autoFilter = { from: { row: header, column: 1 }, to: { row: last, column: 11 } };
    pageSetup(ws, L.footer);
    ws.views = [{ state: "frozen", xSplit: 1, ySplit: header, showGridLines: false }];
    ws.pageSetup.printTitlesRow = `${header}:${header}`;
  }

  const { first: cf, last: cl } = LAYOUT.checklist;
  const catRng = `${chk}!$B$${cf}:$B$${cl}`;
  const prioRng = `${chk}!$C$${cf}:$C$${cl}`;
  const statRng = `${chk}!$H$${cf}:$H$${cl}`;

  // ------------------------------------------------------- Handover & Training
  const hoLayout = (() => {
    const { kpiRow, assetHeader, assetFirst } = LAYOUT.handover;
    const assetLast = assetFirst + L.handover.assets.length - 1;
    const trainingSection = assetLast + 2;
    const trainingHeader = trainingSection + 1;
    const trainingFirst = trainingHeader + 1;
    const trainingLast = trainingFirst + L.handover.trainings.length - 1;
    return { kpiRow, assetHeader, assetFirst, assetLast, trainingSection, trainingHeader, trainingFirst, trainingLast };
  })();
  {
    const ws = wsHo;
    const H = hoLayout;
    const A = L.handover.assetStatuses;
    const T = L.handover.trainingStatuses;
    ws.columns = [{ width: 44 }, { width: 40 }, { width: 18 }, { width: 13 }, { width: 24 }, { width: 15 }, { width: 30 }];
    heading(ws, L.handover.title, L.handover.subtitle, 7);

    const kpiCells = [
      [1, L.handover.kpis[0], `IFERROR(COUNTIF($F$${H.assetFirst}:$F$${H.assetLast},${q(A.done)})/(ROWS($F$${H.assetFirst}:$F$${H.assetLast})-COUNTIF($F$${H.assetFirst}:$F$${H.assetLast},${q(A.na)})),0)`, "0%", 0],
      [3, L.handover.kpis[1], `IFERROR(COUNTIF($F$${H.trainingFirst}:$F$${H.trainingLast},${q(T.done)})/(ROWS($F$${H.trainingFirst}:$F$${H.trainingLast})-COUNTIF($F$${H.trainingFirst}:$F$${H.trainingLast},${q(T.na)})),0)`, "0%", 0],
      [5, L.handover.kpis[2], `SUMIFS($E$${H.trainingFirst}:$E$${H.trainingLast},$F$${H.trainingFirst}:$F$${H.trainingLast},${q(T.done)})`, "0", 0],
    ];
    for (const [col, label, formula, numFmt, result] of kpiCells) {
      const l = ws.getCell(H.kpiRow - 1, col);
      l.value = label;
      l.font = font({ color: { argb: C.muted } });
      const v = ws.getCell(H.kpiRow, col);
      v.value = { formula, result };
      v.numFmt = numFmt;
      v.font = font({ size: 20, bold: true, color: { argb: C.ink } });
      v.alignment = { horizontal: "left" };
    }
    ws.getRow(H.kpiRow).height = 30;

    section(ws, H.assetHeader - 1, L.handover.sectionA, 7);
    headerRow(ws, H.assetHeader, L.handover.columnsA);
    L.handover.assets.forEach((a, i) => {
      const r = H.assetFirst + i;
      const row = ws.getRow(r);
      bodyCell(row.getCell(1), a.asset, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(row.getCell(2), a.location, { font: { color: { argb: C.muted } } });
      bodyCell(row.getCell(3), null, { input: true });
      bodyCell(row.getCell(4), null, { input: true, numFmt: "yyyy-mm-dd" });
      bodyCell(row.getCell(5), a.proof);
      bodyCell(row.getCell(6), A.pending, { input: true });
      row.getCell(6).dataValidation = { type: "list", allowBlank: false, formulae: [`"${[A.done, A.pending, A.na].join(",")}"`] };
      bodyCell(row.getCell(7), null, { input: true });
      fitHeight(ws, r, [1, 2, 5]);
    });
    ws.addConditionalFormatting({
      ref: `F${H.assetFirst}:F${H.assetLast}`,
      rules: [
        { type: "cellIs", operator: "equal", formulae: [q(A.done)], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.passFill } }, font: { bold: true, color: { argb: C.passInk } } } },
        { type: "cellIs", operator: "equal", formulae: [q(A.na)], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.naFill } }, font: { color: { argb: C.naInk } } } },
      ],
    });

    section(ws, H.trainingSection, L.handover.sectionB, 7);
    headerRow(ws, H.trainingHeader, L.handover.columnsB);
    L.handover.trainings.forEach((t, i) => {
      const r = H.trainingFirst + i;
      const row = ws.getRow(r);
      bodyCell(row.getCell(1), t.audience, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(row.getCell(2), t.scope);
      bodyCell(row.getCell(3), null, { input: true });
      bodyCell(row.getCell(4), null, { input: true, numFmt: "yyyy-mm-dd" });
      bodyCell(row.getCell(5), null, { input: true, numFmt: "0" });
      row.getCell(5).dataValidation = { type: "whole", operator: "greaterThanOrEqual", allowBlank: true, formulae: [0] };
      bodyCell(row.getCell(6), T.pending, { input: true });
      row.getCell(6).dataValidation = { type: "list", allowBlank: false, formulae: [`"${[T.done, T.scheduled, T.pending, T.na].join(",")}"`] };
      bodyCell(row.getCell(7), null, { input: true });
      fitHeight(ws, r, [1, 2]);
    });
    ws.addConditionalFormatting({
      ref: `F${H.trainingFirst}:F${H.trainingLast}`,
      rules: [
        { type: "cellIs", operator: "equal", formulae: [q(T.done)], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.passFill } }, font: { bold: true, color: { argb: C.passInk } } } },
        { type: "cellIs", operator: "equal", formulae: [q(T.scheduled)], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.fixFill } }, font: { color: { argb: C.fixInk } } } },
        { type: "cellIs", operator: "equal", formulae: [q(T.na)], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.naFill } }, font: { color: { argb: C.naInk } } } },
      ],
    });
    pageSetup(ws, L.footer);
  }

  // ---------------------------------------------------------- Vendor Scorecard
  const scLayout = (() => {
    const { header, first } = LAYOUT.scorecard;
    const last = first + L.scorecard.rows.length - 1;
    return { header, first, last, weightRow: last + 1, coverageRow: last + 2, scoreRow: last + 3, leaderRow: last + 4 };
  })();
  {
    const ws = wsSc;
    const X = scLayout;
    ws.columns = [{ width: 52 }, { width: 9 }, { width: 15 }, { width: 15 }, { width: 15 }, { width: 50 }];
    heading(ws, L.scorecard.title, L.scorecard.subtitle, 6);
    ws.getCell("A3").value = L.scorecard.scale;
    ws.getCell("A3").font = font({ size: 9, color: { argb: C.muted } });
    ws.mergeCells(3, 1, 3, 6);
    headerRow(ws, X.header, L.scorecard.columns);
    for (const c of [3, 4, 5]) {
      ws.getCell(X.header, c).fill = fill(C.input);
      ws.getCell(X.header, c).alignment = { horizontal: "center", vertical: "middle" };
    }
    L.scorecard.rows.forEach((row, i) => {
      const r = X.first + i;
      bodyCell(ws.getCell(r, 1), row.criterion, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(ws.getCell(r, 2), row.weight, { input: true, numFmt: "0", alignment: { horizontal: "center" } });
      for (const c of [3, 4, 5]) {
        bodyCell(ws.getCell(r, c), null, { input: true, numFmt: "0", alignment: { horizontal: "center" } });
        ws.getCell(r, c).dataValidation = {
          type: "whole",
          operator: "between",
          allowBlank: true,
          formulae: [1, 5],
          showErrorMessage: true,
          error: "1-5",
        };
      }
      bodyCell(ws.getCell(r, 6), row.evidence, { font: { color: { argb: C.muted } } });
      fitHeight(ws, r, [1, 6]);
    });
    const weights = `$B$${X.first}:$B$${X.last}`;
    const totalWeight = L.scorecard.rows.reduce((s, r) => s + r.weight, 0);
    bodyCell(ws.getCell(X.weightRow, 1), L.totalLabel, { font: { bold: true, color: { argb: C.ink } } });
    bodyCell(ws.getCell(X.weightRow, 2), { formula: `SUM(${weights})`, result: totalWeight }, { numFmt: "0", alignment: { horizontal: "center" }, font: { bold: true } });
    bodyCell(ws.getCell(X.coverageRow, 1), L.scorecard.coverage);
    bodyCell(ws.getCell(X.scoreRow, 1), L.scorecard.total, { font: { bold: true, color: { argb: C.ink } } });
    for (const c of [3, 4, 5]) {
      const col = ws.getColumn(c).letter;
      const scores = `${col}${X.first}:${col}${X.last}`;
      bodyCell(ws.getCell(X.coverageRow, c), { formula: `COUNT(${scores})&" / "&ROWS(${scores})`, result: `0 / ${L.scorecard.rows.length}` }, { alignment: { horizontal: "center" } });
      bodyCell(
        ws.getCell(X.scoreRow, c),
        {
          formula: `IF(SUMPRODUCT(${weights},--(${scores}<>""))=0,"",ROUND(SUMPRODUCT(${weights},${scores})/(5*SUMPRODUCT(${weights},--(${scores}<>"")))*100,1))`,
          result: "",
        },
        { numFmt: "0.0", alignment: { horizontal: "center" }, font: { size: 14, bold: true, color: { argb: C.ink } } },
      );
    }
    bodyCell(ws.getCell(X.leaderRow, 1), L.scorecard.leader, { font: { bold: true, color: { argb: C.ink } } });
    bodyCell(
      ws.getCell(X.leaderRow, 3),
      { formula: `IF(COUNT(C${X.scoreRow}:E${X.scoreRow})=0,"—",INDEX(C${X.header}:E${X.header},MATCH(MAX(C${X.scoreRow}:E${X.scoreRow}),C${X.scoreRow}:E${X.scoreRow},0)))`, result: "—" },
      { font: { bold: true, color: { argb: C.ink } } },
    );
    ws.mergeCells(X.leaderRow, 3, X.leaderRow, 5);
    ws.addConditionalFormatting({
      ref: `B${X.weightRow}`,
      rules: [
        {
          type: "cellIs",
          operator: "notEqual",
          formulae: ["100"],
          style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.fixFill } }, font: { bold: true, color: { argb: C.fixInk } } },
        },
      ],
    });
    pageSetup(ws, L.footer);
  }

  // ------------------------------------------------------------------ Summary
  {
    const ws = wsSum;
    const { kpiRow, verdictRow, areaHeader, areaFirst } = LAYOUT.summary;
    const areaLast = areaFirst + categories.length - 1;
    const totalRow = areaLast + 1;
    ws.columns = [{ width: 46 }, { width: 10 }, { width: 12 }, { width: 10 }, { width: 10 }, { width: 10 }, { width: 12 }];
    heading(ws, L.title, L.subtitle, 7);

    section(ws, 4, L.sections.project, 7);
    L.metaFields.forEach((field, i) => {
      const r = 5 + i;
      bodyCell(ws.getCell(r, 1), field, { font: { color: { argb: C.muted } } });
      for (let c = 2; c <= 7; c++) bodyCell(ws.getCell(r, c), null, { input: true });
      ws.mergeCells(r, 2, r, 7);
      if (i === 2) ws.getCell(r, 2).dataValidation = { type: "list", allowBlank: true, formulae: [`"${L.stageOptions.join(",")}"`] };
      if (i === 5) ws.getCell(r, 2).numFmt = "yyyy-mm-dd";
    });

    // KPI strip
    const kpis = [
      [1, L.kpis.readiness, `G${totalRow}`, "0%", initial.readiness],
      [3, L.kpis.mustOpen, `COUNTIFS(${prioRng},${q(P.must)},${statRng},"<>"&${q(S.pass)},${statRng},"<>"&${q(S.na)})`, "0", initial.mustOpen],
      [5, L.kpis.blockers, `F${totalRow}`, "0", initial.blockers],
      [
        7,
        L.kpis.handover,
        `TEXT(${ho}!A${hoLayout.kpiRow},"0%")&" / "&TEXT(${ho}!C${hoLayout.kpiRow},"0%")`,
        "@",
        "0% / 0%",
      ],
    ];
    for (const [col, label, formula, numFmt, result] of kpis) {
      const l = ws.getCell(kpiRow - 1, col);
      l.value = label;
      l.font = font({ color: { argb: C.muted } });
      const v = ws.getCell(kpiRow, col);
      v.value = { formula, result };
      v.numFmt = numFmt;
      v.font = font({ size: 20, bold: true, color: { argb: C.ink } });
      v.alignment = { horizontal: "left" };
    }
    ws.getRow(kpiRow).height = 32;

    // Gate verdict
    const readinessCell = `A${kpiRow}`;
    const mustCell = `C${kpiRow}`;
    const blockerCell = `E${kpiRow}`;
    const V = L.verdict;
    const initialVerdict = {
      "no-go": V.noGo,
      hold:
        initial.mustOpen > 0
          ? `${V.holdPrefix}${initial.mustOpen}${V.holdSuffix}`
          : V.review,
      go: V.go,
    }[initial.verdict];
    const verdict = ws.getCell(verdictRow, 1);
    verdict.value = {
      formula: `IF(${blockerCell}>0,${q(V.noGo)},IF(${mustCell}>0,${q(V.holdPrefix)}&${mustCell}&${q(V.holdSuffix)},IF(${readinessCell}>=${checklist.gate.readinessThreshold},${q(V.go)},${q(V.review)})))`,
      result: initialVerdict,
    };
    verdict.font = font({ size: 12, bold: true, color: { argb: C.ink } });
    verdict.alignment = { vertical: "middle", wrapText: true };
    ws.mergeCells(verdictRow, 1, verdictRow, 7);
    ws.getRow(verdictRow).height = 30;
    for (let c = 1; c <= 7; c++) ws.getCell(verdictRow, c).border = { top: INK, bottom: INK };
    ws.addConditionalFormatting({
      ref: `A${verdictRow}:G${verdictRow}`,
      rules: [
        { type: "expression", formulae: [`$E$${kpiRow}>0`], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.blockFill } }, font: { bold: true, color: { argb: C.blockInk } } } },
        { type: "expression", formulae: [`$C$${kpiRow}>0`], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.fixFill } }, font: { bold: true, color: { argb: C.fixInk } } } },
        { type: "expression", formulae: [`$A$${kpiRow}>=${checklist.gate.readinessThreshold}`], style: { fill: { type: "pattern", pattern: "solid", bgColor: { argb: C.passFill } }, font: { bold: true, color: { argb: C.passInk } } } },
      ],
    });

    // Readiness by area
    section(ws, areaHeader - 1, L.sections.areas, 7);
    headerRow(ws, areaHeader, L.areaCols);
    categories.forEach((cat, i) => {
      const r = areaFirst + i;
      const n = checklist.items.filter((x) => x.category === cat.id).length;
      const label = `${cat.order}. ${cat.title[locale]}`;
      bodyCell(ws.getCell(r, 1), label, { font: { bold: true, color: { argb: C.ink } } });
      const cells = [
        [`COUNTIF(${catRng},$A${r})`, n],
        [`B${r}-COUNTIFS(${catRng},$A${r},${statRng},${q(S.na)})`, n],
        [`COUNTIFS(${catRng},$A${r},${statRng},${q(S.pass)})`, 0],
        [`COUNTIFS(${catRng},$A${r},${statRng},${q(S.fix)})`, 0],
        [`COUNTIFS(${catRng},$A${r},${statRng},${q(S.blocker)})`, 0],
        [`IF(C${r}=0,0,D${r}/C${r})`, 0],
      ];
      cells.forEach(([formula, result], j) => {
        bodyCell(ws.getCell(r, 2 + j), { formula, result }, { numFmt: j === 5 ? "0%" : "0", alignment: { horizontal: "center" } });
      });
    });
    bodyCell(ws.getCell(totalRow, 1), L.totalLabel, { font: { bold: true, color: { argb: C.ink } } });
    ["B", "C", "D", "E", "F"].forEach((col, j) => {
      const result = j < 2 ? checklist.items.length : 0;
      bodyCell(ws.getCell(`${col}${totalRow}`), { formula: `SUM(${col}${areaFirst}:${col}${areaLast})`, result }, { numFmt: "0", alignment: { horizontal: "center" }, font: { bold: true, color: { argb: C.ink } } });
    });
    bodyCell(ws.getCell(`G${totalRow}`), { formula: `IF(C${totalRow}=0,0,D${totalRow}/C${totalRow})`, result: 0 }, { numFmt: "0%", alignment: { horizontal: "center" }, font: { bold: true, color: { argb: C.ink } } });
    for (let c = 1; c <= 7; c++) ws.getCell(totalRow, c).border = { top: INK, bottom: HAIR };
    ws.addConditionalFormatting({
      ref: `F${areaFirst}:F${totalRow}`,
      rules: [{ type: "cellIs", operator: "greaterThan", formulae: ["0"], style: { font: { bold: true, color: { argb: C.blockInk } } } }],
    });

    const hint = ws.getCell(totalRow + 2, 1);
    hint.value = L.footerHint;
    hint.font = font({ size: 9, color: { argb: C.muted } });
    ws.mergeCells(totalRow + 2, 1, totalRow + 2, 7);
    const rule = ws.getCell(totalRow + 3, 1);
    rule.value = checklist.gate.rules[locale];
    rule.font = font({ size: 9, color: { argb: C.muted } });
    rule.alignment = { wrapText: true, vertical: "top" };
    ws.mergeCells(totalRow + 3, 1, totalRow + 3, 7);
    ws.getRow(totalRow + 3).height = 42;
    pageSetup(ws, L.footer);
    ws.pageSetup.fitToHeight = 1;
  }

  // ----------------------------------------------------------------- FDE Spec
  {
    const ws = wsFde;
    const c = fde.columns;
    const keys = ["id", "trigger", "inputSample", "expectedState", "controlType", "owner", "verificationCheck", "status", "evidence"];
    ws.columns = [{ width: 10 }, { width: 38 }, { width: 34 }, { width: 40 }, { width: 16 }, { width: 22 }, { width: 40 }, { width: 14 }, { width: 24 }];
    heading(ws, fde.title[locale], fde.purpose[locale], 9);
    ws.getRow(2).height = 44;
    ws.getCell("A3").value = `${ui.controlLegend}  ${fde.sampleNote[locale]}`;
    ws.getCell("A3").font = font({ size: 9, color: { argb: C.muted } });
    ws.getCell("A3").alignment = { wrapText: true, vertical: "top" };
    ws.mergeCells(3, 1, 3, 9);
    ws.getRow(3).height = 28;

    const header = 5;
    section(ws, header - 1, ui.decisionTable, 9);
    headerRow(ws, header, keys.map((k) => c[k][locale]));
    const controlList = `"${fde.controlTypes.allowed[locale]},${fde.controlTypes.guarded[locale]}"`;
    const statusList = `"${[S.pass, S.fix, S.blocker, S.open, S.na].join(",")}"`;
    const blankRules = 12;
    const rows = [
      ...fde.sampleRules.map((r) => ({
        id: r.id,
        trigger: `${r.name[locale]}: ${r.trigger[locale]}`,
        inputSample: r.inputSample[locale],
        expectedState: r.expectedState[locale],
        controlType: fde.controlTypes[r.controlType][locale],
        owner: r.owner[locale],
        verificationCheck: r.verificationCheck[locale],
        sample: true,
      })),
      ...Array.from({ length: blankRules }, (_, i) => ({ id: `FDE-R${fde.sampleRules.length + i + 1}` })),
    ];
    rows.forEach((r, i) => {
      const rowNo = header + 1 + i;
      keys.forEach((k, j) => {
        const cell = ws.getCell(rowNo, j + 1);
        const value = r[k] ?? (k === "status" ? S.open : null);
        bodyCell(cell, value, {
          input: !r.sample || k === "status" || k === "evidence",
          font: k === "id" ? { bold: true, color: { argb: C.ink } } : r.sample ? { color: { argb: C.body } } : undefined,
        });
      });
      ws.getCell(rowNo, 5).dataValidation = { type: "list", allowBlank: true, formulae: [controlList] };
      ws.getCell(rowNo, 8).dataValidation = { type: "list", allowBlank: false, formulae: [statusList] };
      if (r.sample) fitHeight(ws, rowNo, [2, 3, 4, 7]);
      else ws.getRow(rowNo).height = 30;
    });
    const lastRule = header + rows.length;
    statusFormatting(ws, `H${header + 1}:H${lastRule}`, S);

    // Access & handover agreement
    const accSection = lastRule + 2;
    section(ws, accSection, fde.accessAgreement.title[locale], 9);
    const accHeader = accSection + 1;
    headerRow(ws, accHeader, ["ID", ui.checkCol, "", "", ui.confirmed, ui.ownerCol, ui.notes]);
    ws.mergeCells(accHeader, 2, accHeader, 4);
    fde.accessAgreement.rows.forEach((row, i) => {
      const r = accHeader + 1 + i;
      bodyCell(ws.getCell(r, 1), row.id, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(ws.getCell(r, 2), `${row.label[locale]}: ${row.value[locale]}`);
      ws.mergeCells(r, 2, r, 4);
      bodyCell(ws.getCell(r, 5), null, { input: true });
      ws.getCell(r, 5).dataValidation = { type: "list", allowBlank: true, formulae: [`"${ui.yes},${ui.no}"`] };
      bodyCell(ws.getCell(r, 6), null, { input: true });
      bodyCell(ws.getCell(r, 7), null, { input: true });
      ws.getRow(r).height = Math.max(30, Math.ceil(ws.getCell(r, 2).value.length / 120) * 13 + 8);
    });
    const accLast = accHeader + fde.accessAgreement.rows.length;

    // Preparation checklist
    const prepSection = accLast + 2;
    section(ws, prepSection, fde.preparation.title[locale], 9);
    const prepHeader = prepSection + 1;
    headerRow(ws, prepHeader, ["ID", ui.preparation, "", "", ui.confirmed, ui.ownerCol, ui.notes]);
    ws.mergeCells(prepHeader, 2, prepHeader, 4);
    fde.preparation.items.forEach((p, i) => {
      const r = prepHeader + 1 + i;
      bodyCell(ws.getCell(r, 1), p.id, { font: { bold: true, color: { argb: C.ink } } });
      bodyCell(ws.getCell(r, 2), `${p.item[locale]}: ${p.reason[locale]}`);
      ws.mergeCells(r, 2, r, 4);
      bodyCell(ws.getCell(r, 5), null, { input: true });
      ws.getCell(r, 5).dataValidation = { type: "list", allowBlank: true, formulae: [`"${ui.yes},${ui.no}"`] };
      bodyCell(ws.getCell(r, 6), null, { input: true });
      bodyCell(ws.getCell(r, 7), null, { input: true });
      ws.getRow(r).height = 30;
    });
    pageSetup(ws, L.footer);
    ws.views = [{ state: "frozen", ySplit: header, showGridLines: false }];
  }

  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `ai-software-acceptance-${locale}.xlsx`);
  await wb.xlsx.writeFile(outPath);
  return outPath;
}

export async function buildAll(outDir) {
  const paths = [];
  for (const locale of LOCALES) paths.push(await buildWorkbook(locale, outDir));
  return paths;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const p of await buildAll()) {
    console.log(`wrote ${path.relative(ROOT, p)} (${fs.statSync(p).size} bytes)`);
  }
}
