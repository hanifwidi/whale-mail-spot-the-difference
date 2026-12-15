// Shared illustration primitives in the vintage travel-poster style: broad silhouettes,
// dark ink outlines, three-tone shading, scalloped clouds. Every scene painter composes
// these; nothing here knows about differences, so both panels share identical geometry
// except where a painter deliberately mutates one prop.

export const INK = '#19374c';
export const IVORY = '#fff3d4';
export const POSTAL_YELLOW = '#ffd45c';
export const MINT = '#55f5b3';
export const AMBER = '#ffb52e';
export const CORAL = '#ff625d';
export const NAVY = '#10243a';

export function roundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.arcTo(x + width, y, x + width, y + r, r);
  ctx.lineTo(x + width, y + height - r);
  ctx.arcTo(x + width, y + height, x + width - r, y + height, r);
  ctx.lineTo(x + r, y + height);
  ctx.arcTo(x, y + height, x, y + height - r, r);
  ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}

export function fillStroke(ctx, fill, strokeWidth = 4) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (strokeWidth > 0) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function circle(ctx, x, y, radius, fill, strokeWidth = 4) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  fillStroke(ctx, fill, strokeWidth);
}

export function ellipse(ctx, x, y, radiusX, radiusY, fill, strokeWidth = 0, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, rotation, 0, Math.PI * 2);
  fillStroke(ctx, fill, strokeWidth);
}

export function line(ctx, x1, y1, x2, y2, color = INK, width = 4) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function polygon(ctx, points, fill, strokeWidth = 4) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (const [x, y] of points.slice(1)) ctx.lineTo(x, y);
  ctx.closePath();
  fillStroke(ctx, fill, strokeWidth);
}

export function star(ctx, x, y, radius, fill, points = 5, rotation = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const angle = rotation + (i * Math.PI) / points;
    const px = x + Math.cos(angle) * r;
    const py = y + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  fillStroke(ctx, fill, 3);
}

