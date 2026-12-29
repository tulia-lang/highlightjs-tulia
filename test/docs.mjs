#!/usr/bin/env node
// Highlights every fenced `tulia` code block in Tulia's docs/ and verifies
// that highlighting never throws and never alters the original code text.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { relative } from "node:path";
import hljs from "highlight.js";
import tulia from "../src/languages/tulia.js";
import { docMarkdownFiles, tuliaFolder } from "./lib/tulia.mjs";

hljs.registerLanguage("tulia", tulia);

function unescapeHtml(html) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&amp;/g, "&");
}

function extractTuliaBlocks(markdown) {
  const lines = markdown.split(/\r?\n/);
  const blocks = [];
  let inFence = false;
  let fenceChar = "";
  let fenceLen = 0;
  let isTulia = false;
  let startLine = 0;
  let buf = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!inFence) {
      const open = /^\s*(`{3,}|~{3,})\s*(.*)$/.exec(line);
      if (open) {
        inFence = true;
        fenceChar = open[1][0];
        fenceLen = open[1].length;
        const info = open[2].trim();
        const lang = info.split(/[\s,]+/)[0];
        isTulia = lang === "tulia" || lang === "tul";
        startLine = i + 1;
        buf = [];
      }
    } else {
      const close = new RegExp(`^\\s*${fenceChar}{${fenceLen},}\\s*$`);
      if (close.test(line)) {
        if (isTulia) {
          blocks.push({ line: startLine, code: buf.join("\n") });
        }
        inFence = false;
      } else if (isTulia) {
        buf.push(line);
      }
    }
  }
  return blocks;
}

const folder = tuliaFolder();
const files = docMarkdownFiles(folder);
let blockCount = 0;

for (const file of files) {
  const markdown = readFileSync(file, "utf8");
  const blocks = extractTuliaBlocks(markdown);
  for (const block of blocks) {
    const { value } = hljs.highlight(block.code, { language: "tulia" });
    const roundTripped = unescapeHtml(value);
    assert.equal(
      roundTripped,
      block.code,
      `highlighted text changed in ${relative(folder, file)}:${block.line}`,
    );
    blockCount += 1;
  }
}

assert.ok(blockCount > 0, "no tulia code blocks found in Tulia docs/");
console.log(`ok: highlighted ${blockCount} tulia code blocks across ${files.length} docs files`);
