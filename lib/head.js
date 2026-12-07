const geometry = require('./geometry');
const { createHeadFeatures } = require('./head-features');
const { createHeadOutline } = require('./head-outline');

function createHead(rng, patterns) {
  const { rand } = rng;
  const PI = Math.PI;
  const { clip, clip_multi, dist, trsl_poly } = geometry;
  const { shade_shape, vein_shape } = patterns;
  const { fish_lip, fish_teeth, fish_jaw, fish_eye_a, fish_eye_b, barbel } = createHeadFeatures(rng, patterns);
  const { buildHeadOutline } = createHeadOutline(rng);

function fish_head(x0,y0,x1,y1,x2,y2,arg){
  const { curve0, curve1, curve2, outline, inline, ex, ey } = buildHeadOutline(x0, y0, x1, y1, x2, y2, arg);

  let jaw_pt0 = curve1[18-arg.mouth_size];
  let jaw_l = dist(...jaw_pt0,...curve1[18])*arg.jaw_size;
  let jaw_ang0 = Math.atan2(curve1[18][1]-jaw_pt0[1],curve1[18][0]-jaw_pt0[0]);
  let jaw_ang =jaw_ang0- (arg.has_teeth*0.5+0.5)*arg.jaw_open*PI/4;
  let jaw_pt1 = [
    jaw_pt0[0]+Math.cos(jaw_ang)*jaw_l,
    jaw_pt0[1]+Math.sin(jaw_ang)*jaw_l,
  ]

  let [eye0,ef] = (arg.eye_type?fish_eye_b:fish_eye_a)(ex,ey,arg.eye_size);
  ef = clip_multi(ef,outline).true;

  let inlines = clip(inline,eye0).false;

  let lip0 = fish_lip(...jaw_pt0,...curve1[18],3);

  let lip1 = fish_lip(...jaw_pt0,...jaw_pt1,3);

  let [jc,jaw] = fish_jaw(...curve1[15-arg.mouth_size],...jaw_pt0,...jaw_pt1);

  jaw = clip_multi(jaw,lip1).false;
  jaw = clip_multi(jaw,outline).false;

  let teeth0s = [];
  let teeth1s = [];
  if (arg.has_teeth){
    let teeth0 = fish_teeth(...jaw_pt0,...curve1[18],arg.teeth_length,-1,arg.teeth_space);
    let teeth1 = fish_teeth(...jaw_pt0,...jaw_pt1,    arg.teeth_length,1,arg.teeth_space);

    teeth0s = clip_multi(teeth0,lip0).false;
    teeth1s = clip_multi(teeth1,lip1).false;
  }

  let olines = clip(outline,lip0).false;

  let lip0s = clip(lip0,lip1).false;

  let sh = shade_shape(outline,6,-6,-6);
  sh = clip_multi(sh,lip0).false;
  sh = clip_multi(sh,eye0).false;

  let sh2 = vein_shape(outline,arg.head_texture_amount);

  // let sh2 = patternshade_shape(outline,3,(x,y)=>{
  //   return noise(x*0.1,y*0.1)>0.6;
  // })

  sh2 = clip_multi(sh2,lip0).false;
  sh2 = clip_multi(sh2,eye0).false;

  let bbs = [];

  lip1s = [lip1];

  if (arg.has_moustache){
    let bb0 = barbel(...jaw_pt0,arg.moustache_length,PI*3/4,1.5);
    lip1s = clip(lip1,bb0).false;
    jaw = clip_multi(jaw,bb0).false;
    bbs.push(bb0);
  }

  if (arg.has_beard){
    let jaw_pt;
    if (jaw[0] && jaw[0].length){
      jaw_pt = jaw[0][~~(jaw[0].length/2)];
    }else{
      jaw_pt = curve1[8];
    }
    let bb1 = trsl_poly(barbel(...jaw_pt,arg.beard_length,PI*0.6+rand()*0.4-0.2),rand()*1-0.5,rand()*1-0.5);
    let bb2 = trsl_poly(barbel(...jaw_pt,arg.beard_length,PI*0.6+rand()*0.4-0.2),rand()*1-0.5,rand()*1-0.5);
    let bb3 = trsl_poly(barbel(...jaw_pt,arg.beard_length,PI*0.6+rand()*0.4-0.2),rand()*1-0.5,rand()*1-0.5);

    let bb3c = clip_multi([bb3],bb2).false;
    bb3c = clip_multi(bb3c,bb1).false;
    let bb2c = clip_multi([bb2],bb1).false;
    bbs.push(bb1,...bb2c,...bb3c);
  }

  let outlinel = [[0,0],[curve0[curve0.length-1][0],0],curve0[curve0.length-1],...curve2,curve1[0],[curve1[0][0],300],[0,300]];


  return [outlinel,[
    ...olines,...inlines,
    ...lip0s,...lip1s,
    ...ef,...sh,...sh2,
    ...bbs,
    ...teeth0s,...teeth1s,
    ...jaw]];
}

  return { fish_lip, fish_teeth, fish_jaw, fish_eye_a, fish_eye_b, barbel, fish_head };
}

module.exports = { createHead };
