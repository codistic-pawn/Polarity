
import { CONFIG } from './config.js';
import { consumeFlip, initInput } from './input.js';
import { createGame } from './game.js';
import { preloadAssets, drawLoading } from './renderer.js';

const canvas = document.getElementById('game');
canvas.width = CONFIG.WIDTH;
canvas.height = CONFIG.HEIGHT;

const ctx = canvas.getContext('2d');

let loadingProgress = 0;
let assetsReady = false;
let loadingError = false;
let gameStarted = false;

const loadingStart = performance.now();

// Load all game assets
preloadAssets(progress => {
  loadingProgress = progress;
})
.then(() => {
  assetsReady = true;
})
.catch(() => {
  loadingError = true;
});

// Loading animation
function loadingFrame(now) {
  if (gameStarted) return;

  const elapsed = now - loadingStart;
  const minimumTime = 700;

  let progress = Math.min(loadingProgress, 0.92);

  if (assetsReady && elapsed >= minimumTime) {
    progress = 1;
  }

  drawLoading(ctx, progress, loadingError);

  if (loadingError) return;

  if (assetsReady && elapsed >= minimumTime) {
    startGame();
    return;
  }

  requestAnimationFrame(loadingFrame);
}

function startGame() {
  if (gameStarted) return;

  gameStarted = true;

  initInput();

  const game = createGame(ctx);
  let lastTime = performance.now();

  function frame(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    game.update(dt, consumeFlip());
    game.draw();

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

requestAnimationFrame(loadingFrame);
