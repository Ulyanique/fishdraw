const { createSampler } = require('./sampling');
const { createHatching } = require('./hatching');
const { createSurfaceTextures } = require('./surface-textures');
const { createScalePatterns } = require('./scale-patterns');

function createPatterns(rng) {
  const { poissondisk } = createSampler(rng);
  return {
    ...createHatching(rng),
    ...createSurfaceTextures(rng, poissondisk),
    ...createScalePatterns(rng, poissondisk),
    poissondisk,
  };
}

module.exports = { createPatterns };
