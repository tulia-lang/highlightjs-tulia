#!/usr/bin/env node
// Verifies that every reserved keyword in Tulia's docs/TuliaLexer.g4 is covered
// by the highlight.js grammar's keywords definition.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import hljs from "highlight.js";
import tulia from "../src/languages/tulia.js";
import { lexerTexts, tuliaFolder } from "./lib/tulia.mjs";

function collectKeywords(entry, out) {
  if (!entry) return;
  if (typeof entry === "string") {
    for (const token of entry.split(/\s+/)) {
      const word = token.split("|")[0].trim();
      if (word) out.add(word);
    }
    return;
  }
  if (Array.isArray(entry)) {
    for (const item of entry) collectKeywords(item, out);
    return;
  }
  if (typeof entry === "object") {
    for (const [key, value] of Object.entries(entry)) {
      if (key === "$pattern") continue;
      collectKeywords(value, out);
    }
  }
}

const lexer = readFileSync(join(tuliaFolder(), "docs", "TuliaLexer.g4"), "utf8");
const tuliaKeywords = lexerTexts(lexer, "KW_");

const def = tulia(hljs);
const grammarKeywords = new Set();
collectKeywords(def.keywords, grammarKeywords);

const missing = tuliaKeywords.filter((word) => !grammarKeywords.has(word));
assert.deepEqual(
  missing,
  [],
  `Tulia docs/TuliaLexer.g4 defines reserved keywords missing from src/languages/tulia.js: ${missing.join(", ")}`,
);

console.log(`ok: all ${tuliaKeywords.length} reserved keywords from TuliaLexer.g4 are present`);
