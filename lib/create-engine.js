const { createRandom, str_to_seed } = require('./random');
const { createPatterns } = require('./patterns');
const { createBodies } = require('./body');
const { createFins } = require('./fins');
const { createHead } = require('./head');
const { createFish } = require('./fish');
const { createParameters } = require('./parameters');
const { createBinomen } = require('./binomen');
const { createVectorFont } = require('./vector-font');
const { createRenderers } = require('./renderers');

function createEngine() {
  const rng = createRandom();
  const patterns = createPatterns(rng);
  const bodies = createBodies(rng, patterns);
  const fins = createFins(rng);
  const head = createHead(rng, patterns);
  const { fish } = createFish(rng, patterns, bodies, fins, head);
  const { default_params, generate_params } = createParameters(rng);
  const binomen = createBinomen(rng);
  const font = createVectorFont();
  const renderers = createRenderers(font);

  function main(seed) {
    if (seed === undefined) {
      rng.reset(Math.floor(Math.random() * 10000));
      seed = binomen();
    }
    seed = String(seed);
    rng.reset(str_to_seed(seed));
    const drawing = fish(generate_params());
    return renderers.cleanup(renderers.reframe(drawing, 20, `${seed}.`));
  }

  return {
    main,
    generate_params,
    default_params,
    fish,
    reframe: renderers.reframe,
    cleanup: renderers.cleanup,
    draw_svg: renderers.draw_svg,
    draw_svg_anim: renderers.draw_svg_anim,
    draw_ps: renderers.draw_ps,
    binomen,
    str_to_seed,
  };
}

module.exports = { createEngine };
