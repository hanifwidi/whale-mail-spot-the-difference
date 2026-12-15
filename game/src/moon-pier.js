// 03 · Moon Pier: deep indigo night, a lighthouse post office, the whale low over a
// lantern-lit pier and an enormous crescent moon. `variant` 'B' carries this level's
// nine errors — including a vanished shadow and a ribbon crossing the wrong way.

import {
  INK, IVORY, POSTAL_YELLOW, CORAL, roundedRect, fillStroke, circle, ellipse, line,
  polygon, star, sparkle, cloud, cloudSea, floatingIsland, crescentMoon, courierBird,
  lantern, envelope, parcel, mailbag, whale, signBoard, bunting, rope,
} from './art-primitives.js';

const WHALE = { body: '#4a6fa5', shade: '#37567f', belly: '#fff3d4' };

function sky(ctx) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 560);
  gradient.addColorStop(0, '#16294d');
  gradient.addColorStop(0.55, '#23406b');
  gradient.addColorStop(1, '#2f5a7d');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 608, 560);
  // Deterministic starfield, identical in both printings.
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < 90; i += 1) {
    const x = rand() * 608;
    const y = rand() * 380;
    const r = 1.4 + rand() * 2.2;
    circle(ctx, x, y, r, `rgba(255,243,212,${0.45 + rand() * 0.55})`, 0);
  }
  for (const [x, y, r] of [[70, 60, 10], [330, 70, 9], [420, 180, 8], [240, 250, 7]]) {
    sparkle(ctx, x, y, r, 'rgba(255,233,168,0.95)');
  }
  crescentMoon(ctx, 500, 100, 70, '#ffe9a8');
  floatingIsland(ctx, 356, 196, 66, { rock: '#2b3f5e', grass: '#3f7d6b' }, false);
  cloud(ctx, 60, 420, 180, 'rgba(168,230,221,0.5)', 'rgba(47,90,125,0.6)');
  cloud(ctx, 400, 330, 150, 'rgba(168,230,221,0.4)', 'rgba(47,90,125,0.55)');
}

function lighthouse(ctx, variant) {
  // Tapered striped tower, lamp room, balcony; telescope points at the moon.
  polygon(ctx, [[88, 472], [100, 168], [156, 168], [168, 472]], IVORY, 5);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(88, 472);
  ctx.lineTo(100, 168);
  ctx.lineTo(156, 168);
  ctx.lineTo(168, 472);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#d64541';
  ctx.fillRect(80, 238, 96, 44);
  ctx.fillRect(80, 372, 96, 44);
  ctx.fillStyle = 'rgba(22,41,77,0.18)';
  ctx.fillRect(138, 160, 40, 320);
  ctx.restore();
  polygon(ctx, [[88, 472], [100, 168], [156, 168], [168, 472]], null, 5);
  // Round window: difference moon-window.
  circle(ctx, 128, 196, 21, variant === 'B' ? '#4db8e8' : '#ffb52e', 5);
  line(ctx, 107, 196, 149, 196, INK, 3.5);
  line(ctx, 128, 175, 128, 217, INK, 3.5);
  // Framed constellation plaque: difference moon-stars.
  roundedRect(ctx, 88, 292, 80, 80, 8);
  fillStroke(ctx, '#10243a', 5);
  const cells = [[110, 314], [146, 314], [110, 350], [146, 350]];
  cells.forEach(([cx, cy], i) => {
    roundedRect(ctx, cx - 15, cy - 15, 30, 30, 4);
    fillStroke(ctx, '#23406b', 2.5);
    if (variant === 'A' || i < 3) star(ctx, cx, cy, 13, POSTAL_YELLOW, 5);
  });
  // Lamp room and roof, light beams sweeping right.
  polygon(ctx, [[150, 122], [430, 66], [430, 150]], 'rgba(255,212,92,0.16)', 0);
  roundedRect(ctx, 96, 112, 64, 56, 7);
  fillStroke(ctx, '#ffd45c', 5);
  for (let x = 112; x < 160; x += 16) line(ctx, x, 112, x, 168, INK, 3.5);
  polygon(ctx, [[86, 116], [128, 72], [170, 116]], '#a63d40', 5);
  circle(ctx, 128, 66, 8, POSTAL_YELLOW, 3.5);
  roundedRect(ctx, 82, 164, 92, 12, 5);
  fillStroke(ctx, '#7a4a2b', 4);
  // Telescope on the balcony; its brass cuff is difference moon-telescope.
  ctx.save();
  ctx.translate(196, 146);
  ctx.rotate(-0.24);
  roundedRect(ctx, 0, -13, 118, 26, 12);
  fillStroke(ctx, '#2e6fb7', 4);
  const cuff = variant === 'B' ? 46 : 24;
  roundedRect(ctx, 96 - cuff, -16, cuff, 32, 8);
  fillStroke(ctx, '#c99327', 4);
  roundedRect(ctx, 112, -17, 16, 34, 6);
  fillStroke(ctx, '#7a4a2b', 4);
  roundedRect(ctx, -22, -8, 24, 16, 6);
  fillStroke(ctx, '#10243a', 3.5);
  ctx.restore();
  line(ctx, 214, 152, 200, 196, INK, 6);
  line(ctx, 214, 152, 232, 196, INK, 6);
}

