// Paired rendering: the two postcard printings side by side, permanent postal-stamp
// markers on every find, the remaining counter as the loudest thing in the header,
// hint brackets, floaters, and the title / delivered / time-up / victory overlays.
// Logical canvas is 1280 x 800; panels are 608 x 560 at (24, 136) and (648, 136).

import {
  INK, IVORY, POSTAL_YELLOW, MINT, AMBER, CORAL, NAVY,
  roundedRect, fillStroke, circle, line, star, envelope,
} from './art-primitives.js';
import { LEVELS, PANEL, differencesForLevel } from './differences.js';
import {
  SCREEN, foundCount, remainingCount, totalFound, displaySeconds, hintButtonLabel,
} from './game-state.js';
import { activeHintTarget, hintQuadrant, focusSquare, bracketCorners } from './hints.js';
import { paintDawnDock } from './dawn-dock.js';
import { paintCloudRelay } from './cloud-relay.js';
import { paintMoonPier } from './moon-pier.js';
import { paintStormSorting, paintHarborFestival, paintAuroraExpress } from './extra-scenes.js';
import { isMuted } from './audio.js';

export const VIEW = { width: 1280, height: 800 };
export const PANEL_ORIGINS = [{ x: 24, y: 136 }, { x: 648, y: 136 }];
const PAINTERS = [paintDawnDock, paintCloudRelay, paintMoonPier, paintStormSorting, paintHarborFestival, paintAuroraExpress];
const FONT = '"Trebuchet MS", Verdana, sans-serif';

export const BUTTONS = {
  hint: { x: 1006, y: 720, width: 250, height: 56 },
  pause: { x: 1124, y: 24, width: 44, height: 44 },
  sound: { x: 1180, y: 24, width: 44, height: 44 },
  primary: { x: 480, y: 556, width: 320, height: 66 },
};

function text(ctx, value, x, y, size, color, align = 'left', weight = 900) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function panelPath(ctx, origin) {
  roundedRect(ctx, origin.x, origin.y, PANEL.width, PANEL.height, 16);
}

function drawPanel(ctx, state, panelIndex, now = 0) {
  const origin = PANEL_ORIGINS[panelIndex];
  ctx.save();
  panelPath(ctx, origin);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  // Blink comparator: holding F flickers panel B between the two printings so
  // every difference pops; panel A stays the reference.
  const flickerA = panelIndex === 1 && state.flicker && Math.floor(now * 4) % 2 === 0;
  PAINTERS[state.levelIndex](ctx, panelIndex === 0 || flickerA ? 'A' : 'B');
  ctx.restore();
  panelPath(ctx, origin);
  ctx.strokeStyle = IVORY;
  ctx.lineWidth = 5;
  ctx.stroke();
  panelPath(ctx, origin);
  ctx.strokeStyle = 'rgba(16,36,58,0.65)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // A / B tab, outside every target area.
  roundedRect(ctx, origin.x + 14, origin.y + 12, 38, 38, 10);
  fillStroke(ctx, NAVY, 3);
  text(ctx, panelIndex === 0 ? 'A' : 'B', origin.x + 33, origin.y + 32, 24, IVORY, 'center');
}

/** The permanent cancellation stamp: transparent centre, mint ring, check badge. */
function drawStampMarker(ctx, x, y, ageSeconds) {
  const settle = Math.min(ageSeconds / 0.32, 1);
  const overshoot = 1 + 0.55 * Math.sin(Math.min(ageSeconds / 0.16, 1) * Math.PI) * (1 - settle);
  const radius = 42 * (0.4 + 0.6 * settle) * overshoot;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.06);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.strokeStyle = MINT;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, radius - 9, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(85,245,179,0.55)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  // Check badge at two o'clock, clear of the artwork.
  const bx = radius * 0.72;
  const by = -radius * 0.72;
  circle(ctx, bx, by, 15, MINT, 3.5);
  ctx.beginPath();
  ctx.moveTo(bx - 7, by);
  ctx.lineTo(bx - 2, by + 6);
  ctx.lineTo(bx + 8, by - 6);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  // Ink flecks while the stamp is fresh.
  if (ageSeconds < 0.45) {
    const spread = 30 + ageSeconds * 90;
    ctx.fillStyle = MINT;
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2 + 0.4;
      circle(ctx, Math.cos(angle) * spread, Math.sin(angle) * spread, 3.2, MINT, 0);
    }
  }
  ctx.restore();
}

