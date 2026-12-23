import { CONFIG } from './config.js';
import { createPlayer, updatePlayer } from './player.js';
import { createLevel } from './level.js';
import { hitsSpike } from './physics.js';
import { drawScene } from './renderer.js';

const BEST_KEY = 'polarity-best';

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // storage blocked: keep playing
  }
}

function speedFor(score) {
  let multiplier = 1;
  CONFIG.SPEED_STEPS.forEach((step) => {
    if (score >= step.score) multiplier = step.multiplier;
  });
  return CONFIG.BASE_SPEED * multiplier;
}

export function createGame(ctx) {
  const overlay = document.getElementById('game-over');
  const restartButton = document.getElementById('btn-restart');
  const level = createLevel();
  let player = createPlayer();
  let elapsed = 0;
  let score = 0;
  let best = loadBest();
  let over = false;

  function restart() {
    player = createPlayer();
    level.reset();
    elapsed = 0;
    score = 0;
    over = false;
    overlay.hidden = true;
  }

  function update(dt, wantsFlip) {
    if (over) return;

    elapsed += dt;
    score = Math.floor(elapsed / CONFIG.SCORE_INTERVAL);
    if (score > best) {
      best = score;
      saveBest(best);
    }

    const speed = speedFor(score);
    updatePlayer(player, wantsFlip, dt);
    level.update(speed * dt, speed);

    if (level.spikes.some((spike) => hitsSpike(player, spike))) {
      over = true;
      overlay.hidden = false;
    }
  }

  function draw() {
    drawScene(ctx, { player, spikes: level.spikes, score, best });
  }

  restartButton.addEventListener('click', restart);

  return { update, draw };
}
