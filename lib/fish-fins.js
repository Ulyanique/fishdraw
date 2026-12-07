const geometry = require('./geometry');
const { createFishTail } = require('./fish-tail');

function createFinLayout(rng, fins) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { dist, lerp, lerp2d, clip_multi, resample, trsl_poly, poly_union } = geometry;
  const { fin_a, fin_b } = fins;
  const { buildTailLayout } = createFishTail(rng, fins);

  function deviate(n) {
    return rand() * 2 * n - n;
  }

  function buildFinLayout(arg, contour, body) {
    const { curve0, curve1 } = contour;
    let outline = contour.outline;
    let bd = body;

    let f0_func, f0_a0, f0_a1, f0_cv;
    if (arg.dorsal_type == 0){
      f0_a0 = 0.2 + deviate(0.05);
      f0_a1 = 0.3 + deviate(0.05);
      f0_cv = 0;
      f0_func = t=>(  (0.3+noise(t*3)*0.7)*arg.dorsal_length *Math.sin(t*PI)**0.5  );
    }else if (arg.dorsal_type == 1){
      f0_a0 = 0.6 + deviate(0.05);
      f0_a1 = 0.3 + deviate(0.05);
      f0_cv = arg.dorsal_length/8;
      f0_func = t=>(  arg.dorsal_length* ((Math.pow(t-1,2))*0.5 + (1-t)*0.5)  );
    }
    let f0_curve,c0,f0;
    if (arg.dorsal_texture_type == 0){
      f0_curve = resample(curve0.slice(arg.dorsal_start,arg.dorsal_end),5);
      ;[c0,f0] = fin_a(f0_curve,f0_a0,f0_a1,f0_func,false,f0_cv,0);
    }else{
      f0_curve = resample(curve0.slice(arg.dorsal_start,arg.dorsal_end),15);
      ;[c0,f0] = fin_b(f0_curve,f0_a0,f0_a1,f0_func);
    }
    f0 = clip_multi(f0,trsl_poly(outline,0,0.001)).false;

    let f1_curve = [];
    let f1_func, f1_a0, f1_a1, f1_soft, f1_cv;
    let f1_pt = lerp2d(...curve0[arg.wing_start],...curve1[arg.wing_end],arg.wing_y);

    for (let i = 0; i < 10; i++){
      let t = i/9;
      let y = lerp(f1_pt[1]-arg.wing_width/2,f1_pt[1]+arg.wing_width/2,t);
      f1_curve.push([f1_pt[0] /*+ Math.sin(t*PI)*2*/,y]);
    }
    if (arg.wing_type == 0){
      f1_a0 = -0.4 + deviate(0.05);
      f1_a1 = 0.4 + deviate(0.05);
      f1_soft = 10;
      f1_cv = 0;
      f1_func = t=>(  (40+(20+noise(t*3)*70)*Math.sin(t*PI)**0.5)/130*arg.wing_length  );
    }else{
      f1_a0 = 0 + deviate(0.05);
      f1_a1 = 0.4 + deviate(0.05);
      f1_soft = 5;
      f1_cv = arg.wing_length/25;
      f1_func = t=>(  arg.wing_length*(1-t*0.95)  );
    }

    let c1,f1;
    if (arg.wing_texture_type == 0){
      f1_curve = resample(f1_curve,1.5);
      ;[c1,f1] = fin_a(f1_curve,f1_a0,f1_a1,f1_func,1,f1_cv,0,f1_soft);
    }else{
      f1_curve = resample(f1_curve,4);
      ;[c1,f1] = fin_b(f1_curve,f1_a0,f1_a1,f1_func,0.3);
    }
    bd = clip_multi(bd,c1).false;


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

    const tailLayout = buildTailLayout(arg, curve0, curve1, outline, bd, c1);
    outline = tailLayout.outline;
    bd = tailLayout.body;

    return {
      body: bd,
      outline,
      dorsalClip: c0,
      wingClip: c1,
      dorsal: f0,
      wing: f1,
      pelvic: f2,
      anal: f3,
      tail: tailLayout.tail,
      finlets: tailLayout.finlets,
    };
  }

  return { buildFinLayout };
}

module.exports = { createFinLayout };
