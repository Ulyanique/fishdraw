# fishdraw

Procedurally generated fish drawings. [Demo](https://fishdraw.glitch.me/)

![](samples/000020.svg)

- Generates unusual fish from a text seed.
- Outputs plotter-friendly polylines as SVG, animated SVG, JSON, CSV, or PostScript.
- Runs as a standalone JavaScript file with no runtime dependencies.

## Local preview

```sh
npm run dev
```

This starts the minimal local preview on port `4173`; set `PORT` to use another port. It starts with a fresh random seed, lets you generate another random fish or reuse a chosen seed, and can download the resulting SVG.

## Usage

```sh
node fishdraw.js > output.svg
node fishdraw.js --seed "Biggus fishus" --format smil --speed 2 > output.svg
```

- `--seed <text>` sets the fish name and deterministic generation seed. The same seed produces the same drawing, including across repeated calls in one process.
- `--format <svg|smil|json|csv|ps>` selects the output format (default: `svg`).
- `--speed <factor>` sets a positive animation-speed multiplier for `smil` output (default: `1`; larger is faster).
- `--help` prints command-line help.

Output is written to stdout and can be redirected to a file.

## Use as a JavaScript library

```js
const { main, draw_svg } = require('./fishdraw.js');
const polylines = main('Biggus fishus');
console.log(draw_svg(polylines));
```

`main(seed)` returns an array of polylines. Export helpers include `draw_svg`, `draw_svg_anim`, and `draw_ps`.

## Project layout

- `fishdraw.js` is the backwards-compatible CommonJS entry point and CLI launcher.
- `server.js` serves the minimal local preview and SVG-generation endpoint.
- `lib/random.js` and `lib/seed.js` own seeded randomness and Perlin noise.
- `lib/geometry.js` is the geometry API facade. Primitive operations, polyline resampling, and line simplification live in focused modules; polygon intersection discovery and outline traversal, polygon bridging, and clipping are separated under `lib/geometry/`.
- `lib/patterns.js` composes sampling, hatching, surface textures, and scale-pattern modules; `surface-textures.js` builds veins and dot details, while `scale-mesh.js` lays out scale forms from `scale-shapes.js`, using perturbed cell geometry from `scale-grid.js`.
- `lib/body.js` composes scale variants in `body-scales.js` and texture variants through `body-textures.js`, with implementations in `body-texture-c.js` and `body-texture-d.js`.
- `lib/fins.js` composes `fin-a.js`, `fin-b.js` (with rib and shading strokes in `fin-b-details.js`), and `fin-specials.js` composes `finlet.js` and `fin-adipose.js`; `fish-fins.js` orchestrates dorsal/wing geometry from `fish-primary-fins.js`, with pelvic/anal variants in `fish-paired-fins.js` and tail/finlets in `fish-tail.js`. `head.js` assembles head details through `head-features.js`, which composes mouth shapes in `head-mouth.js`, eyes in `head-eyes.js`, and whiskers in `head-whiskers.js`; `head-outline.js` owns the base curves and eye placement.
- `lib/fish.js` orchestrates `fish-contour.js`, `fish-fins.js`, and `fish-details.js` to assemble each drawing.
- `lib/parameters.js` orchestrates parameter groups from `parameter-groups.js`, with baseline values in `lib/parameter-defaults.js`; `lib/binomen.js` generates names from tables in `lib/binomen-data.js`.
- `lib/vector-font.js` parses the glyph data in `lib/font-data.js`; `lib/renderers.js` composes format-specific SVG, SMIL, and PostScript exporters with drawing reframe and cleanup modules.
- `lib/create-engine.js` composes those modules into the public API; `lib/cli.js` handles command-line parsing.

The public API and CLI output formats remain compatible with the single-file version.

## Tests

```sh
npm test
```

Uses Node's built-in test runner; no install step is required.

## Gallery

![](samples/000000.svg)
![](samples/000001.svg)
![](samples/000002.svg)
![](samples/000003.svg)
![](samples/000004.svg)
![](samples/000005.svg)
![](samples/000006.svg)
![](samples/000007.svg)
![](samples/000008.svg)
![](samples/000009.svg)
![](samples/000010.svg)
![](samples/000011.svg)
![](samples/000012.svg)
![](samples/000013.svg)
![](samples/000014.svg)
![](samples/000015.svg)
![](samples/000016.svg)
![](samples/000017.svg)
![](samples/000018.svg)
![](samples/000019.svg)
![](samples/000021.svg)
![](samples/000022.svg)
![](samples/000023.svg)
![](samples/000024.svg)
![](samples/000025.svg)
![](samples/000026.svg)
![](samples/000027.svg)
![](samples/000028.svg)
![](samples/000029.svg)
![](samples/000030.svg)
![](samples/000031.svg)
![](samples/000032.svg)

![](samples/animated.svg)
