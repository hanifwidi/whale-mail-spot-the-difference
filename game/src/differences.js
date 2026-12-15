// The 24 authored printing errors, one record each: the single source of truth that the
// scene painters mutate, hit detection tests, the remaining counter counts, hints target,
// and the victory condition checks. Coordinates are in panel space (608 x 560 logical px,
// origin at the illustration's top-left); `radius` is the generous click target around the
// changed feature. `hintOrder` is the order the two-step hint offers targets in.

export const PANEL = { width: 608, height: 560 };

export const LEVELS = [
  { id: 'dawn-dock', name: 'DAWN DOCK', seconds: 90, blurb: 'Sunrise over the loading dock' },
  { id: 'cloud-relay', name: 'CLOUD RELAY', seconds: 85, blurb: 'The sorting platform at noon' },
  { id: 'moon-pier', name: 'MOON PIER', seconds: 80, blurb: 'Last delivery under the crescent' },
];

export const DIFFERENCES = [
  // 01 · Dawn Dock — big silhouettes and honest colours teach the inspection.
  { id: 'dawn-cap', level: 0, kind: 'color', x: 150, y: 206, radius: 44, hintOrder: 5,
    label: 'The postal cap changed colour' },
  { id: 'dawn-vane', level: 0, kind: 'flipped', x: 316, y: 48, radius: 44, hintOrder: 2,
    label: 'The weather-vane arrow reversed' },
  { id: 'dawn-stamp', level: 0, kind: 'extra', x: 500, y: 96, radius: 42, hintOrder: 1,
    label: 'A postage stamp appeared on the letter' },
  { id: 'dawn-slider', level: 0, kind: 'moved', x: 368, y: 206, radius: 40, hintOrder: 4,
    label: 'The counter slider slid along its rail' },
  { id: 'dawn-rivets', level: 0, kind: 'count', x: 318, y: 388, radius: 40, hintOrder: 6,
    label: 'Three brass rivets became two' },
  { id: 'dawn-parcel', level: 0, kind: 'pattern', x: 140, y: 478, radius: 52, hintOrder: 3,
    label: 'Parcel stripes became chevrons' },
  { id: 'dawn-padlock', level: 0, kind: 'missing', x: 498, y: 470, radius: 42, hintOrder: 0,
    label: 'The chest padlock vanished' },

  // 02 · Cloud Relay — repeated props and relationships between objects.
  { id: 'cloud-mailbag', level: 1, kind: 'color', x: 118, y: 402, radius: 44, hintOrder: 6,
    label: 'The plum mailbag turned gold' },
  { id: 'cloud-kite-bow', level: 1, kind: 'missing', x: 488, y: 148, radius: 40, hintOrder: 1,
    label: 'A bow fell off the kite tail' },
  { id: 'cloud-medallion', level: 1, kind: 'resized', x: 150, y: 191, radius: 44, hintOrder: 3,
    label: 'The basket medallion grew' },
  { id: 'cloud-pennant', level: 1, kind: 'pattern', x: 363, y: 112, radius: 40, hintOrder: 0,
    label: 'Pennant stripes became checks' },
  { id: 'cloud-loops', level: 1, kind: 'count', x: 300, y: 466, radius: 42, hintOrder: 5,
    label: 'Two cargo loops became three' },
  { id: 'cloud-gate', level: 1, kind: 'sign', x: 512, y: 300, radius: 42, hintOrder: 2,
    label: 'Gate 2 became gate 5' },
  { id: 'cloud-wheel', level: 1, kind: 'negative-space', x: 392, y: 392, radius: 42, hintOrder: 7,
    label: 'The wheel cutout turned triangular' },
  { id: 'cloud-key', level: 1, kind: 'extra', x: 212, y: 300, radius: 38, hintOrder: 4,
    label: 'A brass key appeared on the rope' },

  // 03 · Moon Pier — layering, shadows and other structural observations.
  { id: 'moon-window', level: 2, kind: 'color', x: 128, y: 196, radius: 42, hintOrder: 5,
    label: 'The amber window turned blue' },
  { id: 'moon-seal', level: 2, kind: 'extra', x: 470, y: 452, radius: 42, hintOrder: 2,
    label: 'A wax seal appeared on the satchel' },
  { id: 'moon-telescope', level: 2, kind: 'resized', x: 268, y: 128, radius: 42, hintOrder: 3,
    label: 'The telescope cuff grew longer' },
  { id: 'moon-emblem', level: 2, kind: 'flipped', x: 330, y: 372, radius: 40, hintOrder: 6,
    label: 'The crescent emblem reversed' },
  { id: 'moon-awning', level: 2, kind: 'pattern', x: 452, y: 268, radius: 58, hintOrder: 1,
    label: 'Awning dots became diamonds' },
  { id: 'moon-stars', level: 2, kind: 'count', x: 128, y: 330, radius: 44, hintOrder: 4,
    label: 'Four framed stars became three' },
  { id: 'moon-pier-sign', level: 2, kind: 'sign', x: 196, y: 478, radius: 42, hintOrder: 7,
    label: 'Pier H became pier X' },
  { id: 'moon-bell-shadow', level: 2, kind: 'shadow', x: 356, y: 505, radius: 46, hintOrder: 8,
    label: "The bell's shadow disappeared" },
  { id: 'moon-ribbons', level: 2, kind: 'layer-order', x: 516, y: 150, radius: 42, hintOrder: 0,
    label: 'The red ribbon crossed over the gold one' },
];

export function differencesForLevel(levelIndex) {
  return DIFFERENCES.filter((difference) => difference.level === levelIndex);
}

export function differenceById(id) {
  return DIFFERENCES.find((difference) => difference.id === id) ?? null;
}

/** The unfound difference a fresh hint should target: lowest hintOrder first. */
export function nextHintTarget(levelIndex, foundIds) {
  const open = differencesForLevel(levelIndex)
    .filter((difference) => !foundIds.has(difference.id))
    .sort((a, b) => a.hintOrder - b.hintOrder);
  return open[0] ?? null;
}

/** Hit test one panel-space point; returns the difference or null. */
export function differenceAt(levelIndex, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const difference of differencesForLevel(levelIndex)) {
    const distance = Math.hypot(x - difference.x, y - difference.y);
    if (distance <= difference.radius && distance < bestDistance) {
      best = difference;
      bestDistance = distance;
    }
  }
  return best;
}
