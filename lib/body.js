const { createScaledBodies } = require('./body-scales');
const { createTexturedBodies } = require('./body-textures');

function createBodies(rng, patterns) {
  function ogee(x) {
    return 4 * Math.pow(x - 0.5, 3) + 0.5;
  }

  return {
    ...createScaledBodies(rng, patterns),
    ogee,
    ...createTexturedBodies(rng, patterns),
  };
}

module.exports = { createBodies };
