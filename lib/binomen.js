const { NAME_PARTS, NAME_WEIGHTS } = require('./binomen-data');

function createBinomen(rng) {
  const { rand } = rng;
  function choice(opts, percs) {
    if (!percs) percs = opts.map(() => 1);
    const total = percs.reduce((sum, value) => sum + value, 0);
    let target = rand() * total;
    for (let i = 0; i < percs.length; i++) {
      target -= percs[i];
      if (target <= 0) return opts[i];
    }
    return opts[opts.length - 1];
  }

  function binomen(){
  let name = choice(NAME_PARTS[0],NAME_WEIGHTS[0]);
  let n = ~~(rand()*3);
  for (let i = 0; i < n; i++){
    name += choice(NAME_PARTS[1],NAME_WEIGHTS[1]);
  }
  name += choice(NAME_PARTS[2],NAME_WEIGHTS[2]);
  name += ' ';
  name += choice(NAME_PARTS[3],NAME_WEIGHTS[3]);
  n = ~~(rand()*3);
  for (let i = 0; i < n; i++){
    name += choice(NAME_PARTS[4],NAME_WEIGHTS[4]);
  }
  name += choice(NAME_PARTS[5],NAME_WEIGHTS[5]);
  name = name.replace(/([A-Z])\1\1+/g,'$1$1');
  return name[0]+name.slice(1).toLowerCase();
}

  return binomen;
}

module.exports = { createBinomen };