function drawMarkers(ctx, state, now) {
  for (const difference of differencesForLevel(state.levelIndex)) {
    if (!state.foundIds.has(difference.id)) continue;
    const age = now - (state.stampBornAt.get(difference.id) ?? now - 1);
    for (const origin of PANEL_ORIGINS) {
      drawStampMarker(ctx, origin.x + difference.x, origin.y + difference.y, age);
    }
  }
}

function drawHint(ctx, state, now) {
  const target = activeHintTarget(state);
  if (!target || state.screen !== SCREEN.PLAYING) return;
  const pulse = 0.75 + 0.25 * Math.sin(now * 5);
  for (const origin of PANEL_ORIGINS) {
    ctx.save();
    ctx.translate(origin.x, origin.y);
    ctx.strokeStyle = AMBER;
    ctx.globalAlpha = pulse;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const rect = state.hint.stage === 1 ? hintQuadrant(target) : focusSquare(target);
    for (const corner of bracketCorners(rect, state.hint.stage === 1 ? 42 : 30)) {
      ctx.beginPath();
      ctx.moveTo(corner[0][0], corner[0][1]);
      ctx.lineTo(corner[1][0], corner[1][1]);
      ctx.lineTo(corner[2][0], corner[2][1]);
      ctx.stroke();
    }
    if (state.hint.stage === 2) {
      // Four inward indicators narrowing the same target.
      ctx.fillStyle = AMBER;
      const r = 74;
      for (const [dx, dy, rot] of [[0, -r, 0], [0, r, Math.PI], [-r, 0, -Math.PI / 2], [r, 0, Math.PI / 2]]) {
        ctx.save();
        ctx.translate(target.x + dx, target.y + dy);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.moveTo(0, 16);
        ctx.lineTo(-11, -8);
        ctx.lineTo(11, -8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }
}

function drawHeader(ctx, state, now) {
  envelope(ctx, 58, 46, 58, 42, -0.08, { seal: true, address: false });
  text(ctx, 'WHALE MAIL', 100, 44, 46, IVORY);
  const level = LEVELS[state.levelIndex];
  text(ctx, `0${state.levelIndex + 1}/06 · ${level.name}`, 102, 92, 24, POSTAL_YELLOW);
  // The remaining counter on its postal-yellow ticket: loudest element on screen.
  roundedRect(ctx, 448, 14, 384, 96, 16);
  fillStroke(ctx, POSTAL_YELLOW, 5);
  for (const hx of [468, 812]) circle(ctx, hx, 62, 8, NAVY, 3);
  const remaining = remainingCount(state);
  text(ctx, `${remaining} REMAINING`, 640, 50, 47, NAVY, 'center');
  text(ctx, `${foundCount(state)} OF ${differencesForLevel(state.levelIndex).length} FOUND`,
    640, 90, 24, NAVY, 'center');
  // Clock and draining time bar.
  const seconds = displaySeconds(state);
  const clockColor = seconds <= 15 ? CORAL : seconds <= 30 ? AMBER : IVORY;
  const pulse = seconds <= 5 && state.screen === SCREEN.PLAYING ? 1 + 0.05 * Math.sin(now * 9) : 1;
  ctx.save();
  ctx.translate(1052, 46);
  ctx.scale(pulse, pulse);
  text(ctx, `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`,
    0, 0, 54, clockColor, 'center');
  ctx.restore();
  roundedRect(ctx, 952, 82, 200, 14, 7);
  fillStroke(ctx, 'rgba(255,243,212,0.22)', 2.5);
  const fraction = Math.max(0, state.timeLeft / level.seconds);
  if (fraction > 0) {
    roundedRect(ctx, 954, 84, 196 * fraction, 10, 5);
    ctx.fillStyle = clockColor;
    ctx.fill();
  }
  drawIconButton(ctx, BUTTONS.pause, state.screen === SCREEN.PAUSED ? 'play' : 'pause');
  drawIconButton(ctx, BUTTONS.sound, isMuted() ? 'muted' : 'sound');
}

function drawIconButton(ctx, rect, kind) {
  roundedRect(ctx, rect.x, rect.y, rect.width, rect.height, 12);
  fillStroke(ctx, 'rgba(255,243,212,0.14)', 3);
  const cx = rect.x + rect.width / 2;
  const cy = rect.y + rect.height / 2;
  ctx.fillStyle = IVORY;
  ctx.strokeStyle = IVORY;
  if (kind === 'pause') {
    ctx.fillRect(cx - 9, cy - 11, 7, 22);
    ctx.fillRect(cx + 2, cy - 11, 7, 22);
  } else if (kind === 'play') {
    ctx.beginPath();
    ctx.moveTo(cx - 7, cy - 12);
    ctx.lineTo(cx + 12, cy);
    ctx.lineTo(cx - 7, cy + 12);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 13, cy - 5);
    ctx.lineTo(cx - 6, cy - 5);
    ctx.lineTo(cx + 3, cy - 13);
    ctx.lineTo(cx + 3, cy + 13);
    ctx.lineTo(cx - 6, cy + 5);
    ctx.lineTo(cx - 13, cy + 5);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    if (kind === 'muted') {
      line(ctx, cx + 7, cy - 8, cx + 16, cy + 8, CORAL, 4);
      line(ctx, cx + 16, cy - 8, cx + 7, cy + 8, CORAL, 4);
    } else {
      ctx.beginPath();
      ctx.arc(cx + 5, cy, 9, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 5, cy, 15, -0.9, 0.9);
      ctx.stroke();
    }
  }
}

function drawBottomBar(ctx, state, now) {
  const stats = [
    ['SCORE', state.score.toLocaleString('en-US')],
    ['STREAK', String(state.streak)],
    ['MISSES', String(state.misses)],
  ];
  stats.forEach(([label, value], i) => {
    const x = 36 + i * 168;
    text(ctx, label, x, 732, 19, 'rgba(255,243,212,0.65)');
    text(ctx, value, x, 762, 34, i === 1 && state.streak >= 3 ? MINT : IVORY);
  });
  const instruction = state.message || 'CLICK EITHER PICTURE';
  text(ctx, instruction.toUpperCase(), 742, 748, 22, 'rgba(255,243,212,0.9)', 'center');
  // Hint button.
  const rect = BUTTONS.hint;
  const cooling = state.hint && state.hint.stage === 1 && now < state.hint.readyAt;
  roundedRect(ctx, rect.x, rect.y, rect.width, rect.height, 16);
  fillStroke(ctx, cooling ? 'rgba(255,181,46,0.35)' : AMBER, 4);
  text(ctx, hintButtonLabel(state, now), rect.x + rect.width / 2, rect.y + rect.height / 2 + 1,
    26, NAVY, 'center');
}

function drawFloatersAndMisses(ctx, state, now) {
  state.floaters = state.floaters.filter((f) => now - f.bornAt < 1.15);
  for (const floater of state.floaters) {
    const age = now - floater.bornAt;
    const origin = PANEL_ORIGINS[floater.panel];
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / 1.15);
    text(ctx, floater.text, origin.x + floater.x, origin.y + floater.y - age * 46, 34, floater.color, 'center');
    ctx.restore();
  }
  state.missMarks = state.missMarks.filter((m) => now - m.bornAt < 0.65);
  for (const mark of state.missMarks) {
    const age = now - mark.bornAt;
    const origin = PANEL_ORIGINS[mark.panel];
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - age / 0.65);
    const r = 17;
    line(ctx, origin.x + mark.x - r, origin.y + mark.y - r, origin.x + mark.x + r, origin.y + mark.y + r, CORAL, 8);
    line(ctx, origin.x + mark.x + r, origin.y + mark.y - r, origin.x + mark.x - r, origin.y + mark.y + r, CORAL, 8);
    ctx.restore();
  }
}

