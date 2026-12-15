// 01 · Dawn Dock: golden sunrise, the whale facing left with a coral post office strapped
// to its back, a wooden loading dock below. `variant` is 'A' (the original printing) or
// 'B' (the reprint carrying this level's seven errors); everything else is identical.

import {
  INK, IVORY, POSTAL_YELLOW, CORAL, roundedRect, fillStroke, circle, ellipse, line,
  polygon, star, sparkle, cloud, cloudSea, floatingIsland, sunDisc, courierBird,
  lantern, envelope, parcel, mailbag, whale, postalCap, signBoard, bunting,
} from './art-primitives.js';

const WHALE = { body: '#2b5d8f', shade: '#1e4468', belly: '#fff3d4' };

function sky(ctx) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 560);
  gradient.addColorStop(0, '#ffb37a');
  gradient.addColorStop(0.45, '#ffd9a8');
  gradient.addColorStop(1, '#fff0d0');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 608, 560);
  sunDisc(ctx, 452, 150, 88);
  floatingIsland(ctx, 18, 128, 92, { rock: '#c98a5e', grass: '#7fb069' });
  floatingIsland(ctx, 516, 262, 74, { rock: '#c98a5e', grass: '#7fb069' }, false);
  cloud(ctx, 30, 66, 150, 'rgba(255,243,212,0.85)', 'rgba(255,179,122,0.6)');
  cloud(ctx, 330, 40, 130, 'rgba(255,243,212,0.8)', 'rgba(255,179,122,0.55)');
  for (const [x, y, r] of [[70, 210, 9], [560, 60, 8], [410, 300, 7], [180, 96, 7]]) {
    sparkle(ctx, x, y, r, 'rgba(255,255,255,0.9)');
  }
  // Distant birds, two strokes each.
  for (const [x, y] of [[150, 70], [196, 52], [540, 196]]) {
    ctx.beginPath();
    ctx.arc(x - 9, y, 9, Math.PI * 1.15, Math.PI * 1.85);
    ctx.arc(x + 9, y, 9, Math.PI * 1.15, Math.PI * 1.85);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

function postOffice(ctx, variant) {
  // Saddle platform the office stands on.
  roundedRect(ctx, 222, 206, 196, 16, 7);
  fillStroke(ctx, '#8a5a33', 4);
  for (let x = 238; x < 410; x += 28) line(ctx, x, 208, x, 220, 'rgba(25,55,76,0.45)', 3);
  // Walls, roof, chimney.
  roundedRect(ctx, 240, 128, 152, 82, 6);
  fillStroke(ctx, '#e86a5e', 5);
  polygon(ctx, [[226, 134], [316, 76], [406, 134]], '#a63d40', 5);
  polygon(ctx, [[226, 134], [316, 76], [406, 134], [392, 134], [316, 88], [240, 134]], '#c04b4b', 0);
  roundedRect(ctx, 252, 66, 26, 44, 4);
  fillStroke(ctx, '#8a5a33', 4);
  circle(ctx, 258, 52, 11, 'rgba(255,243,212,0.9)', 3);
  circle(ctx, 246, 38, 8, 'rgba(255,243,212,0.75)', 3);
  // Weather vane on the roof peak: the arrow is difference dawn-vane.
  line(ctx, 316, 76, 316, 40, INK, 4);
  const dir = variant === 'B' ? -1 : 1;
  line(ctx, 316 - 36 * dir, 48, 316 + 24 * dir, 48, INK, 5);
  polygon(ctx, [
    [316 + 44 * dir, 48], [316 + 22 * dir, 37], [316 + 22 * dir, 59],
  ], POSTAL_YELLOW, 3);
  polygon(ctx, [
    [316 - 36 * dir, 48], [316 - 50 * dir, 36], [316 - 50 * dir, 60],
  ], CORAL, 3);
  circle(ctx, 316, 48, 7, POSTAL_YELLOW, 3);
  // Door, lit windows, striped awning, POST sign.
  roundedRect(ctx, 258, 158, 40, 52, 16);
  fillStroke(ctx, '#7a4a2b', 4);
  circle(ctx, 290, 186, 4.5, POSTAL_YELLOW, 2);
  for (const wx of [318, 356]) {
    roundedRect(ctx, wx, 146, 30, 34, 5);
    fillStroke(ctx, '#ffd45c', 4);
    line(ctx, wx + 15, 146, wx + 15, 180, INK, 3);
    line(ctx, wx, 163, wx + 30, 163, INK, 3);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(250, 136, 132, 18);
  ctx.clip();
  for (let x = 250; x < 382; x += 22) {
    ctx.fillStyle = ((x - 250) / 22) % 2 === 0 ? IVORY : '#d64541';
    ctx.fillRect(x, 136, 22, 18);
  }
  ctx.restore();
  roundedRect(ctx, 250, 136, 132, 18, 6);
  fillStroke(ctx, null, 4);
  signBoard(ctx, 316, 122, 92, 30, 'POST', '#10243a', POSTAL_YELLOW);
  // Counter rail with its sliding bead: difference dawn-slider.
  roundedRect(ctx, 326, 196, 84, 20, 9);
  fillStroke(ctx, '#8a5a33', 4);
  line(ctx, 338, 206, 398, 206, IVORY, 5);
  const beadX = variant === 'B' ? 381 : 355;
  circle(ctx, beadX, 206, 13, '#2e6fb7', 4);
  star(ctx, beadX, 206, 6, IVORY, 5);
  circle(ctx, 338, 206, 5, POSTAL_YELLOW, 3);
  circle(ctx, 398, 206, 5, POSTAL_YELLOW, 3);
}

function dock(ctx, variant) {
  cloudSea(ctx, 500, '#ffe9c4', 'rgba(255,179,122,0.55)', 1);
  // Wooden loading dock across the bottom.
  roundedRect(ctx, 26, 512, 556, 30, 8);
  fillStroke(ctx, '#a9713f', 5);
  for (let x = 60; x < 580; x += 44) line(ctx, x, 514, x, 540, 'rgba(25,55,76,0.4)', 3);
  for (const px of [70, 300, 530]) {
    roundedRect(ctx, px, 538, 18, 22, 4);
    fillStroke(ctx, '#8a5a33', 4);
  }
  // The patterned parcel, bottom-left: difference dawn-parcel.
  parcel(ctx, 140, 478, 112, 78, -0.03,
    { body: '#f2c14e', pattern: '#d64541', string: '#7a4a2b' },
    variant === 'B' ? 'chevrons' : 'stripes');
  parcel(ctx, 232, 492, 66, 48, 0.05, { body: '#7fb069', pattern: '#5d8a4c', string: '#7a4a2b' }, 'plain');
  mailbag(ctx, 300, 478, 62, 74, '#7c4d9e');
  // The mail chest, bottom-right; its padlock is difference dawn-padlock.
  roundedRect(ctx, 438, 438, 122, 76, 10);
  fillStroke(ctx, '#7a4a2b', 5);
  ctx.beginPath();
  ctx.arc(499, 442, 61, Math.PI, 0);
  ctx.closePath();
  fillStroke(ctx, '#96683c', 5);
  for (const bx of [458, 499, 540]) {
    roundedRect(ctx, bx - 8, 404, 16, 110, 5);
    fillStroke(ctx, '#5d8a4c', 3);
  }
  line(ctx, 438, 470, 560, 470, INK, 4);
  if (variant === 'A') {
    ctx.beginPath();
    ctx.arc(498, 462, 13, Math.PI, 0);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.stroke();
    roundedRect(ctx, 482, 460, 33, 30, 6);
    fillStroke(ctx, POSTAL_YELLOW, 4);
    circle(ctx, 498, 472, 5, INK, 0);
    line(ctx, 498, 474, 498, 482, INK, 4);
  }
  lantern(ctx, 408, 452, 16, 15, '#ff8a5c');
}

export function paintDawnDock(ctx, variant) {
  sky(ctx);
  const anchors = whale(ctx, 296, 348, 470, WHALE, false);
  void anchors;
  // Harness strap over the belly; its brass rivets are difference dawn-rivets.
  ctx.save();
  ctx.beginPath();
  ctx.rect(284, 238, 68, 210);
  ctx.clip();
  roundedRect(ctx, 286, 232, 64, 222, 26);
  fillStroke(ctx, '#a63d40', 5);
  ctx.restore();
  const rivets = variant === 'B' ? [304, 332] : [290, 318, 346];
  for (const rx of rivets) {
    circle(ctx, rx, 388, 11, POSTAL_YELLOW, 4);
    circle(ctx, rx - 3, 385, 3.5, '#fff3d4', 0);
  }
  circle(ctx, 318, 318, 15, IVORY, 4);
  envelope(ctx, 318, 318, 20, 14, 0, { seal: false, address: false });
  postOffice(ctx, variant);
  // Postal cap on the whale's head: difference dawn-cap.
  postalCap(ctx, 150, 206, 46, variant === 'B' ? POSTAL_YELLOW : '#3a86c8');
  // Bunting from the roof to the tail, lanterns below it.
  bunting(ctx, 404, 120, 548, 252, 46, ['#d64541', POSTAL_YELLOW, '#2e6fb7', '#7fb069']);
  lantern(ctx, 470, 196, 14, 14, '#ffd45c');
  lantern(ctx, 524, 228, 12, 12, '#ff8a5c');
  // The oversized letter, top-right; its stamp is difference dawn-stamp.
  envelope(ctx, 486, 104, 132, 94, -0.1, { stamp: variant === 'B' });
  courierBird(ctx, 388, 66, 17, '#ff8a5c', true);
  dock(ctx, variant);
  cloud(ctx, -30, 452, 170, 'rgba(255,240,208,0.9)', 'rgba(255,179,122,0.5)');
  cloud(ctx, 470, 512, 190, 'rgba(255,240,208,0.85)', 'rgba(255,179,122,0.5)');
}
