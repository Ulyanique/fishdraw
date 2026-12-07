const geometry = require('./geometry');

function createHeadOutline(rng) {
  const { noise } = rng;
  const PI = Math.PI;
  const { lerp2d, pow, pt_seg_dist } = geometry;

  function buildHeadOutline(x0, y0, x1, y1, x2, y2, arg) {
    let n = 20;
    let curve0 = [];
    let curve1 = [];
    let curve2 = [];
    for (let i = 0; i < n; i++){
      let t = i/(n-1);
      let a = PI/2 * t;
      let x = x1-pow(Math.cos(a),1.5)*(x1-x0);
      let y = y0-pow(Math.sin(a),1.5)*(y0-y1);
      // let x = lerp(x0,x1,t);
      // let y = lerp(y0,y1,t);

      let dx = (noise(x*0.01,y*0.01,9)*40-20)*(1.01-t);
      let dy = (noise(x*0.01,y*0.01,8)*40-20)*(1.01-t);
      curve0.push([x+dx,y+dy]);
    }
    for (let i = 0; i < n; i++){
      let t = i/(n-1);
      let a = PI/2 * t;
      let x = x2-pow(Math.cos(a),0.8)*(x2-x0);
      let y = y0+pow(Math.sin(a),1.5)*(y2-y0);

      let dx = (noise(x*0.01,y*0.01,9)*40-20)*(1.01-t);
      let dy = (noise(x*0.01,y*0.01,8)*40-20)*(1.01-t);
      curve1.unshift([x+dx,y+dy]);
    }
    let ang = Math.atan2(y2-y1,x2-x1);
    for (let i = 1; i < n-1; i++){
      let t = i/(n-1);
      let p = lerp2d(x1,y1,x2,y2,t);
      let s = pow(Math.sin(t*Math.PI),0.5);
      let r = noise(t*2,1.2) * s * 20;

      let dx = Math.cos(ang-Math.PI/2) * r;
      let dy = Math.sin(ang-Math.PI/2) * r;
      curve2.push([ p[0]+dx,p[1]+dy ])
    }
    let outline = curve0.concat(curve2).concat(curve1);

    let inline = curve2.slice(~~(curve2.length/3)).concat(curve1.slice(0,~~(curve1.length/2))).slice(0,curve0.length);
    for (let i = 0; i < inline.length; i++){
      let t = i/(inline.length-1);
      let s = Math.sin(t*PI)**2*0.1+0.12;
      inline[i] = lerp2d(...inline[i],...curve0[i],s);
    }
    let dix = (x0-inline[inline.length-1][0])*0.3;
    let diy = (y0-inline[inline.length-1][1])*0.2;
    for (let i = 0; i < inline.length; i++){
      inline[i][0] += dix;
      inline[i][1] += diy;
    }


    let par = [0.475,0.375];
    let ex = x0*par[0] + x1*par[1] + x2*(1-par[0]-par[1]);
    let ey = y0*par[0] + y1*par[1] + y2*(1-par[0]-par[1]);
    let d0 = pt_seg_dist([ex,ey],[x0,y0],[x1,y1]);
    let d1 = pt_seg_dist([ex,ey],[x0,y0],[x2,y2]);
    if (d0 < arg.eye_size && d1 < arg.eye_size){
      arg.eye_size = Math.min(d0,d1);
    }else if (d0 < arg.eye_size){
      let ang = Math.atan2(y1-y0,x1-x0)+PI/2;
      ex = x0*0.5+x1*0.5 + Math.cos(ang)*arg.eye_size;
      ey = y0*0.5+y1*0.5 + Math.sin(ang)*arg.eye_size;
    }

    return { curve0, curve1, curve2, outline, inline, ex, ey };
  }

  return { buildHeadOutline };
}

module.exports = { createHeadOutline };