function stall(ctx, variant) {
  // Night-market stall right of the whale; its awning is difference moon-awning.
  roundedRect(ctx, 392, 344, 122, 16, 7);
  fillStroke(ctx, '#8a5a33', 4);
  for (const px of [400, 494]) {
    roundedRect(ctx, px, 282, 13, 128, 5);
    fillStroke(ctx, '#7a4a2b', 4);
  }
  parcel(ctx, 452, 268, 148, 52, 0,
    { body: '#2e8f86', pattern: IVORY, string: '#d64541' },
    variant === 'B' ? 'diamonds' : 'dots');
  for (let x = 386; x <= 518; x += 22) {
    ctx.beginPath();
    ctx.arc(x, 296, 11, 0, Math.PI);
    fillStroke(ctx, '#2e8f86', 3.5);
  }
  parcel(ctx, 424, 322, 52, 38, 0.03, { body: '#f2c14e', pattern: '#d64541', string: '#7a4a2b' }, 'stripes');
  envelope(ctx, 478, 320, 56, 40, -0.05, { stamp: true });
  lantern(ctx, 406, 300, 14, 13, '#ffd45c', true);
  lantern(ctx, 500, 300, 14, 13, '#ff8a5c', true);
  // Ribbon parcel floating by the moon: difference moon-ribbons (layer order).
  ctx.save();
  ctx.translate(516, 150);
  ctx.rotate(0.06);
  roundedRect(ctx, -48, -38, 96, 76, 9);
  fillStroke(ctx, '#7c4d9e', 5);
  const ribbons = variant === 'B'
    ? [['#e3a008', 'v'], ['#d64541', 'h']]
    : [['#d64541', 'h'], ['#e3a008', 'v']];
  for (const [color, axis] of ribbons) {
    ctx.fillStyle = color;
    if (axis === 'v') ctx.fillRect(-13, -38, 26, 76);
    else ctx.fillRect(-48, -13, 96, 26);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    if (axis === 'v') ctx.strokeRect(-13, -38, 26, 76);
    else ctx.strokeRect(-48, -13, 96, 26);
  }
  circle(ctx, 0, 0, 10, IVORY, 3.5);
  ctx.restore();
  rope(ctx, 516, 188, 26);
  courierBird(ctx, 452, 232, 14, '#ff8a5c', false);
}

