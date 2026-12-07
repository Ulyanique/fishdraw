const FORMATS = new Set(['svg', 'smil', 'json', 'csv', 'ps']);

const USAGE = `Usage: node fishdraw.js [--seed <text>] [--format <svg|smil|json|csv|ps>] [--speed <factor>]

Generate a seeded procedural fish drawing. Output is written to stdout.
--speed is a positive drawing-speed factor for animated SVG (default: 1).
--help      Show this help.`;

function runCli(api, args, io = { log: console.log, error: console.error }) {
  let seed;
  let format = 'svg';
  let speedFactor = 1;

  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    if (option === '--help' || option === '-h') {
      io.log(USAGE);
      return 0;
    }
    if (!['--seed', '--format', '--speed'].includes(option)) {
      io.error(`Unknown option: ${option}\n\n${USAGE}`);
      return 1;
    }
    const value = args[++i];
    if (value === undefined || value.startsWith('--')) {
      io.error(`Missing value for ${option}.\n\n${USAGE}`);
      return 1;
    }
    if (option === '--seed') seed = value;
    if (option === '--format') format = value;
    if (option === '--speed') speedFactor = Number(value);
  }

  if (!FORMATS.has(format)) {
    io.error(`Unsupported format: ${format}\n\n${USAGE}`);
    return 1;
  }
  if (!Number.isFinite(speedFactor) || speedFactor <= 0) {
    io.error(`--speed must be a positive number.\n\n${USAGE}`);
    return 1;
  }

  const polylines = api.main(seed);
  const output = format === 'svg' ? api.draw_svg(polylines)
    : format === 'json' ? JSON.stringify(polylines)
    : format === 'smil' ? api.draw_svg_anim(polylines, 0.005 / speedFactor)
    : format === 'csv' ? polylines.map(line => line.flat().join(',')).join('\n')
    : api.draw_ps(polylines);
  io.log(output);
  return 0;
}

module.exports = { runCli, USAGE };
