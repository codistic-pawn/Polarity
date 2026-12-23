import { CONFIG } from './config.js';

const COLORS = {
  platform: '#5b8db8',
  spike: '#ff4d4d',
  player: '#ffff00',
  score: '#f5f5f5'
};

const TOOTH = 20; // width of one triangle

function drawSpike(ctx, spike) {
  const { WIDTH, HEIGHT, STRIP, SPIKE_HEIGHT } = CONFIG;
  if (spike.x > WIDTH) return;

  const baseY = spike.pointsUp ? HEIGHT - STRIP : STRIP;
  const tipY = spike.pointsUp
    ? baseY - SPIKE_HEIGHT
    : baseY + SPIKE_HEIGHT;

  ctx.beginPath();
  for (let left = spike.x; left < spike.x + spike.width; left += TOOTH) {
    ctx.moveTo(left, baseY);
    ctx.lineTo(left + TOOTH / 2, tipY);
    ctx.lineTo(left + TOOTH, baseY);
  }
  ctx.fill();
}

function formatScore(value) {
  return String(value).padStart(5, '0');
}

export function drawScene(ctx, { player, spikes, score, best }) {
  const { WIDTH, HEIGHT, STRIP, PLAYER_SIZE } = CONFIG;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = COLORS.platform;
  ctx.fillRect(0, 0, WIDTH, STRIP);
  ctx.fillRect(0, HEIGHT - STRIP, WIDTH, STRIP);

  ctx.fillStyle = COLORS.spike;
  spikes.forEach((spike) => drawSpike(ctx, spike));

  ctx.fillStyle = COLORS.player;
  ctx.fillRect(player.x, player.y, PLAYER_SIZE, PLAYER_SIZE);

  ctx.fillStyle = COLORS.score;
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'top';
  ctx.fillText('HI ' + formatScore(best), WIDTH - 12, 44);
  ctx.fillText(formatScore(score), WIDTH - 12, 66);
}