function pier(ctx, variant) {
  cloudSea(ctx, 516, 'rgba(168,230,221,0.85)', 'rgba(47,90,125,0.6)', 3);
  // Pier deck across the bottom.
  roundedRect(ctx, 18, 500, 572, 30, 8);
  fillStroke(ctx, '#6e4a2f', 5);
  for (let x = 54; x < 588; x += 42) line(ctx, x, 502, x, 528, 'rgba(16,36,58,0.55)', 3);
  for (const px of [64, 292, 528]) {
    roundedRect(ctx, px, 526, 18, 34, 4);
    fillStroke(ctx, '#54381f', 4);
  }
  // Pier sign: difference moon-pier-sign.
  roundedRect(ctx, 188, 500, 14, 34, 4);
  fillStroke(ctx, '#54381f', 3.5);
  signBoard(ctx, 196, 470, 84, 62, variant === 'B' ? 'X' : 'H', '#10243a', POSTAL_YELLOW);
  // Bell on its arch; its cast shadow is difference moon-bell-shadow.
  ctx.beginPath();
  ctx.moveTo(318, 502);
  ctx.quadraticCurveTo(318, 404, 356, 402);
  ctx.strokeStyle = '#54381f';
  ctx.lineWidth = 10;
  ctx.stroke();
  line(ctx, 356, 402, 356, 420, INK, 5);
  ctx.beginPath();
  ctx.moveTo(330, 456);
  ctx.bezierCurveTo(330, 428, 340, 418, 356, 418);
  ctx.bezierCurveTo(372, 418, 382, 428, 382, 456);
  ctx.closePath();
  fillStroke(ctx, '#e3a008', 5);
  roundedRect(ctx, 324, 452, 64, 12, 6);
  fillStroke(ctx, '#c99327', 4);
  circle(ctx, 356, 472, 8, '#7a4a2b', 3.5);
  if (variant === 'A') {
    ellipse(ctx, 356, 511, 55, 13, 'rgba(8,18,34,0.68)', 0);
  }
  // Satchel on the deck; its wax seal is difference moon-seal.
  roundedRect(ctx, 420, 420, 100, 82, 14);
  fillStroke(ctx, '#8a5a33', 5);
  ctx.beginPath();
  ctx.moveTo(420, 448);
  ctx.quadraticCurveTo(470, 486, 520, 448);
  ctx.lineTo(520, 420);
  ctx.lineTo(420, 420);
  ctx.closePath();
  fillStroke(ctx, '#a9713f', 5);
  line(ctx, 420, 470, 520, 470, 'rgba(25,55,76,0.4)', 3.5);
  roundedRect(ctx, 456, 462, 28, 20, 5);
  fillStroke(ctx, POSTAL_YELLOW, 3.5);
  if (variant === 'B') {
    circle(ctx, 470, 446, 17, '#d64541', 4);
    star(ctx, 470, 446, 9, '#ffb3ab', 5);
  }
  mailbag(ctx, 556, 462, 56, 68, '#2e6fb7');
  envelope(ctx, 262, 482, 62, 44, 0.04, { stamp: true });
  lantern(ctx, 96, 452, 12, 14, '#ffd45c', true);
}

export function paintMoonPier(ctx, variant) {
  sky(ctx);
  // The whale swims behind the lighthouse, so the tower stays fully readable.
  whale(ctx, 340, 360, 400, WHALE, false);
  // Harness strap; its crescent emblem is difference moon-emblem.
  ctx.save();
  ctx.beginPath();
  ctx.rect(300, 278, 60, 172);
  ctx.clip();
  roundedRect(ctx, 302, 272, 56, 184, 24);
  fillStroke(ctx, '#a63d40', 5);
  ctx.restore();
  circle(ctx, 330, 372, 27, IVORY, 4.5);
  ctx.save();
  ctx.beginPath();
  ctx.arc(330, 372, 23, 0, Math.PI * 2);
  ctx.clip();
  circle(ctx, 330, 372, 17, '#e3a008', 0);
  circle(ctx, 330 + (variant === 'B' ? -8 : 8), 366, 14, IVORY, 0);
  ctx.restore();
  star(ctx, 330 + (variant === 'B' ? 13 : -13), 360, 6, '#d64541', 5);
  lighthouse(ctx, variant);
  // A lantern string from the lighthouse to the stall.
  bunting(ctx, 176, 150, 392, 252, 40, ['#d64541', POSTAL_YELLOW, '#2e8f86', '#7c4d9e']);
  lantern(ctx, 250, 196, 14, 13, '#ffd45c', true);
  lantern(ctx, 322, 226, 12, 12, '#ff8a5c', true);
  stall(ctx, variant);
  pier(ctx, variant);
}
