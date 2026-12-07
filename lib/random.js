const { str_to_seed } = require('./seed');

function createRandom(seed = 0x5EED) {
  let state = seed >>> 0;
  let perlin;
  const PI = Math.PI;
  const PERLIN_YWRAPB = 4;
  const PERLIN_YWRAP = 1 << PERLIN_YWRAPB;
  const PERLIN_ZWRAPB = 8;
  const PERLIN_ZWRAP = 1 << PERLIN_ZWRAPB;
  const PERLIN_SIZE = 4095;
  const PERLIN_OCTAVES = 4;
  const PERLIN_AMP_FALLOFF = 0.5;

  function rand() {
    state ^= state << 17;
    state ^= state >> 13;
    state ^= state << 5;
    return (state >>> 0) / 4294967295;
  }

  function noise(x, y, z) {
    y = y || 0;
    z = z || 0;
    if (perlin == null) {
      perlin = new Array(PERLIN_SIZE + 1);
      for (let i = 0; i <= PERLIN_SIZE; i++) perlin[i] = rand();
    }
    if (x < 0) x = -x;
    if (y < 0) y = -y;
    if (z < 0) z = -z;

    let xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    let xf = x - xi, yf = y - yi, zf = z - zi;
    let r = 0, amplitude = 0.5;
    const scaledCosine = value => 0.5 * (1 - Math.cos(value * PI));

    for (let octave = 0; octave < PERLIN_OCTAVES; octave++) {
      let offset = xi + (yi << PERLIN_YWRAPB) + (zi << PERLIN_ZWRAPB);
      const rxf = scaledCosine(xf), ryf = scaledCosine(yf);
      let n1 = perlin[offset & PERLIN_SIZE];
      n1 += rxf * (perlin[(offset + 1) & PERLIN_SIZE] - n1);
      let n2 = perlin[(offset + PERLIN_YWRAP) & PERLIN_SIZE];
      n2 += rxf * (perlin[(offset + PERLIN_YWRAP + 1) & PERLIN_SIZE] - n2);
      n1 += ryf * (n2 - n1);

      offset += PERLIN_ZWRAP;
      n2 = perlin[offset & PERLIN_SIZE];
      n2 += rxf * (perlin[(offset + 1) & PERLIN_SIZE] - n2);
      let n3 = perlin[(offset + PERLIN_YWRAP) & PERLIN_SIZE];
      n3 += rxf * (perlin[(offset + PERLIN_YWRAP + 1) & PERLIN_SIZE] - n3);
      n2 += ryf * (n3 - n2);
      n1 += scaledCosine(zf) * (n2 - n1);
      r += n1 * amplitude;
      amplitude *= PERLIN_AMP_FALLOFF;

      xi <<= 1; xf *= 2;
      yi <<= 1; yf *= 2;
      zi <<= 1; zf *= 2;
      if (xf >= 1) { xi++; xf--; }
      if (yf >= 1) { yi++; yf--; }
      if (zf >= 1) { zi++; zf--; }
    }
    return r;
  }

  function reset(nextSeed) {
    state = (nextSeed >>> 0) || 0x5EED;
    perlin = null;
  }

  return { rand, noise, reset };
}

module.exports = { createRandom, str_to_seed };
