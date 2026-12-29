# Contributing

Thank you for helping. The [general rules](https://github.com/tulia-lang/.github/blob/main/CONTRIBUTING.md) hold for every repository of Tulia, including the policy on AI tools. This page covers what is specific to `highlightjs-tulia`.

## Set up

You need Git and [mise](https://mise.jdx.dev/getting-started.html), which installs Node, pnpm, and the linters at their pinned versions:

```bash
git clone https://github.com/tulia-lang/highlightjs-tulia.git
cd highlightjs-tulia
mise trust && mise install
mise run ci
```

## Layout

| File or folder | Purpose |
| --- | --- |
| `src/languages/tulia.js` | The highlight.js language definition (`tulia`, alias `tul`) |
| `test/markup/*.txt` | Source fixtures and `*.expect.txt` expected HTML outputs |
| `test/markup.mjs` | Runs all fixtures in `test/markup/` (`pnpm run test:markup -- --update` updates expected outputs) |
| `test/docs.mjs` | Highlights every `tulia` code block in Tulia's `docs/` and checks that text is never altered |
| `test/sync-check.mjs` | Checks that every reserved keyword (`KW_*`) in Tulia's `docs/TuliaLexer.g4` appears in `keywords` |
| `TULIA_VERSION` | The commit or tag of `tulia-lang/Tulia` that `check:docs` and `check:sync` test against |

## Checks

- `mise run check:files` runs `shellcheck`, `actionlint`, and `markdownlint-cli2`.
- `mise run check:markup` runs the fixture tests in `test/markup/`.
- `mise run check:docs` fetches Tulia at `TULIA_VERSION` (or uses `TULIA_REPO=<path>` if set) and highlights all `tulia` code blocks in `docs/`.
- `mise run check:sync` checks keyword coverage against `docs/TuliaLexer.g4`. Once the grammar implements Tulia's keywords, add `{ task = "check:sync" }` to `[tasks.ci]` in `mise.toml` and add a step for it in `.github/workflows/checks.yml`.

To test against a local checkout of `tulia-lang/Tulia` without downloading it:

```bash
TULIA_REPO=/path/to/Tulia mise run check:docs
TULIA_REPO=/path/to/Tulia mise run check:sync
```

## Tracking a new version of Tulia

1. Update `TULIA_VERSION` to the new tag or commit.
2. Run `mise run check:sync` and `mise run check:docs`, and compare `docs/TuliaLexer.g4` and `docs/reference/lexical.md` for new syntax.
3. Update `src/languages/tulia.js` and add markup fixtures under `test/markup/`.
