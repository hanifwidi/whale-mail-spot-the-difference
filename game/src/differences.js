// The 49 authored printing errors, one record each: the single source of truth that the
// scene painters mutate, hit detection tests, the remaining counter counts, hints target,
// and the victory condition checks. Coordinates are in panel space (608 x 560 logical px,
// origin at the illustration's top-left); `radius` is the generous click target around the
// changed feature. `hintOrder` is the order the two-step hint offers targets in.

export const PANEL = { width: 608, height: 560 };

export const LEVELS = [
  { id: 'dawn-dock', name: 'DAWN DOCK', seconds: 90, blurb: 'Sunrise over the loading dock' },
  { id: 'cloud-relay', name: 'CLOUD RELAY', seconds: 85, blurb: 'The sorting platform at noon' },
  { id: 'moon-pier', name: 'MOON PIER', seconds: 80, blurb: 'Last delivery under the crescent' },
  { id: 'storm-sorting', name: 'STORM SORTING', seconds: 90, blurb: 'Sorting mail inside the squall' },
  { id: 'harbor-festival', name: 'HARBOR FESTIVAL', seconds: 90, blurb: 'The pier fair at pink dusk' },
  { id: 'aurora-express', name: 'AURORA EXPRESS', seconds: 95, blurb: 'Night route under green ribbons' },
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
  // 04 · Storm Sorting — weather, canvas and cargo under pressure.
  { id: 'storm-umbrella', level: 3, kind: 'color', x: 120, y: 168, radius: 46, hintOrder: 3,
    label: 'The sorting umbrella changed colour' },
  { id: 'storm-bolt', level: 3, kind: 'missing', x: 502, y: 110, radius: 44, hintOrder: 0,
    label: 'The lightning bolt vanished' },
  { id: 'storm-flag', level: 3, kind: 'flipped', x: 320, y: 52, radius: 42, hintOrder: 5,
    label: 'The storm flag reversed' },
  { id: 'storm-crates', level: 3, kind: 'count', x: 132, y: 440, radius: 48, hintOrder: 1,
    label: 'Three crates became two' },
  { id: 'storm-loops', level: 3, kind: 'negative-space', x: 306, y: 462, radius: 44, hintOrder: 6,
    label: 'Two rope loops became three' },
  { id: 'storm-lantern', level: 3, kind: 'color', x: 470, y: 286, radius: 42, hintOrder: 4,
    label: 'The lantern glow turned mint' },
  { id: 'storm-sign', level: 3, kind: 'sign', x: 510, y: 382, radius: 42, hintOrder: 7,
    label: 'Bay S became bay 5' },
  { id: 'storm-parcel', level: 3, kind: 'pattern', x: 420, y: 486, radius: 46, hintOrder: 2,
    label: 'Parcel stripes became chevrons' },

  // 05 · Harbor Festival — fairground props and celebration clutter.
  { id: 'fest-balloon', level: 4, kind: 'color', x: 118, y: 128, radius: 46, hintOrder: 2,
    label: 'The red balloon turned teal' },
  { id: 'fest-bunting', level: 4, kind: 'pattern', x: 304, y: 100, radius: 42, hintOrder: 6,
    label: 'The star pennant became striped' },
  { id: 'fest-hat', level: 4, kind: 'missing', x: 252, y: 214, radius: 42, hintOrder: 0,
    label: "The courier bird's party hat vanished" },
  { id: 'fest-stars', level: 4, kind: 'count', x: 500, y: 140, radius: 46, hintOrder: 4,
    label: 'Four framed stars became three' },
  { id: 'fest-ticket', level: 4, kind: 'extra', x: 432, y: 320, radius: 42, hintOrder: 1,
    label: 'A golden ticket appeared' },
  { id: 'fest-drum', level: 4, kind: 'resized', x: 150, y: 470, radius: 50, hintOrder: 5,
    label: 'The festival drum grew' },
  { id: 'fest-sign', level: 4, kind: 'sign', x: 120, y: 332, radius: 42, hintOrder: 7,
    label: 'Pier F became pier E' },
  { id: 'fest-wheel', level: 4, kind: 'negative-space', x: 508, y: 448, radius: 48, hintOrder: 3,
    label: 'The wheel hub turned triangular' },

  // 06 · Aurora Express — night sky, snow and the last route.
  { id: 'aurora-band', level: 5, kind: 'color', x: 252, y: 70, radius: 50, hintOrder: 6,
    label: 'The aurora turned violet' },
  { id: 'aurora-star', level: 5, kind: 'missing', x: 90, y: 150, radius: 42, hintOrder: 1,
    label: 'The big star vanished' },
  { id: 'aurora-moon', level: 5, kind: 'resized', x: 512, y: 108, radius: 48, hintOrder: 3,
    label: 'The crescent moon grew' },
  { id: 'aurora-window', level: 5, kind: 'color', x: 316, y: 174, radius: 40, hintOrder: 7,
    label: 'The amber window turned blue' },
  { id: 'aurora-scarf', level: 5, kind: 'flipped', x: 168, y: 286, radius: 44, hintOrder: 4,
    label: "The courier's scarf flipped sides" },
  { id: 'aurora-sign', level: 5, kind: 'sign', x: 254, y: 382, radius: 42, hintOrder: 8,
    label: 'Line A became line 4' },
  { id: 'aurora-bell', level: 5, kind: 'extra', x: 432, y: 288, radius: 42, hintOrder: 0,
    label: 'A brass bell appeared' },
  { id: 'aurora-gifts', level: 5, kind: 'count', x: 129, y: 448, radius: 48, hintOrder: 2,
    label: 'Three gift parcels became two' },
  { id: 'aurora-sled', level: 5, kind: 'moved', x: 484, y: 486, radius: 48, hintOrder: 5,
    label: 'The sled runner slid forward' },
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
