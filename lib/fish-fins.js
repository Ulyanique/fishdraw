const { createPrimaryFinLayout } = require('./fish-primary-fins');
const { createFishTail } = require('./fish-tail');
const { createPairedFinLayout } = require('./fish-paired-fins');

function createFinLayout(rng, fins) {
  const { buildPrimaryFinLayout } = createPrimaryFinLayout(rng, fins);
  const { buildTailLayout } = createFishTail(rng, fins);
  const { buildPairedFinLayout } = createPairedFinLayout(rng, fins);

  function buildFinLayout(arg, contour, body) {
    const { curve0, curve1 } = contour;
    let outline = contour.outline;
    let bd = body;

    const primaryFins = buildPrimaryFinLayout(arg, contour, body);
    bd = primaryFins.body;
    const c1 = primaryFins.wingClip;


    const pairedFins = buildPairedFinLayout(arg, curve1, c1);

    const tailLayout = buildTailLayout(arg, curve0, curve1, outline, bd, c1);
    outline = tailLayout.outline;
    bd = tailLayout.body;

    return {
      body: bd,
      outline,
      dorsalClip: primaryFins.dorsalClip,
      wingClip: c1,
      dorsal: primaryFins.dorsal,
      wing: primaryFins.wing,
      pelvic: pairedFins.pelvic,
      anal: pairedFins.anal,
      tail: tailLayout.tail,
      finlets: tailLayout.finlets,
    };
  }

  return { buildFinLayout };
}

module.exports = { createFinLayout };
