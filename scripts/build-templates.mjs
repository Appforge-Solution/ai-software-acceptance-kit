#!/usr/bin/env node
// Writes templates/{en,hu,de}/*.md and the copies bundled with the Agent Skill
// from data/*.json. Run with: npm run build:templates
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/data.mjs";
import { renderAll } from "./lib/render.mjs";

for (const [rel, body] of Object.entries(renderAll())) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, body);
  console.log(`wrote ${rel}`);
}
