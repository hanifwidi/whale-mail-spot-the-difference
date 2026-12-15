// Screenshot scenes behind ?shot=cover|hint|pressure|victory. Each one plays the real
// rules forward from a fresh run — finds, misses, hints and elapsed time all go through
// game-state — so every score, streak and clock in the screenshots is earned, and the
// same staging always gives the same frame.

import { differenceById } from './differences.js';
import {
  startRun, inspect, useHint, tick, advanceFromLevelComplete,
} from './game-state.js';

let now = 1000;

function find(state, id) {
  const difference = differenceById(id);
  now += 0.6;
  const event = inspect(state, 1, difference.x, difference.y, now);
  if (event.type !== 'found') throw new Error(`shot staging: ${id} -> ${event.type}`);
}

function miss(state, x, y) {
  now += 0.6;
  const event = inspect(state, 0, x, y, now);
  if (event.type !== 'miss') throw new Error(`shot staging: miss -> ${event.type}`);
}

/** Let simulated time pass until the clock shows `displayed` seconds. */
function elapseTo(state, displayed) {
  const target = displayed - 0.4;
  if (state.timeLeft > target) tick(state, state.timeLeft - target);
}

function finishDawnDock(state) {
  for (const id of ['dawn-cap', 'dawn-vane', 'dawn-stamp', 'dawn-slider', 'dawn-rivets', 'dawn-parcel']) {
    find(state, id);
  }
  elapseTo(state, 40);
  find(state, 'dawn-padlock'); // 1,060 in finds + 200 time bonus
  advanceFromLevelComplete(state);
}

function stageCover(state) {
  startRun(state);
  elapseTo(state, 68);
  find(state, 'dawn-cap');
  find(state, 'dawn-vane');
  find(state, 'dawn-padlock'); // streak 3, score 360, 4 remaining
  state.lens = { panel: 1, x: 368, y: 206, visible: true }; // 2x magnifier on the slider
}

function stageHint(state) {
  startRun(state);
  finishDawnDock(state);
  for (const id of ['cloud-mailbag', 'cloud-kite-bow', 'cloud-medallion', 'cloud-gate']) {
    find(state, id);
  }
  elapseTo(state, 49);
  now += 0.6;
  const event = useHint(state, now); // pennant quadrant, -5s -> 0:44, streak reset
  if (event.type !== 'hint') throw new Error(`shot staging: hint -> ${event.type}`);
}

function stagePressure(state) {
  stageHint(state);
  find(state, 'cloud-pennant'); // assisted, +50
  find(state, 'cloud-loops');
  find(state, 'cloud-wheel');
  elapseTo(state, 20);
  find(state, 'cloud-key'); // Cloud Relay done: +100 time bonus
  advanceFromLevelComplete(state);
  find(state, 'moon-window');
  find(state, 'moon-telescope');
  miss(state, 60, 60);
  find(state, 'moon-emblem');
  find(state, 'moon-awning');
  find(state, 'moon-stars');
  find(state, 'moon-seal'); // 6 of 9, streak 4, one miss; sign, shadow, ribbons remain
  elapseTo(state, 14);
}

function finishLevel(state, ids) {
  for (const id of ids) find(state, id);
  advanceFromLevelComplete(state);
}

function stageVictory(state) {
  stagePressure(state);
  elapseTo(state, 4);
  find(state, 'moon-ribbons');
  find(state, 'moon-pier-sign');
  find(state, 'moon-bell-shadow');
  advanceFromLevelComplete(state);
  finishLevel(state, ['storm-bolt', 'storm-crates', 'storm-parcel', 'storm-umbrella',
    'storm-lantern', 'storm-flag', 'storm-loops', 'storm-sign']);
  finishLevel(state, ['fest-hat', 'fest-ticket', 'fest-balloon', 'fest-wheel',
    'fest-stars', 'fest-drum', 'fest-bunting', 'fest-sign']);
  for (const id of ['aurora-bell', 'aurora-star', 'aurora-gifts', 'aurora-moon',
    'aurora-scarf', 'aurora-sled', 'aurora-band', 'aurora-window', 'aurora-sign']) {
    find(state, id);
  } // 49/49 across 6 scenes
}

const STAGERS = {
  cover: stageCover,
  hint: stageHint,
  pressure: stagePressure,
  victory: stageVictory,
};

/** Stage the named screenshot scene; returns the frozen clock time to render at. */
export function stageShot(name, state) {
  now = 1000;
  (STAGERS[name] ?? stageCover)(state);
  state.cursor.visible = false;
  // Render a few seconds later: stamps settled, floaters gone, hint ready to focus.
  return now + 4;
}
