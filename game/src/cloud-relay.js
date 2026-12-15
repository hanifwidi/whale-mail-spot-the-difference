// 02 · Cloud Relay: bright turquoise noon, the whale facing right under a striped mail
// balloon, a sorting deck on its back and a numbered gate platform to the right.
// `variant` 'B' carries this level's eight errors; everything else is identical.

import {
  INK, IVORY, POSTAL_YELLOW, CORAL, roundedRect, fillStroke, circle, ellipse, line,
  polygon, star, sparkle, cloud, cloudSea, floatingIsland, courierBird, lantern,
  envelope, parcel, mailbag, whale, signBoard, bunting, rope,
} from './art-primitives.js';

const WHALE = { body: '#2f7f9f', shade: '#22627e', belly: '#fff3d4' };

function sky(ctx) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 560);
  gradient.addColorStop(0, '#63c7c9');
  gradient.addColorStop(0.55, '#a8e6dd');
  gradient.addColorStop(1, '#e6f7e8');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 608, 560);
  floatingIsland(ctx, 500, 452, 86, { rock: '#8a7a5e', grass: '#5da85f' });
  floatingIsland(ctx, 24, 268, 70, { rock: '#8a7a5e', grass: '#5da85f' }, false);
  cloud(ctx, 250, 150, 140, 'rgba(255,255,255,0.75)', 'rgba(99,199,201,0.5)');
  cloud(ctx, 420, 196, 120, 'rgba(255,255,255,0.7)', 'rgba(99,199,201,0.45)');
  for (const [x, y, r] of [[330, 120, 8], [90, 180, 7], [560, 220, 8]]) {
    sparkle(ctx, x, y, r, 'rgba(255,255,255,0.95)');
  }
}

function balloon(ctx, variant) {
  // Striped envelope, ropes, basket; the basket medallion is difference cloud-medallion.
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(150, 84, 66, 74, 0, 0, Math.PI * 2);
  ctx.clip();
  const stripes = ['#d64541', IVORY, '#2e6fb7', IVORY, '#d64541', IVORY, '#2e6fb7'];
  stripes.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(84 + i * 19, 4, 19, 164);
  });
  ellipse(ctx, 122, 52, 26, 40, 'rgba(255,255,255,0.35)', 0, -0.3);
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(150, 84, 66, 74, 0, 0, Math.PI * 2);
  fillStroke(ctx, null, 5);
  polygon(ctx, [[128, 150], [172, 150], [164, 170], [136, 170]], '#7a4a2b', 4);
  line(ctx, 104, 138, 122, 176, INK, 3.5);
  line(ctx, 196, 138, 178, 176, INK, 3.5);
  roundedRect(ctx, 112, 170, 76, 46, 8);
  fillStroke(ctx, '#a9713f', 5);
  for (let x = 126; x < 186; x += 15) line(ctx, x, 172, x, 214, 'rgba(25,55,76,0.4)', 3);
  line(ctx, 112, 186, 188, 186, 'rgba(25,55,76,0.4)', 3);
  const medallion = variant === 'B' ? 25 : 15;
  circle(ctx, 150, 193, medallion, POSTAL_YELLOW, 4);
  envelope(ctx, 150, 193, medallion * 1.1, medallion * 0.78, 0, { seal: false, address: false });
  parcel(ctx, 128, 162, 40, 30, -0.08, { body: '#f2c14e', pattern: '#d64541', string: '#7a4a2b' }, 'plain');
  courierBird(ctx, 172, 160, 13, '#2e6fb7', false);
}

