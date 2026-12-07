const bridging = require('./bridging');
const union = require('./union');

module.exports = { ...bridging, ...union };