function drawCursor(ctx, state) {
  if (!state.cursor.visible || state.screen !== SCREEN.PLAYING) return;
  const origin = PANEL_ORIGINS[state.cursor.panel];
  const x = origin.x + state.cursor.x;
  const y = origin.y + state.cursor.y;
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.strokeStyle = POSTAL_YELLOW;
  ctx.lineWidth = 4;
  ctx.stroke();
  line(ctx, x - 38, y, x - 14, y, POSTAL_YELLOW, 4);
  line(ctx, x + 14, y, x + 38, y, POSTAL_YELLOW, 4);
  line(ctx, x, y - 38, x, y - 14, POSTAL_YELLOW, 4);
  line(ctx, x, y + 14, x, y + 38, POSTAL_YELLOW, 4);
  circle(ctx, x, y, 4, POSTAL_YELLOW, 2);
}

function dimScene(ctx, alpha = 0.55) {
  ctx.fillStyle = `rgba(10,22,40,${alpha})`;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
}

function certificate(ctx, width, height) {
  const x = (VIEW.width - width) / 2;
  const y = 150;
  roundedRect(ctx, x, y, width, height, 22);
  fillStroke(ctx, IVORY, 6);
  roundedRect(ctx, x + 14, y + 14, width - 28, height - 28, 16);
  ctx.strokeStyle = 'rgba(25,55,76,0.4)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 7]);
  ctx.stroke();
  ctx.setLineDash([]);
  return { x, y, width, height };
}

