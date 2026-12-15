import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, describe, it } from "node:test";
import ExcelJS from "exceljs";
import JSZip from "jszip";
import { buildWorkbook, LAYOUT } from "../scripts/build-workbooks.mjs";
import { checklist, evaluateGate, LOCALES, workbookLabels } from "../scripts/lib/data.mjs";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "acceptance-kit-"));
const books = {};

before(async () => {
  for (const locale of LOCALES) {
    const file = await buildWorkbook(locale, tmp);
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.readFile(file);
    books[locale] = { wb, file };
  }
});

after(() => fs.rmSync(tmp, { recursive: true, force: true }));

const formulaOf = (cell) => cell.formula ?? cell.value?.formula ?? "";

describe("generated workbooks", () => {
  it("are written as dist/ai-software-acceptance-<locale>.xlsx and open in ExcelJS", () => {
    for (const locale of LOCALES) {
      assert.equal(path.basename(books[locale].file), `ai-software-acceptance-${locale}.xlsx`);
      assert.ok(fs.statSync(books[locale].file).size > 10_000);
    }
  });

  it("contain the five expected tabs in order", () => {
    for (const locale of LOCALES) {
      const s = workbookLabels.labels[locale].sheets;
      assert.deepEqual(
        books[locale].wb.worksheets.map((w) => w.name),
        [s.summary, s.checklist, s.scorecard, s.handover, s.fde],
      );
    }
  });

  it("list all 26 checks with a status dropdown", () => {
    const { first, last } = LAYOUT.checklist;
    for (const locale of LOCALES) {
      const ws = books[locale].wb.getWorksheet(workbookLabels.labels[locale].sheets.checklist);
      const ids = [];
      for (let r = first; r <= last; r++) ids.push(ws.getCell(r, 1).value);
      assert.deepEqual([...ids].sort(), checklist.items.map((i) => i.id).sort());
      const dv = ws.getCell(first, 8).dataValidation;
      assert.equal(dv.type, "list");
      for (const status of Object.values(checklist.statuses)) assert.ok(dv.formulae[0].includes(status[locale]), status[locale]);
      assert.equal(ws.getCell(first, 8).value, checklist.statuses.open[locale]);
    }
  });

  it("compute the Go / Hold / No-Go gate with N/A-aware formulas", () => {
    const { kpiRow, verdictRow } = LAYOUT.summary;
    for (const locale of LOCALES) {
      const L = workbookLabels.labels[locale];
      const ws = books[locale].wb.getWorksheet(L.sheets.summary);
      const verdict = ws.getCell(verdictRow, 1);
      const f = formulaOf(verdict);
      assert.match(f, /^IF\(E\d+>0,/);
      assert.ok(f.includes(L.verdict.noGo) && f.includes(L.verdict.go) && f.includes(L.verdict.review));
      const must = formulaOf(ws.getCell(kpiRow, 3));
      assert.match(must, /^COUNTIFS\(/);
      assert.ok(must.includes(`"<>"&"${checklist.statuses.na[locale]}"`), "Must-Pass count excludes N/A");
      const applicable = formulaOf(ws.getCell(LAYOUT.summary.areaFirst, 3));
      assert.ok(applicable.includes(`"${checklist.statuses.na[locale]}"`), "applicable column subtracts N/A");
      const initial = evaluateGate();
      assert.equal(verdict.value.result, `${L.verdict.holdPrefix}${initial.mustOpen}${L.verdict.holdSuffix}`);
    }
  });

  it("score vendors proportionally to the criteria rated", () => {
    for (const locale of LOCALES) {
      const L = workbookLabels.labels[locale];
      const ws = books[locale].wb.getWorksheet(L.sheets.scorecard);
      const scoreRow = LAYOUT.scorecard.first + L.scorecard.rows.length + 2;
      const f = formulaOf(ws.getCell(scoreRow, 3));
      assert.match(f, /SUMPRODUCT/);
      assert.match(f, /<>""/);
      assert.equal(ws.getCell(LAYOUT.scorecard.first, 3).dataValidation.type, "whole");
    }
  });

  it("track handover and EU AI Act Art. 4 training", () => {
    for (const locale of LOCALES) {
      const L = workbookLabels.labels[locale];
      const ws = books[locale].wb.getWorksheet(L.sheets.handover);
      const { kpiRow } = LAYOUT.handover;
      assert.match(formulaOf(ws.getCell(kpiRow, 1)), /COUNTIF\(.*\)\/\(ROWS/);
      assert.match(formulaOf(ws.getCell(kpiRow, 5)), /^SUMIFS\(/);
      assert.ok(L.handover.sectionB.includes("4"), "training section cites Art. 4");
    }
  });

  it("include the FDE decision table and access agreement", () => {
    for (const locale of LOCALES) {
      const ws = books[locale].wb.getWorksheet(workbookLabels.labels[locale].sheets.fde);
      const values = [];
      ws.eachRow((row) => values.push(row.getCell(1).value));
      for (const id of ["FDE-R1", "FDE-R4", "FDE-R16", "ACC-01", "ACC-06", "PREP-08"]) assert.ok(values.includes(id), id);
    }
  });

  it("ask Excel to recalculate every formula on open", async () => {
    for (const locale of LOCALES) {
      const zip = await JSZip.loadAsync(fs.readFileSync(books[locale].file));
      const xml = await zip.file("xl/workbook.xml").async("string");
      assert.match(xml, /<calcPr[^>]*fullCalcOnLoad="1"/);
    }
  });
});

describe("gate logic (mirrors the workbook)", () => {
  const ids = checklist.items.map((i) => i.id);
  const all = (status) => Object.fromEntries(ids.map((id) => [id, status]));

  it("all Pass is GO", () => {
    assert.equal(evaluateGate(all("pass")).verdict, "go");
  });

  it("one Blocker is NO-GO, even when everything else passes", () => {
    assert.equal(evaluateGate({ ...all("pass"), "DAT-02": "blocker" }).verdict, "no-go");
  });

  it("an unverified Must-Pass check is HOLD", () => {
    const r = evaluateGate({ ...all("pass"), "BIZ-01": "fix" });
    assert.equal(r.verdict, "hold");
    assert.equal(r.mustOpen, 1);
  });

  it("N/A leaves the denominator", () => {
    const r = evaluateGate({ ...all("pass"), "AIA-01": "na", "DAT-02": "fix" });
    assert.equal(r.applicable, 25);
    assert.equal(r.passed, 24);
    assert.equal(r.verdict, "go");
  });

  it("all Must-Pass clear but readiness below 85% stays on HOLD", () => {
    const highs = checklist.items.filter((i) => i.priority === "high").map((i) => i.id);
    const statuses = { ...all("pass"), ...Object.fromEntries(highs.map((id) => [id, "fix"])) };
    const r = evaluateGate(statuses);
    assert.ok(r.readiness < 0.85);
    assert.equal(r.verdict, "hold");
  });

  it("the untouched workbook starts on HOLD with every Must-Pass open", () => {
    const r = evaluateGate();
    assert.equal(r.verdict, "hold");
    assert.equal(r.mustOpen, 20);
  });
});
