const geometry = require('./geometry');

function createPairedFinLayout(rng, fins) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { clip_multi, resample } = geometry;
  const { fin_a, fin_b } = fins;

  function deviate(n) {
    return rand() * 2 * n - n;
  }

  function buildPairedFinLayout(arg, curve1, c1) {
    let f2_curve;
    let f2_func, f2_a0, f2_a1;
    if (arg.pelvic_type == 0){
      f2_a0 = -0.8 + deviate(0.05);;
      f2_a1 = -0.5 + deviate(0.05);;
      f2_func = t=>(  (10+(15+noise(t*3)*60)*Math.sin(t*PI)**0.5)/85*arg.pelvic_length  );
    }else{
      f2_a0 = -0.9 + deviate(0.05);;
      f2_a1 = -0.3 + deviate(0.05);;
      f2_func = t=>( (t*0.5+0.5)*arg.pelvic_length  );
    }
    let c2,f2;
    if (arg.pelvic_texture_type == 0){
      f2_curve = resample(curve1.slice(arg.pelvic_start,arg.pelvic_end).reverse(),arg.pelvic_type?2:5);
      ;[c2,f2] = fin_a(f2_curve,f2_a0,f2_a1,f2_func);
    }else{
      f2_curve = resample(curve1.slice(arg.pelvic_start,arg.pelvic_end).reverse(),arg.pelvic_type?2:15);
      ;[c2,f2] = fin_b(f2_curve,f2_a0,f2_a1,f2_func);
    }
    f2 = clip_multi(f2,c1).false;

    let f3_curve;
    let f3_func, f3_a0, f3_a1;
    if (arg.anal_type == 0){
      f3_a0 = -0.4 + deviate(0.05);;
      f3_a1 = -0.4 + deviate(0.05);;
      f3_func = t=>(  (10+(10+noise(t*3)*30)*Math.sin(t*PI)**0.5)/50*arg.anal_length  );
    }else{
      f3_a0 = -0.4 + deviate(0.05);;
      f3_a1 = -0.4 + deviate(0.05);;
      f3_func = t=>(  arg.anal_length* (t*t*0.8+0.2)  );
    }
    let c3,f3;
    if (arg.anal_texture_type == 0){
      f3_curve = resample(curve1.slice(arg.anal_start,arg.anal_end).reverse(),5);
      ;[c3,f3] = fin_a(f3_curve,f3_a0,f3_a1,f3_func);
    }else{
      f3_curve = resample(curve1.slice(arg.anal_start,arg.anal_end).reverse(),15);
      ;[c3,f3] = fin_b(f3_curve,f3_a0,f3_a1,f3_func);
    }
    f3 = clip_multi(f3,c1).false;
    return { pelvic: f2, anal: f3 };
  }

  return { buildPairedFinLayout };
}

module.exports = { createPairedFinLayout };
