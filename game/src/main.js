// WHALE MAIL boot: canvas, game loop, screen transitions and sound wiring.
// The game is static files with no network request; ?shot=cover|hint|pressure|victory
// stages the screenshot scenes through the real rules (see shots.js).

import {
  SCREEN, createGame, startRun, inspect, useHint, tick, togglePause,
  retryLevel, advanceFromLevelComplete, remainingCount,
} from './game-state.js';
import { VIEW, drawGame } from './renderer.js';
import { attachInput } from './input.js';
import { sounds, toggleMuted } from './audio.js';
import { stageShot } from './shots.js';
import { validateDifferences } from './validation.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.style.width = `${Math.floor(VIEW.width * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.height * scale)}px`;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = VIEW.width * dpr;
  canvas.height = VIEW.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

const state = createGame();
const problems = validateDifferences();
if (problems.length > 0) console.warn('difference validation:', problems);

function announce(message) {
  status.textContent = message;
}

function handleInspect(panel, x, y) {
  const event = inspect(state, panel, x, y, performance.now() / 1000);
  if (event.type === 'found') {
    sounds.find(event.streak);
    announce(`${event.difference.label}. ${remainingCount(state)} remaining.`);
    if (state.screen === SCREEN.LEVEL_COMPLETE) sounds.levelComplete();
    if (state.screen === SCREEN.VICTORY) sounds.victory();
  } else if (event.type === 'miss') {
    sounds.miss();
    announce(`Not a difference. ${remainingCount(state)} remaining.`);
    if (state.screen === SCREEN.TIME_UP) sounds.timeUp();
  }
}

function handleHint() {
  const event = useHint(state, performance.now() / 1000);
  if (event.type === 'hint') {
    sounds.hint();
    announce('Hint: the bracketed quadrant holds a difference.');
  } else if (event.type === 'focus') {
    sounds.focus();
    announce('Focus: the amber indicators narrow the difference.');
  }
}

function handlePrimary() {
  sounds.ui();
  if (state.screen === SCREEN.TITLE || state.screen === SCREEN.VICTORY) startRun(state);
  else if (state.screen === SCREEN.LEVEL_COMPLETE) advanceFromLevelComplete(state);
  else if (state.screen === SCREEN.TIME_UP) retryLevel(state);
}

attachInput(canvas, () => state, {
  onInspect: handleInspect,
  onHint: handleHint,
  onPause: () => {
    togglePause(state);
    sounds.ui();
  },
  onMute: () => {
    toggleMuted();
    sounds.ui();
  },
  onPrimary: handlePrimary,
  onRetry: () => {
    retryLevel(state);
    sounds.ui();
  },
});

// Losing focus pauses and covers the postcards: no free inspection.
window.addEventListener('blur', () => {
  if (state.screen === SCREEN.PLAYING) state.screen = SCREEN.PAUSED;
});

const shotName = new URLSearchParams(window.location.search).get('shot');
if (shotName) {
  const frozenNow = stageShot(shotName, state);
  drawGame(ctx, state, frozenNow);
  // Keep redrawing the frozen frame so headless captures are stable.
  const redraw = () => {
    drawGame(ctx, state, frozenNow);
    requestAnimationFrame(redraw);
  };
  requestAnimationFrame(redraw);
} else {
  let last = performance.now() / 1000;
  const frame = () => {
    const now = performance.now() / 1000;
    const delta = Math.min(now - last, 0.1);
    last = now;
    const wasPlaying = state.screen === SCREEN.PLAYING;
    const event = tick(state, delta);
    if (event === 'tick') sounds.tick();
    if (event === 'warning') sounds.warning();
    if (wasPlaying && state.screen === SCREEN.TIME_UP) sounds.timeUp();
    drawGame(ctx, state, now);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
