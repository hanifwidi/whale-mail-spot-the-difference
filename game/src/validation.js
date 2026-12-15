// Development checks for the authored differences: counts per level, panel bounds,
// spacing between targets, and kind variety. Run in Node or the browser console;
// a clean result means no target is occluded by a neighbour's click radius.

import { PANEL, LEVELS, DIFFERENCES, differencesForLevel } from './differences.js';

export function validateDifferences() {
  const problems = [];
  const expected = [7, 8, 9, 8, 8, 9];
  if (DIFFERENCES.length !== 49) problems.push(`expected 49 differences, got ${DIFFERENCES.length}`);
  LEVELS.forEach((level, index) => {
    const count = differencesForLevel(index).length;
    if (count !== expected[index]) {
      problems.push(`${level.name}: expected ${expected[index]} differences, got ${count}`);
    }
  });
  const seen = new Set();
  for (const difference of DIFFERENCES) {
    if (seen.has(difference.id)) problems.push(`duplicate id ${difference.id}`);
    seen.add(difference.id);
    if (difference.x < 56 || difference.x > PANEL.width - 56
      || difference.y < 40 || difference.y > PANEL.height - 40) {
      problems.push(`${difference.id} too close to a panel edge (${difference.x}, ${difference.y})`);
    }
    if (difference.radius < 36 || difference.radius > 60) {
      problems.push(`${difference.id} radius ${difference.radius} outside 36..60`);
    }
  }
  for (let level = 0; level < LEVELS.length; level += 1) {
    const targets = differencesForLevel(level);
    for (let i = 0; i < targets.length; i += 1) {
      for (let j = i + 1; j < targets.length; j += 1) {
        const distance = Math.hypot(targets[i].x - targets[j].x, targets[i].y - targets[j].y);
        if (distance < 104) {
          problems.push(`${targets[i].id} and ${targets[j].id} only ${Math.round(distance)}px apart`);
        }
      }
    }
    const kinds = new Set(targets.map((d) => d.kind));
    if (kinds.size < 7) problems.push(`${LEVELS[level].name}: only ${kinds.size} difference kinds`);
  }
  return problems;
}
