const { createHeadEyes } = require('./head-eyes');
const { createHeadMouth } = require('./head-mouth');
const { createHeadWhiskers } = require('./head-whiskers');

function createHeadFeatures(rng, patterns) {
  return {
    ...createHeadMouth(rng, patterns),
    ...createHeadEyes(rng, patterns),
    ...createHeadWhiskers(rng),
  };
}

module.exports = { createHeadFeatures };
