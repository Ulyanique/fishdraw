const { createBodyTextureC } = require('./body-texture-c');
const { createBodyTextureD } = require('./body-texture-d');

function createTexturedBodies(rng, patterns) {
  return {
    ...createBodyTextureC(rng),
    ...createBodyTextureD(rng, patterns),
  };
}

module.exports = { createTexturedBodies };
