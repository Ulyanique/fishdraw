const geometry = require('./geometry');

function createBodyTextureD(rng, patterns) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { lerp2d, clip_multi, binclip, resample } = geometry;
  const { vein_shape } = patterns;

  function fish_body_d(curve0,curve1,scale_scale){
    let curve2 = [];
    for (let i = 0; i < curve0.length; i++){
      curve2.push(lerp2d(...curve0[i],...curve1[i],0.4));
    }
    curve0 = resample(curve0,10*scale_scale);
    curve1 = resample(curve1,10*scale_scale);
    curve2 = resample(curve2,10*scale_scale);

    let outline1 = curve0.concat(curve1.slice().reverse());
    let outline2 = curve0.concat(curve2.slice().reverse());

    let o0 = [curve2];
    for (let i = 3; i < Math.min(curve0.length,curve1.length,curve2.length); i++){
      let a = [curve0[i],curve2[i-3]];
      let b = [curve2[i-3],curve1[i]];

      o0.push(a,b);
    }

    let o1 = [];
    for (let i = 0; i < o0.length; i++){
      o0[i] = resample(o0[i],4);
      for (let j = 0; j < o0[i].length; j++){
        let [x,y] = o0[i][j];
        let dx = 30*(noise(x*0.01,y*0.01,-1)-0.5);
        let dy = 30*(noise(x*0.01,y*0.01,9)-0.5);
        o0[i][j][0] += dx;
        o0[i][j][1] += dy;
      }

      o1.push(...binclip(o0[i],(x,y,t)=>(
        (rand()>Math.cos(t*PI) && rand() < x/500) || (rand()>Math.cos(t*PI) && rand() < x/500)
      )).true);
    }
    o1 = clip_multi(o1,outline1).true;

    let sh = vein_shape(outline1);

    let o = [];
    o.push(curve0,curve1.slice().reverse(),...o1,...sh);
    return o;
  }

  return { fish_body_d };
}

module.exports = { createBodyTextureD };
