#!/usr/bin/env node
// Runs highlight.js markup fixture tests in test/markup/*.txt against *.expect.txt.
// Pass --update to rewrite expected files when markup changes on purpose.
import assert from "node:assert/strict";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import hljs from "highlight.js";
import tulia from "../src/languages/tulia.js";

hljs.registerLanguage("tulia", tulia);

const update = process.argv.includes("--update");
const fixtureDir = resolve(import.meta.dirname, "markup");
const fixtures = readdirSync(fixtureDir)
  .filter((name) => name.endsWith(".txt") && !name.endsWith(".expect.txt"))
  .sort();

assert.ok(fixtures.length > 0, `no markup fixtures found in ${fixtureDir}`);

let passed = 0;
for (const name of fixtures) {
  const sourcePath = join(fixtureDir, name);
  const expectPath = join(fixtureDir, name.replace(/\.txt$/, ".expect.txt"));
  const source = readFileSync(sourcePath, "utf8");
  const actual = hljs.highlight(source, { language: "tulia" }).value;

  if (update) {
    writeFileSync(expectPath, actual, "utf8");
    console.log(`updated: ${name}`);
  } else {
    const expected = readFileSync(expectPath, "utf8");
    assert.equal(actual, expected, `markup mismatch in test/markup/${name} (run with --update if intentional)`);
  }
  passed += 1;
}

console.log(`ok: ${passed} markup fixture(s) passed`);
