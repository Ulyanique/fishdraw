const primitives = require('./geometry/primitives');
const polygon = require('./geometry/polygon');
const polyline = require('./geometry/polyline');

module.exports = { ...primitives, ...polygon, ...polyline };
