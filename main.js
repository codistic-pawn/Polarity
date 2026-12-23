import { CONFIG } from './config.js';
import { consumeFlip, initInput } from './input.js';
import { createGame } from './game.js';

const canvas = document.getElementById('game');
canvas.width = CONFIG.WIDTH;
canvas.height = CONFIG.HEIGHT;

const game = createGame(canvas.getContext('2d'));
let lastTime = performance.now();

function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  game.update(dt, consumeFlip());
  game.draw();
  requestAnimationFrame(frame);
}

initInput();
requestAnimationFrame(frame);
