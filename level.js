import { CONFIG } from './config.js';
import { LEVEL_1 } from './level-data.js';

export function loadLevel(map = LEVEL_1) {
  const T = CONFIG.TILE;
  const rows = map.length;
  const cols = map[0].length;
  const spikes = [];
  let start = null;
  let goal = null;

  map.forEach((line, row) => {
    if (line.length !== cols) {
      throw new Error(`Level row ${row} has wrong length`);
    }
    [...line].forEach((char, col) => {
      const x = col * T;
      const y = row * T;
      if (char === '^' || char === 'v') {
        spikes.push({ x, y, pointsUp: char === '^' });
      }
      if (char === 'P') start = { x, y };
      if (char === 'G') goal = { x, y, w: T, h: T };
    });
  });

  if (!start || !goal) throw new Error('Level needs P and G');

  function isSolid(col, row) {
    if (col < 0 || col >= cols || row < 0 || row >= rows) return true;
    return map[row][col] === '#';
  }

  return {
    cols,
    rows,
    width: cols * T,
    height: rows * T,
    spikes,
    start,
    goal,
    isSolid
  };
}
