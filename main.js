import { CONFIG } from './config.js';

const canvas = document.getElementById('game');
canvas.width = CONFIG.WIDTH;
canvas.height = CONFIG.HEIGHT;

const ctx = canvas.getContext('2d');

// Temporary test square
const size = CONFIG.TILE;
ctx.fillStyle = '#ffff00';
ctx.fillRect(
  (CONFIG.WIDTH - size) / 2,
  (CONFIG.HEIGHT - size) / 2,
  size,
  size
);