function sortingDeck(ctx, variant) {
  // Deck planks on the whale's back with pigeonhole shelves of letters.
  ctx.save();
  ctx.translate(0, -26);
  roundedRect(ctx, 182, 238, 196, 15, 7);
  fillStroke(ctx, '#8a5a33', 4);
  roundedRect(ctx, 238, 168, 118, 72, 7);
  fillStroke(ctx, '#e86a5e', 5);
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      const x = 248 + col * 36;
      const y = 178 + row * 32;
      roundedRect(ctx, x, y, 30, 26, 4);
      fillStroke(ctx, '#7a3b34', 3);
      envelope(ctx, x + 15, y + 13, 22, 15, (col - row) * 0.06, { seal: false, address: false });
    }
  }
  polygon(ctx, [[228, 172], [297, 132], [366, 172]], '#a63d40', 5);
  signBoard(ctx, 297, 150, 104, 28, 'RELAY', '#10243a', POSTAL_YELLOW);
  parcel(ctx, 212, 216, 52, 40, 0.04, { body: '#7fb069', pattern: '#5d8a4c', string: '#7a4a2b' }, 'plain');
  parcel(ctx, 222, 182, 40, 30, -0.06, { body: '#f2c14e', pattern: '#d64541', string: '#7a4a2b' }, 'stripes');
  ctx.restore();
  // Brass key on a rope from the deck edge: difference cloud-key (extra in B).
  rope(ctx, 212, 227, 56);
  if (variant === 'B') {
    circle(ctx, 212, 296, 13, null, 6);
    ctx.strokeStyle = '#c99327';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(212, 296, 13, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, 212, 308, 212, 332, '#c99327', 8);
    line(ctx, 212, 322, 226, 322, '#c99327', 7);
    line(ctx, 212, 332, 222, 332, '#c99327', 7);
  } else {
    circle(ctx, 212, 292, 7, '#8a5a33', 3);
  }
}

function kite(ctx, variant) {
  // Diamond kite top-right; one tail bow is difference cloud-kite-bow.
  polygon(ctx, [[500, 52], [540, 96], [500, 140], [460, 96]], '#d64541', 5);
  polygon(ctx, [[500, 52], [540, 96], [500, 96]], '#f2c14e', 3);
  polygon(ctx, [[500, 140], [460, 96], [500, 96]], '#2e6fb7', 3);
  line(ctx, 500, 52, 500, 140, INK, 3);
  line(ctx, 460, 96, 540, 96, INK, 3);
  circle(ctx, 500, 96, 8, IVORY, 3);
  ctx.beginPath();
  ctx.moveTo(500, 140);
  ctx.bezierCurveTo(486, 168, 516, 186, 500, 214);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.5;
  ctx.stroke();
  const bows = variant === 'B' ? [[506, 196]] : [[488, 152], [506, 196]];
  for (const [bx, by] of bows) {
    polygon(ctx, [[bx, by], [bx - 17, by - 10], [bx - 17, by + 10]], POSTAL_YELLOW, 3);
    polygon(ctx, [[bx, by], [bx + 17, by - 10], [bx + 17, by + 10]], '#7fb069', 3);
    circle(ctx, bx, by, 5, CORAL, 2.5);
  }
  ctx.beginPath();
  ctx.moveTo(462, 108);
  ctx.quadraticCurveTo(420, 180, 392, 238);
  ctx.strokeStyle = 'rgba(25,55,76,0.55)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function gatePlatform(ctx, variant) {
  // Numbered gate on its own floating deck; the number is difference cloud-gate.
  roundedRect(ctx, 446, 368, 142, 18, 8);
  fillStroke(ctx, '#8a5a33', 5);
  for (let x = 468; x < 586; x += 30) line(ctx, x, 370, x, 384, 'rgba(25,55,76,0.4)', 3);
  polygon(ctx, [[470, 386], [564, 386], [517, 438]], '#8a7a5e', 4);
  roundedRect(ctx, 472, 262, 14, 108, 5);
  fillStroke(ctx, '#7a4a2b', 4);
  roundedRect(ctx, 548, 262, 14, 108, 5);
  fillStroke(ctx, '#7a4a2b', 4);
  signBoard(ctx, 517, 248, 118, 34, 'GATE', '#10243a', IVORY);
  circle(ctx, 512, 300, 34, IVORY, 5);
  ctx.fillStyle = '#d64541';
  ctx.font = '900 52px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(variant === 'B' ? '5' : '2', 512, 302);
  lantern(ctx, 462, 300, 12, 13, '#ffd45c');
  lantern(ctx, 572, 300, 12, 13, '#ff8a5c');
  parcel(ctx, 486, 344, 48, 38, 0.03, { body: '#f2c14e', pattern: '#d64541', string: '#7a4a2b' }, 'dots');
  mailbag(ctx, 548, 340, 46, 56, '#2e6fb7');
}

