import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { ROOT } from "../scripts/lib/data.mjs";

const skillsDir = path.join(ROOT, "skills");

function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(m, "SKILL.md must start with YAML frontmatter");
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z_-]+):\s*(.*)$/);
    assert.ok(kv, `unsupported frontmatter line: ${line}`);
    out[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

describe("Agent Skills", () => {
  const skills = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());

  it("ships the ai-software-acceptance-kit skill (named after the repository)", () => {
    assert.ok(skills.some((d) => d.name === "ai-software-acceptance-kit"));
  });

  for (const dir of skills) {
    describe(dir.name, () => {
      const file = path.join(skillsDir, dir.name, "SKILL.md");
      const md = fs.readFileSync(file, "utf8");
      const fm = frontmatter(md);

      it("has a valid name matching its directory", () => {
        assert.match(fm.name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
        assert.ok(fm.name.length <= 64);
        assert.equal(fm.name, dir.name);
      });

      it("has a description within limits", () => {
        assert.ok(fm.description.length >= 50);
        assert.ok(fm.description.length <= 1024, `description is ${fm.description.length} chars`);
        assert.doesNotMatch(fm.description, /[<>]/);
      });

      it("only references bundled files that exist", () => {
        const refs = [...md.matchAll(/`(references\/[^`]+)`/g)].map((m) => m[1]);
        assert.ok(refs.length > 0);
        for (const ref of refs) {
          const expanded = ref.includes("{en,hu,de}")
            ? ["en", "hu", "de"].map((l) => ref.replace("{en,hu,de}", l))
            : ref.includes("<lang>")
              ? ["en", "hu", "de"].map((l) => ref.replace("<lang>", l))
              : [ref];
          for (const p of expanded) assert.ok(fs.existsSync(path.join(skillsDir, dir.name, p)), p);
        }
      });

      it("covers every checklist id", () => {
        const checklistMd = fs.readFileSync(path.join(skillsDir, dir.name, "references/en/acceptance-checklist.md"), "utf8");
        assert.equal((checklistMd.match(/^### [A-Z]{3}-\d{2} · /gm) ?? []).length, 26);
      });
    });
  }
});
