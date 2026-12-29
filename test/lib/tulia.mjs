// Helpers for locating the Tulia checkout and reading docs/TuliaLexer.g4.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

/** The folder named by TULIA_REPO. Fails if unset so a check never skips silently. */
export function tuliaFolder() {
  const folder = process.env.TULIA_REPO;
  assert.ok(folder, "TULIA_REPO is not set; run this check via `mise run check:docs` or `mise run check:sync`");
  assert.ok(existsSync(join(folder, "docs", "TuliaLexer.g4")), `TULIA_REPO=${folder} is not a checkout of Tulia`);
  return folder;
}

/** All Markdown files under docs/ in the Tulia repository. */
export function docMarkdownFiles(folder) {
  const docsDir = join(folder, "docs");
  const files = [];
  for (const name of readdirSync(docsDir, { recursive: true })) {
    if (name.endsWith(".md")) files.push(join(docsDir, name));
  }
  files.sort();
  assert.ok(files.length > 0, `no Markdown files found in ${docsDir}`);
  return files;
}

/**
 * Words defined in TuliaLexer.g4 by rule prefix (for example `KW_` or `CTX_`).
 * A rule may have an action or mode command after its literal text.
 */
export function lexerTexts(lexer, ...prefixes) {
  const texts = [];
  for (const prefix of prefixes) {
    const rule = new RegExp(`^${prefix}[A-Z0-9_]*\\s*:\\s*'([^']+)'\\s*(?:\\{[^}]*\\}\\s*)?(?:->\\s*\\w+\\s*)?;`, "gm");
    const found = [...lexer.matchAll(rule)].map((match) => match[1]);
    assert.ok(found.length > 0, `TuliaLexer.g4 has no rule ${prefix}...; was it renamed?`);
    texts.push(...found);
  }
  return texts;
}
