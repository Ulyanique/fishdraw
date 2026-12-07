const { createFinA } = require('./fin-a');
const { createFinB } = require('./fin-b');
const { createSpecialFins } = require('./fin-specials');

function createFins(rng) {
  return {
    fin_a: createFinA(rng),
    fin_b: createFinB(),
    ...createSpecialFins(rng),
  };
}

module.exports = { createFins };