export function sparkle(ctx, x, y, radius, fill = IVORY) {
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.quadraticCurveTo(x, y, x, y + radius);
  ctx.quadraticCurveTo(x, y, x - radius, y);
  ctx.quadraticCurveTo(x, y, x, y - radius);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** A scalloped storybook cloud: overlapping bumps over a flat base, one ink outline. */
export function cloud(ctx, x, y, width, fill, shade) {
  const bumps = 5;
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (let i = 0; i < bumps; i += 1) {
    const bx = x + (width / bumps) * i;
    const bw = width / bumps;
    const lift = [0.32, 0.52, 0.62, 0.48, 0.3][i] * width * 0.22;
    ctx.arc(bx + bw / 2, y, bw / 2, Math.PI, 0);
    void lift;
  }
  ctx.lineTo(x + width, y + width * 0.1);
  ctx.quadraticCurveTo(x + width / 2, y + width * 0.2, x, y + width * 0.1);
  ctx.closePath();
  fillStroke(ctx, fill, 4);
  if (shade) {
    ctx.beginPath();
    ctx.ellipse(x + width * 0.5, y + width * 0.09, width * 0.34, width * 0.055, 0, 0, Math.PI);
    ctx.fillStyle = shade;
    ctx.fill();
  }
}

/** A row of overlapping clouds forming the sea the whale swims over. */
export function cloudSea(ctx, baseY, fill, shade, seed = 0) {
  const widths = [190, 240, 210, 260, 200, 230];
  let x = -70 - (seed % 3) * 24;
  let i = 0;
  while (x < 660) {
    const w = widths[(i + seed) % widths.length];
    cloud(ctx, x, baseY + ((i * 37 + seed * 13) % 26), w, fill, shade);
    x += w * 0.72;
    i += 1;
  }
  ctx.fillStyle = fill;
  ctx.fillRect(0, baseY + 34, 608, 560 - baseY);
}

/** A little floating island: grassy cap, tapered rock, one tree or none. */
export function floatingIsland(ctx, x, y, width, palette, withTree = true) {
  polygon(ctx, [
    [x, y], [x + width, y], [x + width * 0.72, y + width * 0.34],
    [x + width * 0.5, y + width * 0.62], [x + width * 0.28, y + width * 0.34],
  ], palette.rock, 4);
  ellipse(ctx, x + width / 2, y, width / 2, width * 0.13, palette.grass, 4);
  if (withTree) {
    line(ctx, x + width * 0.5, y - 4, x + width * 0.5, y - width * 0.3, INK, 5);
    circle(ctx, x + width * 0.5, y - width * 0.42, width * 0.2, palette.grass, 4);
    circle(ctx, x + width * 0.36, y - width * 0.3, width * 0.13, palette.grass, 4);
    circle(ctx, x + width * 0.64, y - width * 0.3, width * 0.13, palette.grass, 4);
  }
}

export function sunDisc(ctx, x, y, radius, core = '#ffd45c', halo = '#ffb52e') {
  circle(ctx, x, y, radius * 1.18, halo, 0);
  circle(ctx, x, y, radius, core, 5);
  circle(ctx, x, y, radius * 0.78, 'rgba(255,243,212,0.55)', 0);
}

export function crescentMoon(ctx, x, y, radius, fill = '#ffe9a8') {
  // True crescent path: outer arc points outside the offset inner circle, then back
  // along the inner arc — so it sits cleanly on any sky, gradient included.
  const innerX = x + radius * 0.48;
  const innerY = y - radius * 0.22;
  const innerR = radius * 0.84;
  ctx.beginPath();
  let started = false;
  for (let i = 0; i <= 72; i += 1) {
    const angle = (i / 72) * Math.PI * 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (Math.hypot(px - innerX, py - innerY) < innerR) continue;
    if (!started) { ctx.moveTo(px, py); started = true; }
    else ctx.lineTo(px, py);
  }
  for (let i = 72; i >= 0; i -= 1) {
    const angle = (i / 72) * Math.PI * 2;
    const px = innerX + Math.cos(angle) * innerR;
    const py = innerY + Math.sin(angle) * innerR;
    if (Math.hypot(px - x, py - y) > radius) continue;
    ctx.lineTo(px, py);
  }
  ctx.closePath();
  fillStroke(ctx, fill, 5);
  circle(ctx, x - radius * 0.42, y + radius * 0.3, radius * 0.12, 'rgba(25,55,76,0.18)', 0);
  circle(ctx, x - radius * 0.58, y - radius * 0.28, radius * 0.09, 'rgba(25,55,76,0.18)', 0);
}

/** The courier bird: round body, wing, beak, tiny mail cap. `flip` faces it right. */
export function courierBird(ctx, x, y, size, body = '#ff8a5c', flip = false) {
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ellipse(ctx, 0, 0, size, size * 0.82, body, 4);
  ellipse(ctx, -size * 0.18, size * 0.3, size * 0.55, size * 0.42, IVORY, 0);
  polygon(ctx, [[size * 0.82, -size * 0.12], [size * 1.3, size * 0.08], [size * 0.8, size * 0.3]], POSTAL_YELLOW, 3);
  circle(ctx, size * 0.42, -size * 0.3, size * 0.13, INK, 0);
  ctx.beginPath();
  ctx.arc(-size * 0.1, -size * 0.05, size * 0.52, Math.PI * 0.15, Math.PI * 0.95);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -size * 0.78, size * 0.52, Math.PI, 0);
  fillStroke(ctx, '#2e6fb7', 3);
  roundedRect(ctx, -size * 0.62, -size * 0.86, size * 1.24, size * 0.2, size * 0.1);
  fillStroke(ctx, '#2e6fb7', 3);
  ctx.restore();
}

