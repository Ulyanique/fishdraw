const geometry = require('./geometry');

function createFishTail(rng, fins) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { dist, resample, clip_multi, trsl_poly, poly_union } = geometry;
  const { fin_a, finlet, fin_adipose } = fins;

  function buildTailLayout(arg, curve0, curve1, outline, bd, c1) {
    let f4_curve, c4, f4;
    let f4_r = dist(...curve0[curve0.length-2],...curve1[curve1.length-2]);
    let f4_n = ~~(f4_r/1.5);
    f4_n = Math.max(Math.min(f4_n,20),8);
    let f4_d = f4_r/f4_n;
    // console.log(f4_n,f4_d);
    if (arg.tail_type == 0){
      f4_curve = [curve0[curve0.length-1], curve1[curve1.length-1]];
      f4_curve = resample(f4_curve,f4_d);
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>(  (75-(10+noise(t*3)*10)*Math.sin(3*t*PI-PI))/75*arg.tail_length  ),1);
    }else if (arg.tail_type == 1){
      f4_curve = [curve0[curve0.length-2], curve1[curve1.length-2]];
      f4_curve = resample(f4_curve,f4_d);
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>( arg.tail_length*(Math.sin(t*PI)*0.5+0.5)  ),1);
    }else if (arg.tail_type == 2){
      f4_curve = [curve0[curve0.length-1], curve1[curve1.length-1]];
      f4_curve = resample(f4_curve,f4_d*0.7);
      let cv = arg.tail_length/8;
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>(  (Math.abs(Math.cos(PI*t))*0.8+0.2)*arg.tail_length  ),1,cv,-cv);
    }else if (arg.tail_type == 3){
      f4_curve = [curve0[curve0.length-2], curve1[curve1.length-2]];
      f4_curve = resample(f4_curve,f4_d);
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>(  (1-Math.sin(t*PI)*0.3)*arg.tail_length  ),1);
    }else if (arg.tail_type == 4){
      f4_curve = [curve0[curve0.length-2], curve1[curve1.length-2]];
      f4_curve = resample(f4_curve,f4_d);
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>(  (1-Math.sin(t*PI)*0.6)*(1-t*0.45)*arg.tail_length  ),1);
    }else if (arg.tail_type == 5){
      f4_curve = [curve0[curve0.length-2], curve1[curve1.length-2]];
      f4_curve = resample(f4_curve,f4_d);
      ;[c4,f4] = fin_a(f4_curve,-0.6,0.6,t=>(  (1-Math.sin(t*PI)**0.4*0.55)*arg.tail_length  ),1);
    }
    // f4 = clip_multi(f4,trsl_poly(outline,-1,0)).false;
    bd = clip_multi(bd,trsl_poly(c4,1,0)).false;

    f4 = clip_multi(f4,c1).false;

    let f5_curve,c5,f5=[];
    if (arg.finlet_type == 0){
      //pass
    }else if (arg.finlet_type == 1){
      f5_curve = resample(curve0.slice(arg.dorsal_end,-2),5);
      ;[c5,f5] = finlet(f5_curve,5);
      f5_curve = resample(curve1.slice(arg.anal_end,-2).reverse(),5);
      if (f5_curve.length>1){
        ;[c5,f5] = finlet(f5_curve,5);
      }
    }else if (arg.finlet_type == 2){
      f5_curve = resample(curve0.slice(27,30),5);
      ;[c5,f5] = fin_adipose(f5_curve,20,-5,6);
      outline = poly_union(outline,trsl_poly(c5,0,-1));
    }else{
      f5_curve = resample(curve0.slice(arg.dorsal_end+2,-3),5);
      if (f5_curve.length>2){
        ;[c5,f5] = fin_a(f5_curve,0.2,0.3, t=>(  (0.3+noise(t*3)*0.7)*arg.dorsal_length*0.6 *Math.sin(t*PI)**0.5  ));
      }

    }
    return { outline, body: bd, tail: f4, finlets: f5 };
  }

  return { buildTailLayout };
}

module.exports = { createFishTail };
