const { createEngine } = require('./lib/create-engine');

const api = createEngine();
module.exports = api;

if (require.main === module) {
  const { runCli } = require('./lib/cli');
  const exitCode = runCli(api, process.argv.slice(2));
  if (exitCode !== 0) process.exitCode = exitCode;
}
