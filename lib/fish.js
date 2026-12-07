const geometry = require('./geometry');
const { createContourBuilder } = require('./fish-contour');
const { createFinLayout } = require('./fish-fins');
const { createFishDetails } = require('./fish-details');

function createFish(rng, patterns, bodies, fins, head) {
  const { fish_body_a, fish_body_b, fish_body_c, fish_body_d } = bodies;
  const { buildBodyOutline } = createContourBuilder(rng, geometry, patterns);
  const { buildFinLayout } = createFinLayout(rng, fins);
  const { buildFishDetails } = createFishDetails(geometry, patterns, head);

function fish(arg){
  const contour = buildBodyOutline(arg);
  let body;
  if (arg.scale_type == 0) {
    body = fish_body_a(contour.curve0, contour.curve1, arg.scale_scale, contour.patternFunction);
  } else if (arg.scale_type == 1) {
    body = fish_body_b(contour.curve0, contour.curve1, arg.scale_scale, contour.patternFunction);
  } else if (arg.scale_type == 2) {
    body = fish_body_c(contour.curve0, contour.curve1, arg.scale_scale);
  } else if (arg.scale_type == 3) {
    body = fish_body_d(contour.curve0, contour.curve1, arg.scale_scale);
  }
  const finLayout = buildFinLayout(arg, contour, body);
  return buildFishDetails(arg, contour, finLayout);
}

  return { fish };
}

module.exports = { createFish };
