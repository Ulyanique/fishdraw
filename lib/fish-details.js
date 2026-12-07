function createFishDetails(geometry, patterns, head) {
  const { clip_multi, poly_union, trsl_poly } = geometry;
  const { patternshade_shape, smalldot_shape } = patterns;
  const { fish_head } = head;

  function buildFishDetails(arg, contour, fins) {
    let { body: bd, outline, dorsalClip: c0, wingClip: c1, dorsal: f0, wing: f1,
      pelvic: f2, anal: f3, tail: f4, finlets: f5 } = fins;
    let { curve0, curve1, shading: sh, patternFunction: pattern_func } = contour;

    let cf,fh;
    if (arg.neck_type == 0){
      ;[cf,fh] = fish_head(50-arg.head_length,150+arg.nose_height,...curve0[6],...curve1[5],arg);
    }else{
      ;[cf,fh] = fish_head(50-arg.head_length,150+arg.nose_height,...curve0[5],...curve1[6],arg);
    }
    bd = clip_multi(bd,cf).false;

    sh = clip_multi(sh,cf).false;
    sh = clip_multi(sh,c1).false;

    f1 = clip_multi(f1,cf).false;

    f0 = clip_multi(f0,c1).false;

    let sh2 = [];
    if (pattern_func){
      if (arg.scale_type > 1){
        sh2 = patternshade_shape( poly_union(outline,trsl_poly(c0,0,3)  ),3.5,pattern_func);
      }else{
        sh2 = patternshade_shape( c0,4.5,pattern_func);
      }
      sh2 = clip_multi(sh2,cf).false;
      sh2 = clip_multi(sh2,c1).false;
    }

    let sh3 = [];
    if (arg.pattern_type == 4){
      sh3 = smalldot_shape( poly_union(outline,trsl_poly(c0,0,5)  ), arg.pattern_scale);
      sh3 = clip_multi(sh3,c1).false;
      sh3 = clip_multi(sh3,cf).false;
    }
    return bd.
    concat(f0).
    concat(f1).
    concat(f2).
    concat(f3).
    concat(f4).
    concat(f5).
    concat(fh).
    concat(sh).
    concat(sh2).
    concat(sh3).
    concat();
  }

  return { buildFishDetails };
}

module.exports = { createFishDetails };
