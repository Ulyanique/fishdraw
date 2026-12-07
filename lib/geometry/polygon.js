const intersections = require('./intersections');
const boolean = require('./boolean');
const clipping = require('./clipping');

module.exports = { ...intersections, ...boolean, ...clipping };
