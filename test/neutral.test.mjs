import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { ROOT } from "../scripts/lib/data.mjs";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

const files = ["data", "templates", "skills", "schemas", "scripts"].flatMap((d) => walk(path.join(ROOT, d)));

describe("vendor-neutral content", () => {
  it("contains no vendor branding, email addresses or phone numbers", () => {
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      const rel = path.relative(ROOT, file);
      assert.doesNotMatch(text, /appforge/i, `${rel} mentions a vendor`);
      assert.doesNotMatch(text, /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, `${rel} contains an email address`);
      assert.doesNotMatch(text, /\+\d{2}[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}/, `${rel} contains a phone number`);
    }
  });

  it("contains nothing that looks like a secret", () => {
    for (const file of files) {
      const text = fs.readFileSync(file, "utf8");
      assert.doesNotMatch(text, /(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/, file);
    }
  });
});
