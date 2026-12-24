
import { CONFIG } from './config.js';

const COLORS = {
  fallback: '#050b18',
  edge: '#1e90ff',
  spike: '#E53950',
  spikeOutline: '#8F1D35',
  score: '#f5f5f5',
  barBackground: '#263447',
  barFill: '#1e90ff',
  loadingText: '#f5f5f5'
};

const TOOTH = 20;
const EDGE = 3;

// Game assets
const character = new Image();
const background = new Image();

function loadImage(image, src) {
  return new Promise((resolve, reject) => {
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Failed to load ' + src));
    image.src = src;

    if (image.complete && image.naturalWidth) {
      resolve(image);
    }
  });
}

export function preloadAssets(onProgress = () => {}) {
  const assets = [
    loadImage(background, './background.jpg'),
    loadImage(character, './character.png')
  ];

  let loaded = 0;

  return Promise.all(
    assets.map(asset =>
      asset.then(result => {
        loaded++;
        onProgress(loaded / assets.length);
        return result;
      })
    )
  );
}

// Loading screen
export function drawLoading(ctx, progress, error = false) {
  const { WIDTH, HEIGHT } = CONFIG;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  if (background.complete && background.naturalWidth) {
    ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);
  } else {
    ctx.fillStyle = COLORS.fallback;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = COLORS.loadingText;
  ctx.font = 'bold 18px monospace';
  ctx.fillText(
    error ? 'LOADING FAILED' : 'PREPARING GAME',
    WIDTH / 2,
    HEIGHT / 2 - 35
  );

  const barWidth = 220;
  const barHeight = 10;
  const barX = (WIDTH - barWidth) / 2;
  const barY = HEIGHT / 2;

  ctx.fillStyle = COLORS.barBackground;
  ctx.fillRect(barX, barY, barWidth, barHeight);

  ctx.fillStyle = COLORS.barFill;
  ctx.fillRect(
    barX,
    barY,
    barWidth * Math.max(0, Math.min(1, progress)),
    barHeight
  );

  ctx.strokeStyle = COLORS.loadingText;
  ctx.lineWidth = 1;
  ctx.strokeRect(barX, barY, barWidth, barHeight);

  if (!error) {
    ctx.font = '12px monospace';
    ctx.fillText(
      Math.floor(progress * 100) + '%',
      WIDTH / 2,
      barY + 28
    );
  }
}

let rotation = 0;
let lastFrameTime = 0;

function renderBackground(ctx) {
  const { WIDTH, HEIGHT, STRIP } = CONFIG;

  ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);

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

  const toothCount = Math.round(spike.width / TOOTH);

  for (let i = 0; i < toothCount; i++) {
    const left = spike.x + i * TOOTH;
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

  // Constant clockwise rotation on both surfaces
  if (player.grounded) {
    rotation += dt * 5;
  }

  const centerX = player.x + size / 2;
  const centerY = player.y + size / 2;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(rotation);

  ctx.drawImage(character, -34, -34, 68, 68);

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
