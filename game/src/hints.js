// Hint geometry: stage one brackets the quadrant holding the target in both pictures,
// stage two narrows the same target with four inward amber indicators. The search is
// narrowed, never finished for the player.

import { PANEL, differenceById } from './differences.js';

/** The quadrant rectangle (panel space) a stage-one hint brackets. */
export function hintQuadrant(target) {
  const halfW = PANEL.width / 2;
  const halfH = PANEL.height / 2;
  return {
    x: target.x < halfW ? 14 : halfW + 6,
    y: target.y < halfH ? 14 : halfH + 6,
    width: halfW - 20,
    height: halfH - 20,
  };
}

/** The tight square a stage-two focus frames, clamped inside the panel. */
export function focusSquare(target, size = 118) {
  return {
    x: Math.min(Math.max(target.x - size / 2, 10), PANEL.width - size - 10),
    y: Math.min(Math.max(target.y - size / 2, 10), PANEL.height - size - 10),
    width: size,
    height: size,
  };
}

export function activeHintTarget(state) {
  if (!state.hint) return null;
  return differenceById(state.hint.targetId);
}

/** Corner-bracket path for one rectangle, drawn by the renderer in amber. */
export function bracketCorners(rect, arm = 34) {
  const { x, y, width, height } = rect;
  return [
    [[x, y + arm], [x, y], [x + arm, y]],
    [[x + width - arm, y], [x + width, y], [x + width, y + arm]],
    [[x + width, y + height - arm], [x + width, y + height], [x + width - arm, y + height]],
    [[x + arm, y + height], [x, y + height], [x, y + height - arm]],
  ];
}
