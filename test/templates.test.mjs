import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { checklist, LOCALES, ROOT } from "../scripts/lib/data.mjs";
import { renderAll } from "../scripts/lib/render.mjs";

describe("Markdown templates", () => {
  const rendered = renderAll();

  it("committed templates match data/ (run npm run build:templates)", () => {
    for (const [rel, body] of Object.entries(rendered)) {
      const file = path.join(ROOT, rel);
      assert.ok(fs.existsSync(file), `${rel} is missing`);
      assert.equal(fs.readFileSync(file, "utf8"), body, `${rel} is stale`);
    }
  });

  it("ships three templates per locale", () => {
    for (const locale of LOCALES) {
      for (const name of ["acceptance-checklist.md", "fde-onsite-spec-worksheet.md", "site-access-agreement.md"]) {
        assert.ok(rendered[`templates/${locale}/${name}`], `${locale}/${name}`);
      }
    }
  });

  it("each checklist template contains all 26 checks twice (details + scoring sheet)", () => {
    for (const locale of LOCALES) {
      const md = rendered[`templates/${locale}/acceptance-checklist.md`];
      for (const item of checklist.items) {
        assert.ok(md.includes(`### ${item.id} · ${item.title[locale]}`), `${locale} ${item.id} details`);
        assert.ok(md.includes(`| ${item.id} |`), `${locale} ${item.id} scoring row`);
      }
    }
  });
});
