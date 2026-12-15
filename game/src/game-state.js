// Progression, timer, scoring, streaks and restart rules. Pure state transitions:
// every function takes the current time in seconds so screenshot staging and tests
// can play the real rules forward deterministically.

import { LEVELS, differencesForLevel, differenceAt, nextHintTarget } from './differences.js';

export const SCREEN = {
  TITLE: 'title',
  PLAYING: 'playing',
  PAUSED: 'paused',
  LEVEL_COMPLETE: 'level-complete',
  TIME_UP: 'time-up',
  VICTORY: 'victory',
};

export const MISS_PENALTY_SECONDS = 3;
export const HINT_COST_SECONDS = 5;
export const FOCUS_COST_SECONDS = 8;
export const HINT_COOLDOWN_SECONDS = 3;
export const CLICK_COOLDOWN_SECONDS = 0.35;
export const ASSISTED_POINTS = 50;
export const TIME_BONUS_PER_SECOND = 5;

export function createGame() {
  return {
    screen: SCREEN.TITLE,
    levelIndex: 0,
    score: 0,
    scoreAtLevelStart: 0,
    streak: 0,
    bestStreak: 0,
    misses: 0,
    hintsUsed: 0,
    foundIds: new Set(),
    assistedIds: new Set(),
    timeLeft: LEVELS[0].seconds,
    hint: null, // { targetId, stage: 1|2, readyAt } while a hint is active
    stampBornAt: new Map(), // difference id -> time its stamp animation began
    floaters: [], // { x, y, panel, text, color, bornAt }
    missMarks: [], // { x, y, panel, bornAt }
    cursor: { panel: 0, x: 304, y: 280, visible: false },
    lens: { panel: 0, x: 304, y: 280, visible: false }, // 2x magnifier follows the pointer
    flicker: false, // hold F: blink comparator swaps panel B between printings
    lastInspectAt: -Infinity,
    lastTickSecond: null,
    levelBonus: 0,
    message: '',
  };
}

export function levelDifferences(state) {
  return differencesForLevel(state.levelIndex);
}

export function foundCount(state) {
  return levelDifferences(state).filter((d) => state.foundIds.has(d.id)).length;
}

export function remainingCount(state) {
  return levelDifferences(state).length - foundCount(state);
}

export function totalFound(state) {
  return state.foundIds.size;
}

export function displaySeconds(state) {
  return Math.max(0, Math.ceil(state.timeLeft));
}

export function startRun(state) {
  state.score = 0;
  state.misses = 0;
  state.hintsUsed = 0;
  state.bestStreak = 0;
  state.foundIds = new Set();
  state.assistedIds = new Set();
  startLevel(state, 0);
}

export function startLevel(state, levelIndex) {
  state.levelIndex = levelIndex;
  state.screen = SCREEN.PLAYING;
  state.scoreAtLevelStart = state.score;
  state.streak = 0;
  state.timeLeft = LEVELS[levelIndex].seconds;
  state.hint = null;
  state.floaters = [];
  state.missMarks = [];
  state.levelBonus = 0;
  state.lastTickSecond = null;
  state.message = '';
  // A retried level forgets its finds; earlier levels stay delivered.
  for (const difference of levelDifferences(state)) {
    state.foundIds.delete(difference.id);
    state.assistedIds.delete(difference.id);
    state.stampBornAt.delete(difference.id);
  }
}

export function retryLevel(state) {
  state.score = state.scoreAtLevelStart;
  startLevel(state, state.levelIndex);
}

/** Points for the next clean find at the current streak: 100, 120, 140, 160, then 180. */
export function cleanFindPoints(streak) {
  return 100 + 20 * Math.min(streak, 4);
}

function addFloater(state, panel, x, y, text, color, now) {
  state.floaters.push({ panel, x, y, text, color, bornAt: now });
}

/**
 * Inspect one panel-space point. Returns an event describing what happened:
 * { type: 'found', difference, points, assisted } | { type: 'miss' } |
 * { type: 'already' } | { type: 'ignored' }.
 */
