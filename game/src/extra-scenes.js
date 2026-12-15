// Scenes 04-06, added in the iteration after blind round 3: three more deliveries
// (Storm Sorting, Harbor Festival, Aurora Express) carrying 25 further authored
// errors, taking the run to 6 scenes and 49 differences. Same contract as the first
// three painters: variant 'A' is the original printing, 'B' carries the errors,
// everything else is identical seeded scenery.

import {
  INK, IVORY, POSTAL_YELLOW, MINT, AMBER, CORAL,
  roundedRect, fillStroke, circle, ellipse, line, polygon, star, sparkle,
  cloud, cloudSea, floatingIsland, crescentMoon, courierBird, lantern,
  envelope, parcel, mailbag, whale, signBoard, bunting,
} from './art-primitives.js';

function skyGradient(ctx, stops) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 560);
  for (const [at, color] of stops) gradient.addColorStop(at, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 608, 560);
}

function office(ctx, x, y, wall, roof) {
  roundedRect(ctx, x, y, 150, 84, 6);
  fillStroke(ctx, wall, 5);
  polygon(ctx, [[x - 14, y + 6], [x + 75, y - 52], [x + 164, y + 6]], roof, 5);
  roundedRect(ctx, x + 16, y + 26, 38, 58, 15);
  fillStroke(ctx, '#7a4a2b', 4);
  circle(ctx, x + 46, y + 56, 4.5, POSTAL_YELLOW, 2);
  for (const wx of [x + 72, x + 108]) {
    roundedRect(ctx, wx, y + 18, 28, 32, 5);
    fillStroke(ctx, '#ffd45c', 4);
    line(ctx, wx + 14, y + 18, wx + 14, y + 50, INK, 3);
    line(ctx, wx, y + 34, wx + 28, y + 34, INK, 3);
  }
}

function dock(ctx, y, plank, post) {
  ctx.fillStyle = plank;
  ctx.fillRect(0, y, 608, 560 - y);
  for (let x = 0; x < 608; x += 76) line(ctx, x, y, x, 560, 'rgba(25,55,76,0.35)', 3);
  line(ctx, 0, y + 34, 608, y + 34, 'rgba(25,55,76,0.35)', 3);
  for (const x of [40, 300, 548]) {
    roundedRect(ctx, x, y - 46, 20, 52, 6);
    fillStroke(ctx, post, 4);
  }
}

