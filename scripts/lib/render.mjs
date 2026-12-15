import { checklist, fde, UI } from "./data.mjs";

const blankRow = (n) => `|${" |".repeat(n)}`;
const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");

export function renderChecklist(locale) {
  const t = UI[locale];
  const st = checklist.statuses;
  const out = [];
  out.push(`# ${t.checklistTitle}`, "", t.checklistIntro, "");

  out.push(`## ${t.project}`, "", `| ${t.project} | |`, "| --- | --- |");
  for (const f of t.projectFields) out.push(`| ${f} | |`);
  out.push("");

  out.push(`**${t.legend}:** ${["pass", "fix", "blocker", "open", "na"].map((k) => st[k][locale]).join(" · ")}`, "");

  for (const cat of [...checklist.categories].sort((a, b) => a.order - b.order)) {
    out.push(`## ${cat.order}. ${cat.title[locale]}`, "");
    for (const item of checklist.items.filter((i) => i.category === cat.id)) {
      out.push(`### ${item.id} · ${item.title[locale]}`, "");
      out.push(`*${checklist.priorities[item.priority][locale]}*`, "");
      out.push(`- **${t.how}:** ${item.howToCheck[locale]}`);
      out.push(`- **${t.expected}:** ${item.expectedPass[locale]}`);
      out.push(`- **${t.warning}:** ${item.redFlag[locale]}`);
      if (item.references?.length) out.push(`- **${t.references}:** ${item.references.join(", ")}`);
      out.push("");
    }
  }

  out.push(`## ${t.scoring}`, "");
  out.push(`| ID | ${t.priorityCol} | ${t.checkCol} | ${t.statusCol} | ${t.ownerCol} | ${t.dueCol} | ${t.evidenceCol} |`);
  out.push("| --- | --- | --- | --- | --- | --- | --- |");
  for (const item of checklist.items) {
    out.push(`| ${item.id} | ${checklist.priorities[item.priority][locale]} | ${cell(item.title[locale])} | | | | |`);
  }
  out.push("");

  out.push(`## ${t.gate}`, "", checklist.gate.rules[locale], "");
  out.push(`## ${t.sources}`, "", ...checklist.sources.map((s) => `- ${s}`), "");
  return out.join("\n");
}

export function renderFdeWorksheet(locale) {
  const t = UI[locale];
  const c = fde.columns;
  const cols = ["id", "trigger", "inputSample", "expectedState", "controlType", "owner", "verificationCheck", "status", "evidence"];
  const out = [];
  out.push(`# ${t.worksheetTitle}`, "", fde.purpose[locale], "");

  out.push(`## ${t.project}`, "", `| ${t.project} | |`, "| --- | --- |");
  for (const f of t.worksheetFields) out.push(`| ${f} | |`);
  out.push("");

  out.push(`## ${t.decisionTable}`, "");
  out.push(t.controlLegend, "");
  out.push(`### ${t.sampleRules}`, "", `*${fde.sampleNote[locale]}*`, "");
  out.push(`| ${cols.map((k) => c[k][locale]).join(" | ")} |`);
  out.push(`| ${cols.map(() => "---").join(" | ")} |`);
  for (const r of fde.sampleRules) {
    out.push(
      `| ${r.id} | **${cell(r.name[locale])}:** ${cell(r.trigger[locale])} | ${cell(r.inputSample[locale])} | ${cell(r.expectedState[locale])} | ${fde.controlTypes[r.controlType][locale]}: ${cell(r.controlLabel[locale])} | ${cell(r.owner[locale])} | ${cell(r.verificationCheck[locale])} | | |`,
    );
  }
  out.push("", `### ${t.yourRules}`, "");
  out.push(`| ${cols.map((k) => c[k][locale]).join(" | ")} |`);
  out.push(`| ${cols.map(() => "---").join(" | ")} |`);
  for (let i = fde.sampleRules.length + 1; i <= fde.sampleRules.length + 8; i++) {
    out.push(`| FDE-R${i} ${blankRow(cols.length - 1)}`);
  }
  out.push("");

  out.push(`## ${fde.preparation.title[locale]}`, "");
  for (const p of fde.preparation.items) out.push(`- [ ] **${p.item[locale]}**: ${p.reason[locale]}`);
  out.push("");

  const fm = fde.fitMatrix;
  out.push(`## ${fm.title[locale]}`, "");
  const fmCols = ["situation", "remoteRisk", "lighterOption", "recommendation"];
  out.push(`| ${fmCols.map((k) => fm.columns[k][locale]).join(" | ")} |`);
  out.push(`| ${fmCols.map(() => "---").join(" | ")} |`);
  for (const row of fm.rows) out.push(`| ${fmCols.map((k) => cell(row[k][locale])).join(" | ")} |`);
  out.push("");
  return out.join("\n");
}

export function renderAccessAgreement(locale) {
  const t = UI[locale];
  const a = fde.accessAgreement;
  const out = [];
  out.push(`# ${a.title[locale]}`, "", `> ${t.agreementIntro}`, "", a.lead[locale], "");
  out.push(`## ${t.parties}`, "", `| ${t.parties} | |`, "| --- | --- |");
  for (const f of t.partyFields) out.push(`| ${f} | |`);
  out.push("");
  a.rows.forEach((row, i) => {
    out.push(`## ${i + 1}. ${row.label[locale]}`, "", row.value[locale], "");
    out.push(`${t.confirmed}: [ ] ${t.yes}  [ ] ${t.no}  ·  ${t.notes}: ____________________`, "");
  });
  out.push(`## ${t.signatures}`, "");
  for (const s of t.signFields) out.push(`- ${s}: ________________________________`);
  out.push("");
  return out.join("\n");
}

/** Every generated Markdown file, keyed by repo-relative path. */
export function renderAll() {
  const files = {};
  for (const locale of ["en", "hu", "de"]) {
    const docs = {
      "acceptance-checklist.md": renderChecklist(locale),
      "fde-onsite-spec-worksheet.md": renderFdeWorksheet(locale),
      "site-access-agreement.md": renderAccessAgreement(locale),
    };
    for (const [name, body] of Object.entries(docs)) {
      files[`templates/${locale}/${name}`] = body;
      files[`skills/ai-software-acceptance-kit/references/${locale}/${name}`] = body;
    }
  }
  return files;
}
