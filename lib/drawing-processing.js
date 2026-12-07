const geometry = require('./geometry');

function createDrawingProcessing(font) {
  const { get_bbox, trsl_poly, scl_poly, shr_poly, approx_poly_dp, dist } = geometry;
  const { put_text } = font;

function reframe(polylines,pad=20,text=null){
  const points = polylines.flat();
  if (points.length === 0) return polylines;

  let W = (500-pad*2);
  let H = (300-pad*2) - (text?10:0);
  let bbox = get_bbox(points);
  let sw = bbox.w > 0 ? W/bbox.w : Infinity;
  let sh = bbox.h > 0 ? H/bbox.h : Infinity;
  let s = Math.min(sw,sh);
  if (!Number.isFinite(s)) s = 1;
  let px = (W-bbox.w*s)/2;
  let py = (H-bbox.h*s)/2;
  for (let i = 0; i < polylines.length; i++){
    for (let j = 0; j < polylines[i].length; j++){
      let [x,y] = polylines[i][j];
      x = (x - bbox.x) * s + px+pad;
      y = (y - bbox.y) * s + py+pad;
      polylines[i][j] = [x,y];
    }
  }
  let [tw,tp] = text ? put_text(text) : [0,[]];
  tp = tp.map(p=>scl_poly(shr_poly(p,-0.3),0.3,0.3));
  tw *= 0.3;
  polylines.push(...tp.map(p=>trsl_poly(p,250-tw/2,300-pad+5)));
  return polylines;
}

function cleanup(polylines){
  for (let i = polylines.length-1; i>=0; i--){
    polylines[i] = approx_poly_dp(polylines[i],0.1);
    for (let j = 0; j < polylines[i].length; j++){
      for (let k = 0; k < polylines[i][j].length; k++){
        polylines[i][j][k] = ~~(polylines[i][j][k]*10000)/10000;
      }
    }
    if (polylines[i].length < 2){
      polylines.splice(i,1);
      continue;
    }
    if (polylines[i].length == 2){
      if (dist(...polylines[i][0],...polylines[i][1]) < 0.9) {
        polylines.splice(i,1);
        continue;
      }
    }
  }
  return polylines;
}

  return { reframe, cleanup };
}

module.exports = { createDrawingProcessing };
