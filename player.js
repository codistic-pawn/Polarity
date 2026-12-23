import { CONFIG } from './config.js';
import { flip, applyGravity, surfaceY } from './physics.js';

export function createPlayer() {
  return {
    x: CONFIG.PLAYER_X,
    y: surfaceY(1),
    vy: 0,
    dir: 1,          // 1 = floor, -1 = roof
    grounded: true
  };
}

export function updatePlayer(player, wantsFlip, dt) {
  if (wantsFlip) flip(player);
  applyGravity(player, dt);
}
