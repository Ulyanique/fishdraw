# fishdraw

Procedurally generated, plotter-friendly fish drawings. **[Open the interactive demo](https://fishdraw.glitch.me/)** or run it locally.

![A procedurally generated fish](samples/000020.svg)

- Generates unusual fish from a reproducible text seed.
- Outputs polylines in SVG, animated SVG (SMIL), JSON, CSV, and PostScript.
- Runs as a standalone JavaScript file with no runtime dependencies.
- Includes a browser demo with seeded generation, animation, and SVG download.

## Interactive demo

```sh
npm run dev
```

Then open [http://localhost:4173](http://localhost:4173). The demo is static and runs entirely in your browser; it also works from the Arena live preview.

## Command line

```sh
node fishdraw.js > fish.svg
node fishdraw.js --seed "Biggus fishus" --format smil --speed 2 > fish-animated.svg
node fishdraw.js --seed "Tidal dream" --format json > fish.json
```

Options:

- `--seed <text>` — set the fish name and deterministic generation seed. Reusing a seed recreates the same fish, including across repeated calls in one Node process.
- `--format <svg|smil|json|csv|ps>` — select the output format (default: `svg`).
- `--speed <factor>` — positive animation speed multiplier for `smil` output (default: `1`; larger is faster).
- `--help` — print command help.

Output is written to stdout, so shell redirection can save it to a file.

## JavaScript library

```js
const { main, draw_svg } = require('./fishdraw.js');
const polylines = main('Biggus fishus');
console.log(draw_svg(polylines));
```

`main(seed)` returns an array of polylines. Export helpers include `draw_svg`, `draw_svg_anim`, and `draw_ps`; lower-level generation helpers are also exported for programmatic use.

## Tests

```sh
npm test
```

Tests use Node's built-in test runner and require no install step.

## Gallery

![](samples/000000.svg) ![](samples/000001.svg) ![](samples/000002.svg) ![](samples/000003.svg) ![](samples/000004.svg) ![](samples/000005.svg) ![](samples/000006.svg) ![](samples/000007.svg) ![](samples/000008.svg) ![](samples/000009.svg) ![](samples/000010.svg) ![](samples/000011.svg) ![](samples/000012.svg) ![](samples/000013.svg) ![](samples/000014.svg) ![](samples/000015.svg) ![](samples/000016.svg) ![](samples/000017.svg) ![](samples/000018.svg) ![](samples/000019.svg) ![](samples/000021.svg) ![](samples/000022.svg) ![](samples/000023.svg) ![](samples/000024.svg) ![](samples/000025.svg) ![](samples/000026.svg) ![](samples/000027.svg) ![](samples/000028.svg) ![](samples/000029.svg) ![](samples/000030.svg) ![](samples/000031.svg) ![](samples/000032.svg)

![](samples/animated.svg)