// 04 · Storm Sorting — teal squall, rain slanting, the crew sorting under canvas.
export function paintStormSorting(ctx, variant) {
  const B = variant === 'B';
  skyGradient(ctx, [[0, '#1d5f6e'], [0.5, '#3f8f96'], [1, '#a8d8d0']]);
  cloud(ctx, 20, 30, 220, 'rgba(16,36,58,0.75)', 'rgba(16,36,58,0.5)');
  cloud(ctx, 340, 16, 230, 'rgba(16,36,58,0.7)', 'rgba(16,36,58,0.45)');
  // Lightning bolt: present in A, gone in B (storm-bolt).
  if (!B) {
    polygon(ctx, [[512, 44], [478, 118], [502, 118], [470, 176], [532, 96], [506, 96], [534, 44]],
      POSTAL_YELLOW, 3);
  }
  // Slanting rain, identical in both printings.
  ctx.strokeStyle = 'rgba(255,243,212,0.5)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 42; i += 1) {
    const x = (i * 67) % 608;
    const y = (i * 113) % 430;
    line(ctx, x, y, x - 10, y + 26, 'rgba(255,243,212,0.45)', 3);
  }
  whale(ctx, 304, 300, 430, { body: '#2b5d8f', shade: '#1e4468', belly: '#fff3d4' });
  office(ctx, 232, 128, '#2e8f86', '#175263');
  // Storm flag on the roof peak: direction flips (storm-flag).
  line(ctx, 307, 76, 307, 34, INK, 4);
  const dir = B ? -1 : 1;
  polygon(ctx, [[307, 36], [307 + 52 * dir, 48], [307, 62]], CORAL, 3);
  circle(ctx, 307, 34, 6, POSTAL_YELLOW, 3);
  // Umbrella over the sorting table: coral in A, yellow in B (storm-umbrella).
  polygon(ctx, [[52, 196], [120, 128], [188, 196], [154, 182], [120, 196], [86, 182]],
    B ? POSTAL_YELLOW : CORAL, 4);
  line(ctx, 120, 132, 120, 238, INK, 5);
  roundedRect(ctx, 62, 238, 116, 14, 6);
  fillStroke(ctx, '#8a5a33', 4);
  envelope(ctx, 92, 224, 52, 36, -0.1, { stamp: true });
  envelope(ctx, 146, 226, 48, 34, 0.12, {});
  courierBird(ctx, 512, 232, 34, '#ffb52e', true);
  dock(ctx, 452, '#6b7f6e', '#4c5f52');
  // Crates on the dock: three in A, two in B (storm-crates).
  parcel(ctx, 96, 478, 74, 56, 0, { body: '#c98a5e', pattern: '#a63d40', string: '#7a4a2b' }, 'plain');
  parcel(ctx, 168, 478, 74, 56, 0, { body: '#7fb069', pattern: '#175263', string: '#7a4a2b' }, 'plain');
  if (!B) parcel(ctx, 132, 424, 74, 52, 0, { body: '#ffd45c', pattern: '#a63d40', string: '#7a4a2b' }, 'plain');
  // Cargo rope loops: two in A, three in B (storm-loops).
  const loops = B ? 3 : 2;
  for (let i = 0; i < loops; i += 1) {
    ctx.beginPath();
    ctx.ellipse(272 + i * 34, 462, 15, 22, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#8a5a33';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  // Hanging lantern: warm in A, mint in B (storm-lantern).
  lantern(ctx, 470, 252, 34, 24, B ? MINT : AMBER, true);
  // Sorting sign: S in A, 5 in B (storm-sign).
  signBoard(ctx, 452, 356, 116, 52, B ? 'BAY 5' : 'BAY S');
  // Parcel pattern: stripes in A, chevrons in B (storm-parcel).
  parcel(ctx, 420, 486, 88, 60, 0, { body: '#e86a5e', pattern: IVORY, string: '#7a4a2b' }, B ? 'chevrons' : 'stripes');
  mailbag(ctx, 520, 486, 64, 72, '#5b4a8a');
  cloudSea(ctx, 540, 'rgba(168,216,208,0.85)', 'rgba(63,143,150,0.6)', 3);
}

// 05 · Harbor Festival — pink dusk, balloons and bunting over the pier fair.
export function paintHarborFestival(ctx, variant) {
  const B = variant === 'B';
  skyGradient(ctx, [[0, '#7a4a8a'], [0.5, '#e88ca0'], [1, '#ffd9a8']]);
  floatingIsland(ctx, 8, 250, 84, { rock: '#8a5a7a', grass: '#e8a0b4' });
  floatingIsland(ctx, 522, 120, 76, { rock: '#8a5a7a', grass: '#e8a0b4' }, false);
  for (const [x, y, r] of [[70, 60, 8], [300, 40, 7], [560, 300, 8], [200, 120, 6]]) {
    sparkle(ctx, x, y, r, 'rgba(255,255,255,0.9)');
  }
  whale(ctx, 304, 306, 430, { body: '#4a3a7a', shade: '#352a5c', belly: '#ffe9d4' }, true);
  office(ctx, 226, 132, '#e86a8a', '#7a2e4a');
  // Festival bunting across the top; middle pennant pattern changes (fest-bunting).
  bunting(ctx, 24, 54, 584, 54, 52, [CORAL, POSTAL_YELLOW, MINT, '#7fd4e8']);
  polygon(ctx, [[282, 84], [326, 84], [304, 126]], B ? MINT : POSTAL_YELLOW, 3);
  if (B) {
    line(ctx, 292, 92, 316, 92, INK, 4);
    line(ctx, 296, 104, 312, 104, INK, 4);
  } else {
    star(ctx, 304, 100, 11, CORAL, 5);
  }
  // Balloons: red in A, teal in B (fest-balloon).
  ellipse(ctx, 110, 118, 34, 44, B ? '#2e8f86' : '#d64541', 4);
  ellipse(ctx, 162, 142, 26, 34, POSTAL_YELLOW, 4);
  line(ctx, 110, 162, 128, 226, INK, 3);
  line(ctx, 162, 176, 140, 226, INK, 3);
  // Courier bird with a party hat: hat gone in B (fest-hat).
  courierBird(ctx, 250, 252, 36, '#ff8a5c');
  if (!B) polygon(ctx, [[236, 224], [252, 188], [268, 224]], POSTAL_YELLOW, 3);
  // Framed stars on the office wall: four in A, three in B (fest-stars).
  const stars = B ? 3 : 4;
  for (let i = 0; i < stars; i += 1) star(ctx, 448 + i * 34, 140, 14, POSTAL_YELLOW, 5);
  roundedRect(ctx, 436, 118, 140, 44, 8);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Golden ticket on the table: appears in B (fest-ticket).
  roundedRect(ctx, 368, 300, 128, 14, 6);
  fillStroke(ctx, '#8a5a33', 4);
  envelope(ctx, 400, 284, 54, 38, -0.08, { stamp: true });
  if (B) {
    roundedRect(ctx, 408, 306, 52, 28, 5);
    fillStroke(ctx, POSTAL_YELLOW, 3);
    star(ctx, 434, 320, 9, CORAL, 5);
  }
  dock(ctx, 452, '#8a6a8a', '#5c4460');
  // Festival drum: grows in B (fest-drum).
  const drumR = B ? 46 : 32;
  ellipse(ctx, 150, 452, drumR, drumR * 0.42, CORAL, 4);
  ctx.fillStyle = '#a63d40';
  ctx.fillRect(150 - drumR, 452, drumR * 2, 52);
  ellipse(ctx, 150, 504, drumR, drumR * 0.42, '#a63d40', 4);
  line(ctx, 118, 408, 142, 444, INK, 5);
  line(ctx, 184, 408, 160, 444, INK, 5);
  // Fair sign: F in A, E in B (fest-sign).
  signBoard(ctx, 62, 306, 116, 52, B ? 'PIER E' : 'PIER F');
  parcel(ctx, 300, 486, 84, 58, 0, { body: '#7fd4e8', pattern: '#7a2e4a', string: '#7a4a2b' }, 'stripes');
  mailbag(ctx, 402, 486, 64, 72, '#2e8f86');
  // Ferris wheel silhouette: round cutout in A, triangular in B (fest-wheel).
  circle(ctx, 508, 448, 52, 'rgba(255,243,212,0.25)', 5);
  for (let i = 0; i < 6; i += 1) {
    const a = (i / 6) * Math.PI * 2;
    line(ctx, 508, 448, 508 + Math.cos(a) * 52, 448 + Math.sin(a) * 52, IVORY, 3);
    circle(ctx, 508 + Math.cos(a) * 52, 448 + Math.sin(a) * 52, 9, POSTAL_YELLOW, 3);
  }
  if (B) polygon(ctx, [[508, 424], [530, 464], [486, 464]], '#7a4a8a', 3);
  else circle(ctx, 508, 448, 17, '#7a4a8a', 3);
  cloudSea(ctx, 540, 'rgba(255,217,168,0.9)', 'rgba(232,140,160,0.55)', 5);
}

// 06 · Aurora Express — green ribbons over snow, the night train of the sky route.
export function paintAuroraExpress(ctx, variant) {
  const B = variant === 'B';
  skyGradient(ctx, [[0, '#0a1a33'], [0.55, '#173a5c'], [1, '#2e6e7a']]);
  // Aurora ribbons: green in A, violet in B (aurora-band).
  for (let band = 0; band < 3; band += 1) {
    ctx.beginPath();
    for (let x = 0; x <= 608; x += 16) {
      const y = 62 + band * 30 + Math.sin(x / 90 + band) * 22;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = B
      ? `rgba(178,132,255,${0.55 - band * 0.13})`
      : `rgba(85,245,179,${0.55 - band * 0.13})`;
    ctx.lineWidth = 20 - band * 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
  for (let i = 0; i < 36; i += 1) {
    const x = (i * 89) % 608;
    const y = (i * 57) % 300;
    sparkle(ctx, x, y, 5, 'rgba(255,255,255,0.85)');
  }
  // Big star top-left: gone in B (aurora-star).
  if (!B) star(ctx, 90, 150, 20, POSTAL_YELLOW, 5);
  // Crescent moon: grows in B (aurora-moon).
  crescentMoon(ctx, 512, 108, B ? 52 : 36);
  whale(ctx, 304, 312, 440, { body: '#1e4468', shade: '#14304e', belly: '#e8f4ff' });
  office(ctx, 230, 140, '#2e6e7a', '#0f2c3a');
  // Office window glow: amber in A, blue in B (aurora-window).
  roundedRect(ctx, 302, 158, 28, 32, 5);
  fillStroke(ctx, B ? '#7fd4e8' : '#ffd45c', 4);
  // Courier bird scarf: tails flip side in B (aurora-scarf).
  courierBird(ctx, 168, 268, 38, '#e8f4ff');
  const tailX = B ? 196 : 140;
  polygon(ctx, [[tailX, 282], [tailX + (B ? 34 : -34), 306], [tailX + (B ? 6 : -6), 312]], CORAL, 3);
  ellipse(ctx, 168, 278, 30, 11, CORAL, 3);
  // Route sign: A in A, 4 in B (aurora-sign).
  signBoard(ctx, 196, 356, 116, 52, B ? 'LINE 4' : 'LINE A');
  // Brass bell on the platform: appears in B (aurora-bell).
  roundedRect(ctx, 368, 306, 128, 14, 6);
  fillStroke(ctx, '#8a5a33', 4);
  envelope(ctx, 398, 290, 54, 38, 0.08, { stamp: true });
  if (B) {
    polygon(ctx, [[420, 268], [444, 268], [452, 300], [412, 300]], AMBER, 3);
    circle(ctx, 432, 306, 7, AMBER, 3);
    circle(ctx, 432, 262, 6, AMBER, 3);
  }
  lantern(ctx, 540, 250, 36, 23, AMBER, true);
  dock(ctx, 452, '#dfeaf2', '#9db8c8');
  // Gift parcels: three in A, two in B (aurora-gifts).
  parcel(ctx, 92, 482, 70, 54, 0, { body: '#d64541', pattern: POSTAL_YELLOW, string: '#7a4a2b' }, 'plain');
  parcel(ctx, 166, 482, 70, 54, 0, { body: '#2e8f86', pattern: IVORY, string: '#7a4a2b' }, 'plain');
  if (!B) parcel(ctx, 129, 428, 70, 50, 0, { body: '#7a4a8a', pattern: POSTAL_YELLOW, string: '#7a4a2b' }, 'plain');
  mailbag(ctx, 300, 488, 64, 72, '#175263');
  // Delivery sled: runner slides forward in B (aurora-sled).
  const sledX = B ? 492 : 448;
  roundedRect(ctx, 420, 452, 128, 16, 7);
  fillStroke(ctx, '#a63d40', 4);
  parcel(ctx, 452, 416, 64, 40, 0, { body: '#ffd45c', pattern: '#175263', string: '#7a4a2b' }, 'stripes');
  line(ctx, sledX - 60, 496, sledX + 64, 496, INK, 6);
  line(ctx, sledX - 44, 468, sledX - 44, 496, INK, 5);
  line(ctx, sledX + 40, 468, sledX + 40, 496, INK, 5);
  cloudSea(ctx, 542, 'rgba(223,234,242,0.95)', 'rgba(120,170,200,0.6)', 7);
}
