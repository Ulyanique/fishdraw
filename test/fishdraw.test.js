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
  assert.equal(first.length, 773);
  assert.deepEqual(first[0].slice(0, 2), [[123.7708, 133.0894], [144.2998, 125.7869]]);
  assert.ok(first.length > 0);
  assert.ok(first.every(line => line.length >= 2 && line.flat().every(Number.isFinite)));
});

test('different seeds produce different drawings', () => {
  assert.notDeepEqual(fishdraw.main('random fish one'), fishdraw.main('random fish two'));
});

test('seed strings map to stable non-zero random states', () => {
  assert.equal(fishdraw.str_to_seed('same'), fishdraw.str_to_seed('same'));
  assert.notEqual(fishdraw.str_to_seed('same'), fishdraw.str_to_seed('different'));
});

test('legacy library API and all exporters remain available', () => {
  const lines = [[[0, 0], [2, 3]]];
  assert.equal(typeof fishdraw.generate_params, 'function');
  assert.equal(typeof fishdraw.default_params, 'function');
  assert.equal(typeof fishdraw.fish, 'function');
  assert.match(fishdraw.draw_svg(lines), /<svg/);
  assert.match(fishdraw.draw_svg_anim(lines, 0.005), /<animate/);
  assert.match(fishdraw.draw_ps(lines), /%!PS-Adobe/);
  assert.equal(fishdraw.reframe([[[0, 0], [1, 1]]]).length, 1);
});

test('independent engines produce the same output for the same seed', () => {
  const { createEngine } = require('../lib/create-engine');
  assert.deepEqual(createEngine().main('engine isolation'), createEngine().main('engine isolation'));
});

test('CLI writes valid JSON for a supplied seed', () => {
  const output = execFileSync(process.execPath, [cli, '--seed', 'cli seed', '--format', 'json'], { encoding: 'utf8' });
  assert.ok(Array.isArray(JSON.parse(output)));
});

test('CLI dispatches each supported output format', () => {
  const { runCli } = require('../lib/cli');
  const calls = [];
  const api = {
    main: seed => { calls.push(['main', seed]); return [[[1, 2], [3, 4]]]; },
    draw_svg: () => 'svg-output',
    draw_svg_anim: (lines, speed) => { calls.push(['smil', speed]); return 'smil-output'; },
    draw_ps: () => 'ps-output',
  };
  for (const [format, expected] of [['svg', 'svg-output'], ['smil', 'smil-output'], ['json', '[[[1,2],[3,4]]]'], ['csv', '1,2,3,4'], ['ps', 'ps-output']]) {
    const output = [];
    assert.equal(runCli(api, ['--seed', 'format-test', '--format', format], { log: value => output.push(value), error: assert.fail }), 0);
    assert.deepEqual(output, [expected]);
  }
  assert.deepEqual(calls.find(([name]) => name === 'smil'), ['smil', 0.005]);
});

test('CLI reports unsupported formats, invalid speed, and missing values', () => {
  const unsupported = spawnSync(process.execPath, [cli, '--format', 'yaml'], { encoding: 'utf8' });
  assert.notEqual(unsupported.status, 0);
  assert.match(unsupported.stderr, /Unsupported format/);
  const invalidSpeed = spawnSync(process.execPath, [cli, '--speed', '0'], { encoding: 'utf8' });
  assert.notEqual(invalidSpeed.status, 0);
  assert.match(invalidSpeed.stderr, /positive number/);
  const missing = spawnSync(process.execPath, [cli, '--seed'], { encoding: 'utf8' });
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /Missing value/);
});