/** A hanging paper lantern on a string from (x, topY). */
export function lantern(ctx, x, topY, drop, radius, fill, glow = false) {
  line(ctx, x, topY, x, topY + drop, INK, 3);
  if (glow) circle(ctx, x, topY + drop + radius, radius * 1.7, 'rgba(255,181,46,0.22)', 0);
  ellipse(ctx, x, topY + drop + radius, radius, radius * 1.12, fill, 4);
  for (const t of [-0.55, 0, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, topY + drop + radius, Math.abs(radius * Math.cos(t * 1.2)) * 0.98, radius * 1.12, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(25,55,76,0.35)';
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  roundedRect(ctx, x - radius * 0.42, topY + drop - 5, radius * 0.84, 9, 3);
  fillStroke(ctx, INK, 0);
  line(ctx, x, topY + drop + radius * 2.12, x, topY + drop + radius * 2.12 + 12, CORAL, 4);
}

/** An oversized ivory envelope, optionally stamped and wax-sealed. */
export function envelope(ctx, x, y, width, height, rotation, options = {}) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  roundedRect(ctx, -width / 2, -height / 2, width, height, 8);
  fillStroke(ctx, IVORY, 5);
  polygon(ctx, [[-width / 2, -height / 2], [width / 2, -height / 2], [0, height * 0.14]], '#ffe3ae', 4);
  line(ctx, -width / 2, height / 2, -width * 0.08, height * 0.02, INK, 3);
  line(ctx, width / 2, height / 2, width * 0.08, height * 0.02, INK, 3);
  if (options.seal !== false) {
    circle(ctx, 0, height * 0.1, height * 0.2, '#d64541', 4);
    star(ctx, 0, height * 0.1, height * 0.11, '#ffb3ab', 5);
  }
  if (options.stamp) {
    ctx.save();
    ctx.translate(width / 2 - 24, -height / 2 + 24);
    ctx.rotate(0.1);
    roundedRect(ctx, -17, -20, 34, 40, 3);
    fillStroke(ctx, '#2e6fb7', 3);
    roundedRect(ctx, -12, -15, 24, 30, 2);
    fillStroke(ctx, IVORY, 0);
    star(ctx, 0, 0, 9, '#d64541', 5);
    ctx.restore();
  }
  if (options.address !== false) {
    line(ctx, -width * 0.36, height * 0.3, -width * 0.08, height * 0.3, 'rgba(25,55,76,0.55)', 4);
    line(ctx, -width * 0.36, height * 0.42, -width * 0.16, height * 0.42, 'rgba(25,55,76,0.55)', 4);
  }
  ctx.restore();
}

/** A tied parcel; pattern is 'stripes' | 'chevrons' | 'plain' | 'dots' | 'diamonds'. */
export function parcel(ctx, x, y, width, height, rotation, colors, pattern = 'plain') {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  roundedRect(ctx, -width / 2, -height / 2, width, height, 7);
  fillStroke(ctx, colors.body, 5);
  ctx.save();
  roundedRect(ctx, -width / 2, -height / 2, width, height, 7);
  ctx.clip();
  ctx.fillStyle = colors.pattern;
  if (pattern === 'stripes') {
    for (let px = -width / 2 + 8; px < width / 2; px += 24) ctx.fillRect(px, -height / 2, 11, height);
  } else if (pattern === 'chevrons') {
    ctx.strokeStyle = colors.pattern;
    ctx.lineWidth = 10;
    for (let py = -height / 2 + 12; py < height / 2 + 16; py += 26) {
      ctx.beginPath();
      ctx.moveTo(-width / 2, py);
      ctx.lineTo(0, py - 16);
      ctx.lineTo(width / 2, py);
      ctx.stroke();
    }
  } else if (pattern === 'dots' || pattern === 'diamonds') {
    for (let px = -width / 2 + 16; px < width / 2; px += 30) {
      for (let py = -height / 2 + 16; py < height / 2; py += 30) {
        if (pattern === 'dots') circle(ctx, px, py, 7, colors.pattern, 0);
        else polygon(ctx, [[px, py - 10], [px + 8, py], [px, py + 10], [px - 8, py]], colors.pattern, 0);
      }
    }
  }
  ctx.restore();
  line(ctx, 0, -height / 2, 0, height / 2, colors.string, 6);
  line(ctx, -width / 2, 0, width / 2, 0, colors.string, 6);
  circle(ctx, 0, 0, 8, colors.string, 3);
  ctx.restore();
}

/** A bulging mailbag with a drawstring neck and a stitched patch. */
export function mailbag(ctx, x, y, width, height, body, patch = IVORY) {
  ctx.beginPath();
  ctx.moveTo(x - width * 0.18, y - height / 2);
  ctx.bezierCurveTo(x - width * 0.62, y - height * 0.18, x - width * 0.55, y + height * 0.42, x - width * 0.3, y + height / 2);
  ctx.quadraticCurveTo(x, y + height * 0.62, x + width * 0.3, y + height / 2);
  ctx.bezierCurveTo(x + width * 0.55, y + height * 0.42, x + width * 0.62, y - height * 0.18, x + width * 0.18, y - height / 2);
  ctx.closePath();
  fillStroke(ctx, body, 5);
  ellipse(ctx, x, y - height / 2, width * 0.2, height * 0.09, body, 4);
  line(ctx, x - width * 0.2, y - height * 0.4, x + width * 0.2, y - height * 0.4, INK, 5);
  roundedRect(ctx, x - width * 0.24, y - height * 0.08, width * 0.48, height * 0.34, 6);
  fillStroke(ctx, patch, 3);
  envelope(ctx, x, y + height * 0.09, width * 0.34, height * 0.2, 0, { seal: false, address: false });
}

/**
 * The flying postal whale, facing left unless `flip`. Centre (x, y), nose-to-tail `length`.
 * Returns anchor points (head top, back, belly strap) so painters can strap props on.
 */
export function whale(ctx, x, y, length, palette, flip = false) {
  const h = length * 0.44;
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  const L = length / 2;
  // Tail fluke, swept up behind the body.
  ctx.beginPath();
  ctx.moveTo(L * 0.78, -h * 0.18);
  ctx.bezierCurveTo(L * 1.02, -h * 0.62, L * 1.16, -h * 0.72, L * 1.24, -h * 0.6);
  ctx.bezierCurveTo(L * 1.14, -h * 0.34, L * 1.08, -h * 0.3, L * 1.02, -h * 0.22);
  ctx.bezierCurveTo(L * 1.16, -h * 0.16, L * 1.2, -h * 0.02, L * 1.16, h * 0.08);
  ctx.bezierCurveTo(L * 0.98, h * 0.02, L * 0.86, h * 0.02, L * 0.78, h * 0.1);
  ctx.closePath();
  fillStroke(ctx, palette.body, 5);
  // Body: round head at left, back rising gently, belly deep and cream.
  ctx.beginPath();
  ctx.moveTo(-L * 0.98, h * 0.08);
  ctx.bezierCurveTo(-L * 1.02, -h * 0.42, -L * 0.62, -h * 0.72, -L * 0.18, -h * 0.74);
  ctx.bezierCurveTo(L * 0.34, -h * 0.76, L * 0.72, -h * 0.52, L * 0.86, -h * 0.2);
  ctx.bezierCurveTo(L * 0.92, h * 0.06, L * 0.8, h * 0.3, L * 0.52, h * 0.46);
  ctx.bezierCurveTo(L * 0.05, h * 0.72, -L * 0.55, h * 0.74, -L * 0.84, h * 0.48);
  ctx.bezierCurveTo(-L * 0.97, h * 0.36, -L * 1.0, h * 0.22, -L * 0.98, h * 0.08);
  ctx.closePath();
  fillStroke(ctx, palette.body, 5);
  // Back shading band and spots.
  ctx.save();
  ctx.clip();
  ellipse(ctx, -L * 0.1, -h * 0.86, L * 0.95, h * 0.42, palette.shade, 0);
  for (const [sx, sy, sr] of [[-0.42, -0.34, 0.034], [-0.08, -0.46, 0.028], [0.3, -0.4, 0.032], [0.58, -0.26, 0.026]]) {
    circle(ctx, sx * L, sy * h * 1.6, sr * length, 'rgba(255,243,212,0.17)', 0);
  }
  // Cream belly with throat grooves.
  ctx.beginPath();
  ctx.moveTo(-L * 0.96, h * 0.3);
  ctx.bezierCurveTo(-L * 0.5, h * 0.62, L * 0.2, h * 0.66, L * 0.62, h * 0.4);
  ctx.bezierCurveTo(L * 0.3, h * 0.86, -L * 0.5, h * 0.92, -L * 0.86, h * 0.52);
  ctx.closePath();
  ctx.fillStyle = palette.belly;
  ctx.fill();
  ctx.strokeStyle = 'rgba(25,55,76,0.4)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.beginPath();
    ctx.moveTo(-L * (0.78 - i * 0.24), h * (0.52 + i * 0.045));
    ctx.quadraticCurveTo(-L * (0.62 - i * 0.24), h * 0.78, -L * (0.4 - i * 0.24), h * 0.8);
    ctx.stroke();
  }
  ctx.restore();
  // Pectoral fin.
  ctx.beginPath();
  ctx.moveTo(-L * 0.34, h * 0.34);
  ctx.bezierCurveTo(-L * 0.1, h * 0.62, L * 0.02, h * 0.94, -L * 0.06, h * 1.02);
  ctx.bezierCurveTo(-L * 0.34, h * 0.86, -L * 0.5, h * 0.58, -L * 0.48, h * 0.4);
  ctx.closePath();
  fillStroke(ctx, palette.body, 5);
  // Face: friendly eye, brow, smile, cheek.
  circle(ctx, -L * 0.72, -h * 0.08, length * 0.032, INK, 0);
  circle(ctx, -L * 0.72 + 5, -h * 0.08 - 6, length * 0.012, '#ffffff', 0);
  ctx.beginPath();
  ctx.arc(-L * 0.72, -h * 0.2, length * 0.045, Math.PI * 1.15, Math.PI * 1.75);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-L * 0.8, h * 0.16, length * 0.085, Math.PI * 0.08, Math.PI * 0.62);
  ctx.stroke();
  ellipse(ctx, -L * 0.56, h * 0.14, length * 0.045, length * 0.028, 'rgba(255,138,92,0.75)', 0);
  ctx.restore();
  const sign = flip ? -1 : 1;
  return {
    headTop: { x: x - sign * length * 0.36, y: y - h * 0.72 },
    back: { x: x + sign * length * 0.04, y: y - h * 0.74 },
    tail: { x: x + sign * length * 0.58, y: y - h * 0.3 },
  };
}

