const { createFinlet } = require('./finlet');
const { createAdiposeFin } = require('./fin-adipose');

function createSpecialFins(rng) {
  return {
    ...createFinlet(rng),
    ...createAdiposeFin(rng),
  };
}

module.exports = { createSpecialFins };
