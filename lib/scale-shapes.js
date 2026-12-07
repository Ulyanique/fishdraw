const { pow } = require('./geometry');

function createScaleShapes(rng) {
  const { rand } = rng;
  const PI = Math.PI;

  function squama_mask(w,h){
    let p = [];
    let n = 7;
    for (let i = 0; i < n; i++){
      let t = i/n;
      let a = t * PI * 2;
      let x = -pow(Math.cos(a),1.3)*w;
      let y =  pow(Math.sin(a),1.3)*h;
      p.push([x,y]);
    }
    return p;
  }

  function squama(w,h,m=3) {
    let p = [];
    let n = 8;
    for (let i = 0; i < n; i++){
      let t = i/(n-1);
      let a = t * PI + PI/2;
      let x = -pow(Math.cos(a),1.4)*w;
      let y =  pow(Math.sin(a),1.4)*h;
      p.push([x,y]);
    }
    let q = [p];
    for (let i = 0; i < m; i++){
      let t = i/(m-1);
      q.push([
        [-w*0.3 + (rand()-0.5),-h*0.2+t*h*0.4 + (rand()-0.5)],
        [ w*0.5 + (rand()-0.5),-h*0.3+t*h*0.6 + (rand()-0.5)]
      ]);
    }
    return q;
  }

  return { squama_mask, squama };
}

module.exports = { createScaleShapes };