function primaryButton(ctx, label) {
  const rect = BUTTONS.primary;
  roundedRect(ctx, rect.x, rect.y, rect.width, rect.height, 18);
  fillStroke(ctx, '#d64541', 5);
  text(ctx, label, rect.x + rect.width / 2, rect.y + rect.height / 2 + 2, 30, IVORY, 'center');
}

function deliveredStamp(ctx, x, y, size, rotation = -0.14) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  roundedRect(ctx, -size * 1.5, -size * 0.52, size * 3, size * 1.04, size * 0.24);
  ctx.strokeStyle = '#2e8f86';
  ctx.lineWidth = size * 0.11;
  ctx.stroke();
  text(ctx, 'DELIVERED', 0, 2, size * 0.62, '#2e8f86', 'center');
  ctx.restore();
}

function drawTitleOverlay(ctx) {
  dimScene(ctx, 0.42);
  const card = certificate(ctx, 760, 470);
  envelope(ctx, 640, card.y + 78, 110, 78, -0.06, { stamp: true });
  text(ctx, 'WHALE MAIL', 640, card.y + 168, 64, NAVY, 'center');
  text(ctx, 'Spot 49 printing errors across 6 sky deliveries', 640, card.y + 216, 26, INK, 'center', 700);
  const lines = [
    'Two editions of each postcard arrived — stamp every difference.',
    'Clean finds build a streak: 100 · 120 · 140 · 160 · 180.',
    'A miss costs 3s. HINT brackets a quadrant; FOCUS narrows it.',
    'Hover for the 2x magnifier lens. Hold F to flicker-compare.',
    'Click either picture, or inspect with arrow keys + Enter.',
  ];
  lines.forEach((value, i) => text(ctx, value, 640, card.y + 254 + i * 32, 21, INK, 'center', 700));
  primaryButton(ctx, 'START DELIVERY');
}

