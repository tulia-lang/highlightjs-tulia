# highlightjs-tulia

[Tulia](https://github.com/tulia-lang/Tulia) language grammar for [highlight.js](https://highlightjs.org/).

## Usage

```js
import hljs from "highlight.js";
import tulia from "highlightjs-tulia";

hljs.registerLanguage("tulia", tulia);
hljs.highlightAll();
```

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, test commands, and how this repository stays aligned with `docs/TuliaLexer.g4` in `tulia-lang/Tulia`.

## License

MIT. See [LICENSE](LICENSE).
