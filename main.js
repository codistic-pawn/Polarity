import { CONFIG } from './config.js';
import { input, consumeFlip, initInput } from './input.js';
import { loadLevel } from './level.js';
import { drawScene } from './renderer.js';

const canvas = document.getElementById('game');
canvas.width = CONFIG.WIDTH;
canvas.height = CONFIG.HEIGHT;

const ctx = canvas.getContext('2d');
const level = loadLevel();
const T = CONFIG.TILE;
const speed = 200; // pixels per second

// Temporary movement until M4 (no collision yet)
const player = { x: level.start.x, y: level.start.y };
let onCeiling = false;
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  const direction = Number(input.right) - Number(input.left);
  player.x += direction * speed * dt;
  player.x = Math.max(T, Math.min(level.width - 2 * T, player.x));

  if (consumeFlip()) onCeiling = !onCeiling;
  player.y = onCeiling ? T : level.height - 2 * T;

  const cameraX = Math.max(0, Math.min(
    level.width - CONFIG.WIDTH,
    player.x + T / 2 - CONFIG.WIDTH / 2
  ));

  drawScene(ctx, level, cameraX, player);
  requestAnimationFrame(frame);
}

initInput();
requestAnimationFrame(frame);