export function inspect(state, panel, x, y, now) {
  if (state.screen !== SCREEN.PLAYING) return { type: 'ignored' };
  if (now - state.lastInspectAt < CLICK_COOLDOWN_SECONDS) return { type: 'ignored' };
  state.lastInspectAt = now;
  const difference = differenceAt(state.levelIndex, x, y);
  if (difference && state.foundIds.has(difference.id)) return { type: 'already', difference };
  if (!difference) {
    state.misses += 1;
    state.streak = 0;
    state.timeLeft = Math.max(0, state.timeLeft - MISS_PENALTY_SECONDS);
    state.missMarks.push({ panel, x, y, bornAt: now });
    addFloater(state, panel, x, y - 34, `-${MISS_PENALTY_SECONDS}s`, '#ff625d', now);
    if (state.timeLeft <= 0) finishTimeUp(state);
    return { type: 'miss' };
  }
  const assisted = state.assistedIds.has(difference.id);
  const points = assisted ? ASSISTED_POINTS : cleanFindPoints(state.streak);
  state.foundIds.add(difference.id);
  state.stampBornAt.set(difference.id, now);
  state.score += points;
  if (!assisted) {
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
  }
  if (state.hint && state.hint.targetId === difference.id) state.hint = null;
  addFloater(state, panel, difference.x, difference.y - 52, `+${points}`, '#55f5b3', now);
  state.message = difference.label;
  const event = { type: 'found', difference, points, assisted, streak: state.streak };
  if (remainingCount(state) === 0) completeLevel(state, now);
  return event;
}

/**
 * Activate or escalate the two-step hint. Returns { type: 'hint'|'focus', target } or
 * { type: 'ignored', reason } when the clock cannot pay or the cooldown is running.
 */
export function useHint(state, now) {
  if (state.screen !== SCREEN.PLAYING) return { type: 'ignored', reason: 'not-playing' };
  if (!state.hint) {
    if (state.timeLeft <= HINT_COST_SECONDS) return { type: 'ignored', reason: 'time' };
    const target = nextHintTarget(state.levelIndex, state.foundIds);
    if (!target) return { type: 'ignored', reason: 'none-left' };
    state.timeLeft -= HINT_COST_SECONDS;
    state.streak = 0;
    state.hintsUsed += 1;
    state.assistedIds.add(target.id);
    state.hint = { targetId: target.id, stage: 1, readyAt: now + HINT_COOLDOWN_SECONDS };
    return { type: 'hint', target };
  }
  if (state.hint.stage === 1) {
    if (now < state.hint.readyAt) return { type: 'ignored', reason: 'cooldown' };
    if (state.timeLeft <= FOCUS_COST_SECONDS) return { type: 'ignored', reason: 'time' };
    state.timeLeft -= FOCUS_COST_SECONDS;
    state.hint.stage = 2;
    const target = levelDifferences(state).find((d) => d.id === state.hint.targetId);
    return { type: 'focus', target };
  }
  return { type: 'ignored', reason: 'maxed' };
}

export function hintButtonLabel(state, now) {
  if (!state.hint) return `H · HINT -${HINT_COST_SECONDS}s`;
  if (state.hint.stage === 2) return 'FOCUS ON';
  const wait = Math.ceil(state.hint.readyAt - now);
  return wait > 0 ? `FOCUS IN ${wait}` : `H · FOCUS -${FOCUS_COST_SECONDS}s`;
}

function completeLevel(state, now) {
  state.levelBonus = displaySeconds(state) * TIME_BONUS_PER_SECOND;
  state.score += state.levelBonus;
  state.hint = null;
  state.screen = state.levelIndex === LEVELS.length - 1 ? SCREEN.VICTORY : SCREEN.LEVEL_COMPLETE;
  state.completedAt = now;
}

function finishTimeUp(state) {
  state.screen = SCREEN.TIME_UP;
  state.hint = null;
}

/** Advance the countdown; returns 'tick' on whole seconds in the last five, else null. */
export function tick(state, deltaSeconds) {
  if (state.screen !== SCREEN.PLAYING) return null;
  state.timeLeft = Math.max(0, state.timeLeft - deltaSeconds);
  const shown = displaySeconds(state);
  let event = null;
  if (shown !== state.lastTickSecond) {
    if (shown <= 5 && shown > 0) event = 'tick';
    if (shown === 15) event = 'warning';
    state.lastTickSecond = shown;
  }
  if (state.timeLeft <= 0) finishTimeUp(state);
  return event;
}

export function togglePause(state) {
  if (state.screen === SCREEN.PLAYING) state.screen = SCREEN.PAUSED;
  else if (state.screen === SCREEN.PAUSED) state.screen = SCREEN.PLAYING;
  return state.screen;
}

export function advanceFromLevelComplete(state) {
  if (state.screen !== SCREEN.LEVEL_COMPLETE) return false;
  startLevel(state, state.levelIndex + 1);
  return true;
}
