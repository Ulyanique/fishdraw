const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync, spawnSync } = require('node:child_process');
const path = require('node:path');
const fishdraw = require('../fishdraw.js');

const cli = path.join(__dirname, '..', 'fishdraw.js');

test('seeded drawings are reproducible even after generating another seed', () => {
  const first = fishdraw.main('repeatable seed');
  fishdraw.main('a different fish');
  const second = fishdraw.main('repeatable seed');
  assert.deepEqual(second, first);
  assert.ok(first.length > 0);
  assert.ok(first.every(line => line.length >= 2 && line.flat().every(Number.isFinite)));
});

test('seed strings map to stable non-zero random states', () => {
  assert.equal(fishdraw.str_to_seed('same'), fishdraw.str_to_seed('same'));
  assert.notEqual(fishdraw.str_to_seed('same'), fishdraw.str_to_seed('different'));
});

test('SVG helpers are available to library consumers', () => {
  const lines = [[[0, 0], [2, 3]]];
  assert.match(fishdraw.draw_svg(lines), /<svg/);
  assert.match(fishdraw.draw_svg_anim(lines, 0.005), /<animate/);
  assert.match(fishdraw.draw_ps(lines), /%!PS-Adobe/);
});

test('CLI writes valid JSON for a supplied seed', () => {
  const output = execFileSync(process.execPath, [cli, '--seed', 'cli seed', '--format', 'json'], { encoding: 'utf8' });
  assert.ok(Array.isArray(JSON.parse(output)));
});

test('CLI reports unsupported formats and missing values', () => {
  const unsupported = spawnSync(process.execPath, [cli, '--format', 'yaml'], { encoding: 'utf8' });
  assert.notEqual(unsupported.status, 0);
  assert.match(unsupported.stderr, /Unsupported format/);
  const missing = spawnSync(process.execPath, [cli, '--seed'], { encoding: 'utf8' });
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /Missing value/);
});