function drawPausedOverlay(ctx) {
  for (const origin of PANEL_ORIGINS) {
    ctx.save();
    panelPath(ctx, origin);
    ctx.clip();
    ctx.fillStyle = NAVY;
    ctx.fillRect(origin.x, origin.y, PANEL.width, PANEL.height);
    ctx.strokeStyle = 'rgba(255,243,212,0.16)';
    ctx.lineWidth = 14;
    for (let x = origin.x - PANEL.height; x < origin.x + PANEL.width; x += 56) {
      ctx.beginPath();
      ctx.moveTo(x, origin.y + PANEL.height);
      ctx.lineTo(x + PANEL.height, origin.y);
      ctx.stroke();
    }
    ctx.restore();
    panelPath(ctx, origin);
    ctx.strokeStyle = IVORY;
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  text(ctx, 'PAUSED', 640, 400, 64, IVORY, 'center');
  text(ctx, 'The postcards are covered. Press P to keep inspecting.', 640, 452, 25, POSTAL_YELLOW, 'center', 700);
}

function drawLevelCompleteOverlay(ctx, state) {
  dimScene(ctx, 0.38);
  const card = certificate(ctx, 700, 470);
  text(ctx, LEVELS[state.levelIndex].name, 640, card.y + 72, 34, INK, 'center');
  deliveredStamp(ctx, 640, card.y + 152, 54);
  text(ctx, `${differencesForLevel(state.levelIndex).length} OF ${differencesForLevel(state.levelIndex).length} DIFFERENCES FOUND`,
    640, card.y + 238, 30, NAVY, 'center');
  text(ctx, `Time bonus +${state.levelBonus} · Score ${state.score.toLocaleString('en-US')}`,
    640, card.y + 290, 26, INK, 'center', 700);
  text(ctx, `Next: ${LEVELS[state.levelIndex + 1].name} — ${LEVELS[state.levelIndex + 1].blurb}`,
    640, card.y + 336, 24, INK, 'center', 700);
  primaryButton(ctx, 'NEXT DELIVERY');
}

function drawTimeUpOverlay(ctx, state) {
  dimScene(ctx, 0.5);
  const card = certificate(ctx, 700, 470);
  text(ctx, "TIME'S UP", 640, card.y + 96, 62, '#d64541', 'center');
  const left = remainingCount(state);
  text(ctx, `${left} DIFFERENCE${left === 1 ? '' : 'S'} LEFT ON ${LEVELS[state.levelIndex].name}`,
    640, card.y + 168, 30, NAVY, 'center');
  text(ctx, `Found ${foundCount(state)} of ${differencesForLevel(state.levelIndex).length} · Score ${state.score.toLocaleString('en-US')}`,
    640, card.y + 232, 26, INK, 'center', 700);
  text(ctx, 'The whale circles back. Same postcards, fresh clock.', 640, card.y + 290, 24, INK, 'center', 700);
  primaryButton(ctx, 'RETRY DELIVERY');
}

function drawVictoryOverlay(ctx, state) {
  dimScene(ctx, 0.34);
  const card = certificate(ctx, 820, 470);
  text(ctx, 'ALL MAIL DELIVERED', 640, card.y + 66, 56, NAVY, 'center');
  text(ctx, `${totalFound(state)} / 49 DIFFERENCES FOUND`, 640, card.y + 122, 32, '#2e8f86', 'center');
  text(ctx, `FINAL SCORE ${state.score.toLocaleString('en-US')}`, 640, card.y + 162, 36, NAVY, 'center');
  // Three miniature destination postcards, each stamped.
  LEVELS.forEach((level, i) => {
    const x = 640 + ((i % 3) - 1) * 238;
    const y = card.y + 222 + Math.floor(i / 3) * 84;
    roundedRect(ctx, x - 104, y - 38, 208, 76, 12);
    fillStroke(ctx, ['#ffd9a8', '#a8e6dd', '#23406b', '#3f8f96', '#e88ca0', '#173a5c'][i], 4);
    star(ctx, x - 70, y - 16, 13, POSTAL_YELLOW, 5);
    envelope(ctx, x + 44, y - 8, 58, 40, -0.07, { stamp: true, address: false });
    text(ctx, level.name, x, y + 24, 17, NAVY, 'center');
    deliveredStamp(ctx, x - 34, y + 2, 22, -0.12);
  });
  text(ctx, `Hints used ${state.hintsUsed} · Misses ${state.misses} · Best streak ${state.bestStreak}`,
    640, card.y + 382, 24, INK, 'center', 700);
  primaryButton(ctx, 'PLAY AGAIN');
}


/** 2x magnifier lens: repaints the hovered panel scaled inside a brass ring. */
function drawLens(ctx, state) {
  if (!state.lens.visible || state.screen !== SCREEN.PLAYING) return;
  const origin = PANEL_ORIGINS[state.lens.panel];
  const cx = origin.x + state.lens.x;
  const cy = origin.y + state.lens.y;
  const radius = 108;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(2, 2);
  ctx.translate(-state.lens.x, -state.lens.y);
  PAINTERS[state.levelIndex](ctx, state.lens.panel === 0 ? 'A' : 'B');
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = POSTAL_YELLOW;
  ctx.lineWidth = 6;
  ctx.stroke();
  line(ctx, cx + radius * 0.72, cy + radius * 0.72, cx + radius * 1.12, cy + radius * 1.12, NAVY, 16);
  line(ctx, cx + radius * 0.72, cy + radius * 0.72, cx + radius * 1.12, cy + radius * 1.12, POSTAL_YELLOW, 8);
  circle(ctx, cx - radius + 26, cy - radius + 26, 21, NAVY, 3);
  text(ctx, '2x', cx - radius + 26, cy - radius + 27, 20, POSTAL_YELLOW, 'center');
  if (state.flicker) text(ctx, 'FLICKER', cx, cy + radius + 24, 22, AMBER, 'center');
}

/** Draw the whole frame for `state` at time `now` (seconds). */
export function drawGame(ctx, state, now) {
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  drawHeader(ctx, state, now);
  drawPanel(ctx, state, 0, now);
  drawPanel(ctx, state, 1, now);
  drawLens(ctx, state);
  drawMarkers(ctx, state, now);
  drawHint(ctx, state, now);
  drawFloatersAndMisses(ctx, state, now);
  drawCursor(ctx, state);
  drawBottomBar(ctx, state, now);
  if (state.screen === SCREEN.TITLE) drawTitleOverlay(ctx);
  else if (state.screen === SCREEN.PAUSED) drawPausedOverlay(ctx);
  else if (state.screen === SCREEN.LEVEL_COMPLETE) drawLevelCompleteOverlay(ctx, state);
  else if (state.screen === SCREEN.TIME_UP) drawTimeUpOverlay(ctx, state);
  else if (state.screen === SCREEN.VICTORY) drawVictoryOverlay(ctx, state);
}