function cargo(ctx, variant) {
  // Crane wheel at the deck's end; its cutout shape is difference cloud-wheel.
  line(ctx, 392, 227, 392, 356, INK, 7);
  line(ctx, 360, 227, 392, 300, INK, 5);
  circle(ctx, 392, 392, 37, '#a9713f', 5);
  circle(ctx, 392, 392, 37, null, 5);
  if (variant === 'B') {
    polygon(ctx, [[392, 368], [414, 406], [370, 406]], '#4a2f1a', 4);
  } else {
    circle(ctx, 392, 392, 19, '#4a2f1a', 4);
  }
  circle(ctx, 392, 392, 7, POSTAL_YELLOW, 3);
  rope(ctx, 427, 392, 44);
  parcel(ctx, 427, 462, 56, 44, 0.02, { body: '#e86a5e', pattern: '#a63d40', string: '#7a4a2b' }, 'plain');
  // Crate slung under the belly; its top loops are difference cloud-loops.
  rope(ctx, 262, 452, 8);
  rope(ctx, 338, 452, 8);
  roundedRect(ctx, 244, 462, 112, 62, 8);
  fillStroke(ctx, '#a9713f', 5);
  for (let x = 268; x < 352; x += 28) line(ctx, x, 464, x, 522, 'rgba(25,55,76,0.4)', 3);
  line(ctx, 244, 493, 356, 493, 'rgba(25,55,76,0.4)', 3);
  envelope(ctx, 300, 493, 44, 30, 0, { seal: true, address: false });
  const loops = variant === 'B' ? [268, 300, 332] : [278, 322];
  for (const lx of loops) {
    ctx.beginPath();
    ctx.arc(lx, 462, 13, Math.PI, 0);
    ctx.strokeStyle = '#c99327';
    ctx.lineWidth = 7;
    ctx.stroke();
    circle(ctx, lx, 462, 5, '#c99327', 2.5);
  }
}

export function paintCloudRelay(ctx, variant) {
  sky(ctx);
  balloon(ctx, variant);
  // Pennant string from the balloon to the kite; one pennant is difference cloud-pennant.
  bunting(ctx, 214, 66, 458, 84, 34, ['#d64541', '#2e6fb7', '#7fb069', POSTAL_YELLOW],
    { index: 5, pattern: variant === 'B' ? 'checks' : 'stripes' });
  kite(ctx, variant);
  whale(ctx, 272, 356, 408, WHALE, true);
  // Harness strap and medallion plate on the flank (decoy for the basket medallion).
  ctx.save();
  ctx.beginPath();
  ctx.rect(150, 274, 54, 170);
  ctx.clip();
  roundedRect(ctx, 152, 268, 50, 182, 22);
  fillStroke(ctx, '#a63d40', 5);
  ctx.restore();
  circle(ctx, 177, 356, 16, POSTAL_YELLOW, 4);
  star(ctx, 177, 356, 9, '#d64541', 5);
  sortingDeck(ctx, variant);
  gatePlatform(ctx, variant);
  cargo(ctx, variant);
  // The plum mailbag on its cloud, bottom-left: difference cloud-mailbag.
  cloud(ctx, 34, 452, 176, 'rgba(255,255,255,0.92)', 'rgba(99,199,201,0.5)');
  mailbag(ctx, 118, 402, 80, 96, variant === 'B' ? '#e3a008' : '#7c4d9e');
  cloudSea(ctx, 516, '#eafaf0', 'rgba(99,199,201,0.45)', 2);
  cloud(ctx, 400, 500, 200, 'rgba(255,255,255,0.9)', 'rgba(99,199,201,0.45)');
}
