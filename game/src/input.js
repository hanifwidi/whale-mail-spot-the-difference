// Mouse and keyboard inspection: click either picture, or move the inspection cursor
// with the arrow keys (Shift for fine steps), switch panels with A/B, stamp with
// Enter/Space. H hints, P/Esc pauses, M mutes, R retries after time-up.

import { PANEL } from './differences.js';
import { VIEW, PANEL_ORIGINS, BUTTONS } from './renderer.js';
import { SCREEN } from './game-state.js';

function toLogical(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

function inside(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.width
    && point.y >= rect.y && point.y <= rect.y + rect.height;
}

function panelPoint(point) {
  for (let panel = 0; panel < 2; panel += 1) {
    const origin = PANEL_ORIGINS[panel];
    const x = point.x - origin.x;
    const y = point.y - origin.y;
    if (x >= 0 && x <= PANEL.width && y >= 0 && y <= PANEL.height) return { panel, x, y };
  }
  return null;
}

const PRIMARY_SCREENS = [SCREEN.TITLE, SCREEN.LEVEL_COMPLETE, SCREEN.TIME_UP, SCREEN.VICTORY];

/**
 * Wire canvas + keyboard to handler callbacks:
 * onInspect(panel, x, y), onHint(), onPause(), onMute(), onPrimary(), onRetry().
 * `getState` returns the live game state for screen-aware routing.
 */
export function attachInput(canvas, getState, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    const state = getState();
    const point = toLogical(canvas, event);
    if (inside(point, BUTTONS.sound)) return handlers.onMute();
    if (inside(point, BUTTONS.pause)) return handlers.onPause();
    if (PRIMARY_SCREENS.includes(state.screen) && inside(point, BUTTONS.primary)) {
      return handlers.onPrimary();
    }
    if (state.screen !== SCREEN.PLAYING) return undefined;
    if (inside(point, BUTTONS.hint)) return handlers.onHint();
    const hit = panelPoint(point);
    if (hit) {
      state.cursor = { panel: hit.panel, x: hit.x, y: hit.y, visible: false };
      return handlers.onInspect(hit.panel, hit.x, hit.y);
    }
    return undefined;
  });

  canvas.addEventListener('pointermove', (event) => {
    const hit = panelPoint(toLogical(canvas, event));
    const state = getState();
    if (hit) state.lens = { panel: hit.panel, x: hit.x, y: hit.y, visible: true };
    else state.lens.visible = false;
  });
  canvas.addEventListener('pointerleave', () => { getState().lens.visible = false; });
  window.addEventListener('keyup', (event) => {
    if (event.key.toLowerCase() === 'f') getState().flicker = false;
  });

  window.addEventListener('keydown', (event) => {
    const state = getState();
    const key = event.key.toLowerCase();
    if (key === 'm') return handlers.onMute();
    if (key === 'p' || key === 'escape') return handlers.onPause();
    if (PRIMARY_SCREENS.includes(state.screen) && (key === 'enter' || key === ' ')) {
      event.preventDefault();
      return handlers.onPrimary();
    }
    if (state.screen === SCREEN.TIME_UP && key === 'r') return handlers.onRetry();
    if (state.screen !== SCREEN.PLAYING) return undefined;
    if (key === 'h') return handlers.onHint();
    if (key === 'f') { state.flicker = true; return undefined; }
    if (key === 'a' || key === 'b') {
      state.cursor.panel = key === 'a' ? 0 : 1;
      state.cursor.visible = true;
      return undefined;
    }
    const step = event.shiftKey ? 6 : 24;
    const moves = {
      arrowleft: [-step, 0], arrowright: [step, 0],
      arrowup: [0, -step], arrowdown: [0, step],
    };
    if (moves[key]) {
      event.preventDefault();
      state.cursor.visible = true;
      state.cursor.x = Math.min(Math.max(state.cursor.x + moves[key][0], 8), PANEL.width - 8);
      state.cursor.y = Math.min(Math.max(state.cursor.y + moves[key][1], 8), PANEL.height - 8);
      return undefined;
    }
    if (key === 'enter' || key === ' ') {
      event.preventDefault();
      state.cursor.visible = true;
      return handlers.onInspect(state.cursor.panel, state.cursor.x, state.cursor.y);
    }
    return undefined;
  });
}
