function createFinlet(rng) {
  const { noise } = rng;
  const PI = Math.PI;
  const { resample } = require('./geometry');

  function finlet(curve,h,dir=1){
    let angs = [];
    for (let i = 0; i < curve.length; i++){
      if (i == 0){
        angs.push( Math.atan2(curve[i+1][1]-curve[i][1], curve[i+1][0]-curve[i][0]) - PI/2 );
      }else if (i == curve.length-1){
        angs.push( Math.atan2(curve[i][1]-curve[i-1][1], curve[i][0]-curve[i-1][0]) - PI/2 );
      }else{
        let a0 = Math.atan2(curve[i-1][1]-curve[i][1], curve[i-1][0]-curve[i][0]);
        let a1 = Math.atan2(curve[i+1][1]-curve[i][1], curve[i+1][0]-curve[i][0]);
        while (a1 > a0){
          a1 -= PI*2;
        }
        a1 += PI*2;
        let a = (a0+a1)/2;
        angs.push(a);
      }
    }
    let out0 = [];
    for (let i = 0; i < curve.length; i++){
      let t = i/(curve.length-1);
      let a = angs[i];
      let w = (i+1) % 3 ? 0 : h;
      if (dir > 0){
        w *= (1-t*0.5);
      }else{
        w *= 0.5 + t * 0.5
      }

      let [x0,y0] = curve[i];
      let x1 = x0 + Math.cos(a)*w;
      let y1 = y0 + Math.sin(a)*w;
      out0.push([x1,y1]);

    }
    out0 = resample(out0,2);
    for (let i = 0; i < out0.length; i++){
      let [x,y] = out0[i];
      out0[i][0] += noise(x*0.1,y*0.1)*2-3;
      out0[i][1] += noise(x*0.1,y*0.1)*2-3;
    }
    out0.push(curve[curve.length-1]);
    return [out0.concat(curve.slice().reverse()),[out0]];
  }

  return { finlet };
}

module.exports = { createFinlet };
