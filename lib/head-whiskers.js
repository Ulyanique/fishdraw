function createHeadWhiskers(rng) {
  const { rand, noise } = rng;
  const PI = Math.PI;

  function barbel(x,y,n,ang,dd=3){
    let curve = [[x,y]];
    let sd = rand()*PI*2;
    let ar = 1;
    for (let i = 0; i < n; i++){
      x += Math.cos(ang)*dd;
      y += Math.sin(ang)*dd;
      ang += (noise(i*0.1,sd)-0.5)*ar;
      if (i < n/2){
        ar *= 1.02;
      }else{
        ar *= 0.92;
      }
      curve.push([x,y]);
    }
    let o0 = [];
    let o1 = [];
    for (let i = 0; i < n-1; i++){
      let t = i/(n-1);
      let w = 1.5*(1-t);

      let a = curve[i-1];
      let b = curve[i];
      let c = curve[i+1];

      let a1 = Math.atan2(c[1]-b[1],c[0]-b[0]);
      let a2;

      if (a){
        let a0 = Math.atan2(a[1]-b[1],a[0]-b[0]);

        a1 -= PI*2;
        while (a1 < a0){
          a1 += PI*2;
        }
        a2 = (a0+a1)/2;
      }else{
        a2 = a1-PI/2;
      }

      o0.push([
        b[0]+Math.cos(a2)*w,
        b[1]+Math.sin(a2)*w
      ])
      o1.push([
        b[0]+Math.cos(a2+PI)*w,
        b[1]+Math.sin(a2+PI)*w
      ])
    }
    o0.push(curve[curve.length-1]);
    return o0.concat(o1.slice().reverse());
  }

  return { barbel };
}

module.exports = { createHeadWhiskers };
