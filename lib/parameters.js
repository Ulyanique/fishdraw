const { default_params } = require('./parameter-defaults');
const { applyBodyParameters, applyDorsalWingParameters, applyPairedAndTailParameters, applyHeadParameters } = require('./parameter-groups');

function createParameters(rng) {
  const { rand } = rng;

  function choice(opts,percs){
    if (!percs){
      percs = opts.map(x=>1);
    }
    let s = 0;
    for (let i = 0; i < percs.length; i++){
      s += percs[i];
    }
    let r = rand()*s;
    s = 0;
    for (let i = 0; i < percs.length; i++){
      s += percs[i];
      if (r <= s){
        return opts[i];
      }
    }
  }

  function rndtri(a,b,c){
    let s0 = (b-a)/2;
    let s1 = (c-b)/2;
    let s = s0 + s1;
    let r = rand()*s;
    if (r < s0){
      //d * d/(b-a) / 2 = r;
      let d = Math.sqrt(2*r*(b-a));
      return a + d;
    }
    //d * d/(c-b) / 2 = s-r;
    let d = Math.sqrt(2*(s-r)*(c-b));
    return c-d;
  }

  function generate_params(){

    let arg = default_params();
    applyBodyParameters(arg, choice, rndtri);
    applyDorsalWingParameters(arg, choice, rndtri);
    applyPairedAndTailParameters(arg, choice, rndtri);
    applyHeadParameters(arg, choice, rndtri);

    return arg;
  }
  return { default_params, generate_params };
}

module.exports = { createParameters };
