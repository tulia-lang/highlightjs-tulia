/*
Language: Tulia
Description: The Tulia programming language.
Website: https://github.com/tulia-lang/Tulia
Category: system
*/

/** @type {import("highlight.js").LanguageFn} */
export default function tulia(hljs) {
  // Starter grammar scaffold. See CONTRIBUTING.md and Tulia's docs/TuliaLexer.g4
  // for the full set of tokens, literals, comments, and keywords to support.
  return {
    name: "Tulia",
    aliases: ["tul"],
    keywords: {},
    contains: [
      hljs.C_LINE_COMMENT_MODE,
    ],
  };
}
