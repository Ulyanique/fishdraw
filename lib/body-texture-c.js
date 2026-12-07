const geometry = require('./geometry');

function createBodyTextureC(rng) {
  const { rand, noise } = rng;
  const PI = Math.PI;
  const { lerp2d, get_bbox, clip_multi, binclip, resample } = geometry;

  function fish_body_c(curve0,curve1,scale_scale){
    let step = 6*scale_scale;

    let curve2 = [];
    let curve3 = [];

    for (let i = 0; i < curve0.length; i++){
      curve2.push(lerp2d(...curve0[i],...curve1[i],0.95));
      curve3.push(lerp2d(...curve0[i],...curve1[i],0.4));
    }
    let outline1 = curve0.concat(curve1.slice().reverse());
    let outline2 = curve0.concat(curve2.slice().reverse());

    let bbox = get_bbox(curve0.concat(curve1));
    bbox.x -= step;
    bbox.y -= step;
    bbox.w += step*2;
    bbox.h += step*2;

    let lines = [curve3.reverse()];

    for (let i = -bbox.h; i < bbox.w; i+=step){
      let x0 = bbox.x + i;
      let y0 = bbox.y;
      let x1 = bbox.x + i + bbox.h;
      let y1 = bbox.y + bbox.h;
      lines.push([[x0,y0],[x1,y1]]);
    }
    for (let i = 0; i < bbox.w+bbox.h; i+=step){
      let x0 = bbox.x + i;
      let y0 = bbox.y;
      let x1 = bbox.x + i - bbox.h;
      let y1 = bbox.y + bbox.h;
      lines.push([[x0,y0],[x1,y1]]);
    }
    for (let i = 0; i < lines.length; i++){
      lines[i] = resample(lines[i],4);
      for (let j = 0;j < lines[i].length; j++){
        let [x,y] = lines[i][j];
        let t = (y-bbox.y)/bbox.h;
        let y1 = -Math.cos(t*PI)*bbox.h/2+bbox.y+bbox.h/2;

        let dx = (noise(x*0.005,y1*0.005,0.1)-0.5)*50;
        let dy = (noise(x*0.005,y1*0.005,1.2)-0.5)*50;

        lines[i][j][0] += dx;
        lines[i][j][1] = y1 + dy;
      }
    }

    let o0 = clip_multi(lines,outline2)[true];

    o0 = clip_multi(o0,(x,y,t)=>(rand()>t||rand()>t),binclip).true;


    let o = [];

    o.push(curve0,curve1.slice().reverse(),...o0);
    return o;
  }

  return { fish_body_c };
}

module.exports = { createBodyTextureC };
