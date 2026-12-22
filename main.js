import { CONFIG } from './config.js';
import { input, consumeFlip, initInput } from './input.js';

const canvas = document.getElementById('game');
canvas.width = CONFIG.WIDTH;
canvas.height = CONFIG.HEIGHT;

const ctx = canvas.getContext('2d');

// Temporary test square (M2 input check)
const size = CONFIG.TILE;
const speed = 200; // pixels per second
let x = (CONFIG.WIDTH - size) / 2;
let onCeiling = false;
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  const direction = Number(input.right) - Number(input.left);
  x += direction * speed * dt;
  x = Math.max(0, Math.min(CONFIG.WIDTH - size, x));

  if (consumeFlip()) onCeiling = !onCeiling;
  const y = onCeiling ? 0 : CONFIG.HEIGHT - size;

  ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
  ctx.fillStyle = '#ffff00';
  ctx.fillRect(x, y, size, size);

  requestAnimationFrame(frame);
}

initInput();
requestAnimationFrame(frame);
