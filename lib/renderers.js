const exporters = require('./exporters');
const { createDrawingProcessing } = require('./drawing-processing');

function createRenderers(font) {
  return { ...exporters, ...createDrawingProcessing(font) };
}

module.exports = { createRenderers };
