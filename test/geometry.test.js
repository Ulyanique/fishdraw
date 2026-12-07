const test = require('node:test');
const assert = require('node:assert/strict');
const { dist, get_bbox, seg_isect, poly_bridge, poly_union, clip, isect_circ_line, resample, pt_seg_dist, approx_poly_dp } = require('../lib/geometry');
const fishdraw = require('../fishdraw.js');

test('geometry primitives handle basic finite inputs', () => {
  assert.equal(dist(0, 0, 3, 4), 5);
  assert.deepEqual(get_bbox([[2, 8], [-1, 4], [3, -2]]), { x: -1, y: -2, w: 4, h: 10 });
  assert.equal(pt_seg_dist([2, 2], [0, 0], [4, 0]), 2);
});

test('segment intersection returns its location and normalized offsets', () => {
  const intersection = seg_isect(0, 0, 10, 0, 5, -5, 5, 5);
  assert.equal(intersection.t, 0.5);
  assert.equal(intersection.s, 0.5);
  assert.deepEqual(intersection.xy, [5, 0]);
  assert.equal(seg_isect(0, 0, 10, 0, 0, 1, 10, 1), null);
});

test('polygon bridging remains available through the geometry facade', () => {
  const first = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const second = [[3, 0], [4, 0], [4, 1], [3, 1]];
  assert.deepEqual(poly_bridge(first, second), [first[0], ...second, ...first.slice(1)]);
  assert.deepEqual(poly_union(first, second), poly_bridge(first, second));
});

test('polygon union traces the outline of overlapping rectangles', () => {
  const left = [[0, 0], [4, 0], [4, 4], [0, 4]];
  const right = [[2, 2], [6, 2], [6, 6], [2, 6]];
  assert.deepEqual(poly_union(left, right), [
    [0, 0], [4, 0], [4, 2], [6, 2], [6, 6], [2, 6], [2, 4], [0, 4]
  ]);
});

test('polygon clipping splits a crossing line at the polygon boundary', () => {
  const rectangle = [[0, 0], [10, 0], [10, 10], [0, 10]];
  const result = clip([[-1, 5], [11, 5]], rectangle);
  assert.equal(result.true.length, 1);
  assert.equal(result.false.length, 2);
  assert.deepEqual(result.true[0][0], [0, 5]);
  assert.ok(Math.abs(result.true[0][1][0] - 10) < 1e-9);
  assert.equal(result.true[0][1][1], 5);
});

test('circle-line intersection helper remains available through the geometry facade', () => {
  assert.equal(isect_circ_line(0, 0, 1, 0, 0, 2, 0), 0.5);
  assert.equal(isect_circ_line(0, 0, 1, 2, 0, 3, 0), null);
});

test('resampling preserves endpoints and safely skips repeated vertices', () => {
  const source = [[0, 0], [0, 0], [3, 4]];
  const result = resample(source, 2);
  assert.deepEqual(result[0], [0, 0]);
  assert.deepEqual(result.at(-1), [3, 4]);
  assert.ok(result.every(point => point.every(Number.isFinite)));
  assert.deepEqual(source, [[0, 0], [0, 0], [3, 4]]);
});

test('polyline simplification removes points within tolerance', () => {
  assert.deepEqual(approx_poly_dp([[0, 0], [1, 0.01], [2, 0]], 0.1), [[0, 0], [2, 0]]);
  assert.deepEqual(approx_poly_dp([[0, 0], [1, 1]], 0.1), [[0, 0], [1, 1]]);
});

test('reframe is safe for empty and zero-width or zero-height drawings', () => {
  assert.deepEqual(fishdraw.reframe([]), []);
  for (const source of [
    [[[5, 5]]],
    [[[0, 5], [10, 5]]],
    [[[5, 0], [5, 10]]]
  ]) {
    const reframed = fishdraw.reframe(source.map(line => line.map(point => point.slice())));
    assert.ok(reframed.flat(2).every(Number.isFinite));
  }
});

test('cleanup removes short two-point strokes based on their own endpoints', () => {
  const lines = [
    [[0, 0], [0.1, 0]],
    [[10, 10], [20, 10]],
    [[30, 30], [30.5, 30]]
  ];
  assert.deepEqual(fishdraw.cleanup(lines), [[[10, 10], [20, 10]]]);
});
