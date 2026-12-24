
import { CONFIG } from './config.js';

const COLORS = {
  fallback: '#050301',
  edge: '#1e90ff',
  spike: '#E53950',
  spikeOutline: '#8F1D35',
  player: '#ffff00',
  score: '#f5f5f5'
};

const TOOTH = 20;
const EDGE = 3;

// Character sprite
const character = new Image();
character.src = './character.png';

// Background
const background = new Image();
background.src = './background.jpg';

let rotation = 0;
let lastFrameTime = 0;

function renderBackground(ctx) {
  const { WIDTH, HEIGHT, STRIP } = CONFIG;

  if (background.complete && background.naturalWidth) {
    ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
  } else {
    ctx.fillStyle = COLORS.fallback;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  ctx.fillStyle = COLORS.edge;
  ctx.fillRect(0, STRIP - EDGE, WIDTH, EDGE);
  ctx.fillRect(0, HEIGHT - STRIP, WIDTH, EDGE);
}

function drawSpike(ctx, spike) {
  const { WIDTH, HEIGHT, STRIP, SPIKE_HEIGHT } = CONFIG;

  if (spike.x > WIDTH || spike.x + spike.width < 0) return;

  const baseY = spike.pointsUp
    ? HEIGHT - STRIP
    : STRIP;

  const tipY = spike.pointsUp
    ? baseY - SPIKE_HEIGHT
    : baseY + SPIKE_HEIGHT;

  ctx.fillStyle = COLORS.spike;
  ctx.strokeStyle = COLORS.spikeOutline;
  ctx.lineWidth = 1;

  for (
    let left = spike.x;
    left < spike.x + spike.width;
    left += TOOTH
  ) {
    const centerX = left + TOOTH / 2;

    ctx.beginPath();
    ctx.moveTo(left, baseY);
    ctx.lineTo(centerX, tipY);
    ctx.lineTo(left + TOOTH, baseY);
    ctx.closePath();

    ctx.fill();
    ctx.stroke();
  }
}

function drawPlayer(ctx, player) {
  const size = CONFIG.PLAYER_SIZE;

  const now = performance.now();

  if (lastFrameTime === 0) {
    lastFrameTime = now;
  }

  const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
  lastFrameTime = now;

  if (player.grounded) {
    rotation += dt * 5 * player.dir;
  }

  const centerX = player.x + size / 2;
  const centerY = player.y + size / 2;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(rotation);

  if (character.complete && character.naturalWidth) {
    ctx.drawImage(character, -34, -34, 68, 68);
  } else {
    ctx.fillStyle = COLORS.player;
    ctx.fillRect(-size / 2, -size / 2, size, size);
  }

  ctx.restore();
}

function formatScore(value) {
  return String(value).padStart(5, '0');
}

export function drawScene(ctx, { player, spikes, score, best }) {
  const { WIDTH, HEIGHT } = CONFIG;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  renderBackground(ctx);

  spikes.forEach(spike => drawSpike(ctx, spike));

  drawPlayer(ctx, player);

  ctx.fillStyle = COLORS.score;
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';

  ctx.fillText('HI ' + formatScore(best), WIDTH - 12, 44);
  ctx.fillText(formatScore(score), WIDTH - 12, 66);
}
