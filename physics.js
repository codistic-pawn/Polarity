import { CONFIG } from './config.js';

const HIT_MARGIN = 6; // forgiving hitbox

// dir: 1 = floor, -1 = roof
export function surfaceY(dir) {
  return dir === 1
    ? CONFIG.HEIGHT - CONFIG.STRIP - CONFIG.PLAYER_SIZE
    : CONFIG.STRIP;
}

export function flip(body) {
  if (!body.grounded) return false;
  body.dir *= -1;
  body.grounded = false;
  body.vy = 0;
  return true;
}

export function applyGravity(body, dt) {
  if (body.grounded) return;

  body.vy += CONFIG.GRAVITY * body.dir * dt;
  body.y += body.vy * dt;

  const target = surfaceY(body.dir);
  const landed = body.dir === 1 ? body.y >= target : body.y <= target;

  if (landed) {
    body.y = target;
    body.vy = 0;
    body.grounded = true;
  }
}

// spike: { x, width, pointsUp } in screen coordinates
export function hitsSpike(body, spike) {
  const size = CONFIG.PLAYER_SIZE;
  const top = spike.pointsUp
    ? CONFIG.HEIGHT - CONFIG.STRIP - CONFIG.SPIKE_HEIGHT
    : CONFIG.STRIP;

  return body.x + HIT_MARGIN < spike.x + spike.width &&
    body.x + size - HIT_MARGIN > spike.x &&
    body.y + HIT_MARGIN < top + CONFIG.SPIKE_HEIGHT &&
    body.y + size - HIT_MARGIN > top;
}
