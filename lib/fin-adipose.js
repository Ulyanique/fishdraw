const geometry = require('./geometry');

function createAdiposeFin(rng) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { binclip, clip, clip_multi, dist, lerp, resample, trsl_poly } = geometry;

  function fin_adipose(curve,dx,dy,r){
    let n = 20;
    let [x0,y0] = curve[~~(curve.length/2)];
    let [x,y] = [x0+dx,y0+dy];
    let [x1,y1] = curve[0];
    let [x2,y2] = curve[curve.length-1];
    let d1 = dist(x,y,x1,y1);
    let d2 = dist(x,y,x2,y2);
    let a1 = Math.acos(r/d1);
    let a2 = Math.acos(r/d2);
    let a01 = Math.atan2(y1-y,x1-x)+a1;
    let a02 = Math.atan2(y2-y,x2-x)-a2;
    a02 -= PI*2;
    while (a02 < a01){
      a02 += PI*2;
    }
    let out0 = [[x1,y1]]
    for (let i = 0; i < n; i++){
      let t = i/(n-1);
      let a = lerp(a01,a02,t);
      let p = [
        x+Math.cos(a)*r,
        y+Math.sin(a)*r,
      ]
      out0.push(p);
    }
    out0.push([x2,y2]);
    out0 = resample(out0,3);
    for (let i = 0; i < out0.length; i++){
      let t = i/(out0.length-1);
      let s = Math.sin(t*PI);
      let [x,y] = out0[i];
      out0[i][0] += (noise(x*0.01,y*0.01)-0.5)*s*50;
      out0[i][1] += (noise(x*0.01,y*0.01)-0.5)*s*50;
    }
    let cc = out0.concat(curve.slice().reverse());
    let out1 = clip(trsl_poly(out0,0,4),cc).true;

    out1 = clip_multi(out1,(x,y,t)=>(rand()<Math.sin(t*PI)),binclip).true;
    return [cc,[out0,...out1]];

  }

  return { fin_adipose };
}

module.exports = { createAdiposeFin };
