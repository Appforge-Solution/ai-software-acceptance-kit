import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import Ajv2020 from "ajv/dist/2020.js";
import { checklist, fde, LOCALES, ROOT, workbookLabels } from "../scripts/lib/data.mjs";

const schema = (name) => JSON.parse(fs.readFileSync(path.join(ROOT, "schemas", name), "utf8"));
const ajv = new Ajv2020({ allErrors: true, strict: true });

const PREFIX = { business: "BIZ", data: "DAT", security: "SEC", aiAct: "AIA", training: "TRN", handover: "KTR" };

describe("JSON schemas", () => {
  it("acceptance-checklist.json is valid", () => {
    const validate = ajv.compile(schema("acceptance-checklist.schema.json"));
    assert.ok(validate(checklist), JSON.stringify(validate.errors, null, 2));
  });

  it("fde-decision-table.json is valid", () => {
    const validate = ajv.compile(schema("fde-decision-table.schema.json"));
    assert.ok(validate(fde), JSON.stringify(validate.errors, null, 2));
  });
});

describe("acceptance checklist completeness", () => {
  it("has exactly 26 checks with unique ids", () => {
    assert.equal(checklist.items.length, 26);
    assert.equal(new Set(checklist.items.map((i) => i.id)).size, 26);
  });

  it("covers 6 categories with the expected split", () => {
    const counts = Object.fromEntries(checklist.categories.map((c) => [c.id, 0]));
    for (const item of checklist.items) counts[item.category]++;
    assert.deepEqual(counts, { business: 4, data: 4, security: 5, aiAct: 4, training: 4, handover: 5 });
    assert.deepEqual(
      [...checklist.categories].sort((a, b) => a.order - b.order).map((c) => c.order),
      [1, 2, 3, 4, 5, 6],
    );
  });

  it("id prefixes match categories", () => {
    for (const item of checklist.items) assert.ok(item.id.startsWith(PREFIX[item.category]), item.id);
  });

  it("every check is fully written in EN, HU and DE", () => {
    for (const item of checklist.items) {
      for (const field of ["title", "howToCheck", "expectedPass", "redFlag"]) {
        for (const locale of LOCALES) {
          assert.ok(item[field][locale]?.trim().length > 10, `${item.id}.${field}.${locale}`);
        }
        assert.notEqual(item[field].hu, item[field].en, `${item.id}.${field} HU is untranslated`);
        assert.notEqual(item[field].de, item[field].en, `${item.id}.${field} DE is untranslated`);
      }
    }
  });

  it("names the EU AI Act articles the kit claims to cover", () => {
    const refs = new Set(checklist.items.flatMap((i) => i.references ?? []));
    for (const ref of ["Art. 4", "Art. 5", "Art. 16", "Art. 26", "Art. 27", "Art. 50", "Annex III"]) {
      assert.ok(refs.has(`EU AI Act ${ref}`), ref);
    }
  });

  it("has a majority of Must-Pass gates and distinct status labels per locale", () => {
    const must = checklist.items.filter((i) => i.priority === "must").length;
    assert.equal(must, 20);
    for (const locale of LOCALES) {
      const labels = Object.values(checklist.statuses).map((s) => s[locale]);
      assert.equal(new Set(labels).size, labels.length, locale);
      for (const l of labels) assert.ok(!l.includes(","), "status labels feed Excel list validation");
    }
  });
});

describe("FDE kit completeness", () => {
  it("has sample rules covering both control types", () => {
    const types = new Set(fde.sampleRules.map((r) => r.controlType));
    assert.deepEqual([...types].sort(), ["allowed", "guarded"]);
  });

  it("access agreement covers repository ownership, revocation, IP and secrets", () => {
    const ids = fde.accessAgreement.rows.map((r) => r.id);
    assert.deepEqual(ids, ["ACC-01", "ACC-02", "ACC-03", "ACC-04", "ACC-05", "ACC-06"]);
    assert.equal(fde.preparation.items.length, 8);
  });
});

describe("workbook labels", () => {
  const shape = (o) =>
    Array.isArray(o) ? `[${o.length}]` : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o;

  it("every locale has the same structure", () => {
    const en = shape(workbookLabels.labels.en);
    for (const locale of LOCALES) assert.deepEqual(shape(workbookLabels.labels[locale]), en, locale);
  });

  it("vendor scorecard weights sum to 100", () => {
    for (const locale of LOCALES) {
      const sum = workbookLabels.labels[locale].scorecard.rows.reduce((s, r) => s + r.weight, 0);
      assert.equal(sum, 100, locale);
    }
  });

  it("handover log lists 10 assets and 6 training tracks", () => {
    for (const locale of LOCALES) {
      assert.equal(workbookLabels.labels[locale].handover.assets.length, 10);
      assert.equal(workbookLabels.labels[locale].handover.trainings.length, 6);
    }
  });

  it("sheet names are valid for Excel", () => {
    for (const locale of LOCALES) {
      for (const name of Object.values(workbookLabels.labels[locale].sheets)) {
        assert.ok(name.length <= 31, name);
        assert.ok(!/[\\/?*[\]:]/.test(name), name);
      }
    }
  });
});
