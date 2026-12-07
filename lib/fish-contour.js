function createContourBuilder(rng, geometry, patterns) {
  const { noise } = rng;
  const { lerp } = geometry;
  const { shade_shape, pattern_dot } = patterns;
  const PI = Math.PI;

  function bean(x) {
    return Math.pow(0.25 - Math.pow(x - 0.5, 2), 0.5) * (2.6 + 2.4 * Math.pow(x, 1.5)) * 0.542;
  }

  function buildBodyOutline(arg) {
    const n = 32;
    const curve0 = [];
    const curve1 = [];
    if (arg.body_curve_type == 0) {
      const s = arg.body_curve_amount;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = 225 + (t - 0.5) * arg.body_length;
        const y = 150 - (Math.sin(t * PI) * lerp(0.5, 1, noise(t * 2, 1)) * s + (1 - s)) * arg.body_height;
        curve0.push([x, y]);
      }
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = 225 + (t - 0.5) * arg.body_length;
        const y = 150 + (Math.sin(t * PI) * lerp(0.5, 1, noise(t * 2, 2)) * s + (1 - s)) * arg.body_height;
        curve1.push([x, y]);
      }
    } else if (arg.body_curve_type == 1) {
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = 225 + (t - 0.5) * arg.body_length;
        const y = 150 - lerp(1 - arg.body_curve_amount, 1, lerp(0, 1, noise(t * 1.2, 1)) * bean(1 - t)) * arg.body_height;
        curve0.push([x, y]);
      }
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        const x = 225 + (t - 0.5) * arg.body_length;
        const y = 150 + lerp(1 - arg.body_curve_amount, 1, lerp(0, 1, noise(t * 1.2, 2)) * bean(1 - t)) * arg.body_height;
        curve1.push([x, y]);
      }
    }

    const outline = curve0.concat(curve1.slice().reverse());
    const shading = shade_shape(outline, 8, -12, -12);

    let patternFunction;
    if (arg.pattern_type == 0) {
      patternFunction = null;
    } else if (arg.pattern_type == 1) {
      patternFunction = pattern_dot(arg.pattern_scale);
    } else if (arg.pattern_type == 2) {
      patternFunction = (x, y) => (noise(x * 0.1, y * 0.1) * Math.max(0.35, (y - 10) / 280)) < 0.2;
    } else if (arg.pattern_type == 3) {
      patternFunction = (x, y) => {
        const dx = noise(x * 0.01, y * 0.01) * 30;
        return (~~((x + dx) / (30 * arg.pattern_scale))) % 2 == 1;
      };
    } else if (arg.pattern_type == 4) {
      patternFunction = null;
    }

    return { curve0, curve1, outline, shading, patternFunction };
  }

  return { buildBodyOutline };
}

module.exports = { createContourBuilder };
