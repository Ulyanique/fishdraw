const { createSampler } = require('./sampling');
const { createHatching } = require('./hatching');
const { createScalePatterns } = require('./scale-patterns');

function createPatterns(rng) {
  const { poissondisk } = createSampler(rng);
  return {
    ...createHatching(rng, poissondisk),
    ...createScalePatterns(rng, poissondisk),
    poissondisk,
  };
}

module.exports = { createPatterns };