/** A postal cap: domed crown, brim, winged-envelope badge. Centre (x, y). */
export function postalCap(ctx, x, y, size, crown, brim = '#d64541') {
  ctx.beginPath();
  ctx.arc(x, y, size, Math.PI, 0);
  ctx.closePath();
  fillStroke(ctx, crown, 5);
  ctx.beginPath();
  ctx.arc(x, y, size * 0.62, Math.PI, 0);
  ctx.strokeStyle = 'rgba(25,55,76,0.35)';
  ctx.lineWidth = 3;
  ctx.stroke();
  roundedRect(ctx, x - size * 1.28, y - 4, size * 2.56, size * 0.34, size * 0.17);
  fillStroke(ctx, brim, 5);
  circle(ctx, x, y - size * 0.42, size * 0.34, IVORY, 4);
  envelope(ctx, x, y - size * 0.42, size * 0.44, size * 0.3, 0, { seal: false, address: false });
  circle(ctx, x, y - size - 2, size * 0.16, POSTAL_YELLOW, 4);
}

/** A wooden sign board with bold lettering. */
export function signBoard(ctx, x, y, width, height, text, board = '#8a5a33', lettering = IVORY) {
  roundedRect(ctx, x - width / 2, y - height / 2, width, height, 9);
  fillStroke(ctx, board, 5);
  roundedRect(ctx, x - width / 2 + 7, y - height / 2 + 7, width - 14, height - 14, 6);
  ctx.strokeStyle = 'rgba(255,243,212,0.5)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = lettering;
  ctx.font = `900 ${Math.round(height * 0.52)}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 2);
}

/** Bunting: a sagging string of triangular pennants between two points. */
export function bunting(ctx, x1, y1, x2, y2, sag, colors, pennantAt = null) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  const count = 9;
  for (let i = 0; i < count; i += 1) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2;
    const special = pennantAt && pennantAt.index === i;
    ctx.save();
    ctx.translate(px, py);
    ctx.beginPath();
    ctx.moveTo(-17, 0);
    ctx.lineTo(17, 0);
    ctx.lineTo(0, 40);
    ctx.closePath();
    fillStroke(ctx, special ? '#d64541' : colors[i % colors.length], 3.5);
    if (special) {
      ctx.clip();
      if (pennantAt.pattern === 'stripes') {
        ctx.fillStyle = IVORY;
        for (let sx = -16; sx < 18; sx += 12) ctx.fillRect(sx, 0, 6, 42);
      } else {
        for (let cx = -18; cx < 18; cx += 12) {
          for (let cy = 0; cy < 42; cy += 12) {
            if (((cx + cy) / 12) % 2 === 0) {
              ctx.fillStyle = IVORY;
              ctx.fillRect(cx, cy, 12, 12);
            }
          }
        }
      }
    }
    ctx.restore();
  }
}

/** A rope with a hanging hook, from (x, topY) down `length`. */
export function rope(ctx, x, topY, length) {
  ctx.beginPath();
  ctx.moveTo(x, topY);
  ctx.lineTo(x, topY + length);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.setLineDash([9, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
}
