import { CONFIG } from './config.js';

const COLORS = {
  platform: '#5b8db8',
  spike: '#ff4d4d',
  goal: '#01796f',
  player: '#ffff00'
};

function drawSpike(ctx, spike) {
  const T = CONFIG.TILE;
  const baseY = spike.pointsUp ? spike.y + T : spike.y;
  const tipY = spike.y + T / 2;

  ctx.beginPath();
  for (let i = 0; i < 2; i++) {
    const left = spike.x + (i * T) / 2;
    ctx.moveTo(left, baseY);
    ctx.lineTo(left + T / 4, tipY);
    ctx.lineTo(left + T / 2, baseY);
  }
  ctx.fill();
}

export function drawScene(ctx, level, cameraX, player) {
  const T = CONFIG.TILE;
  const firstCol = Math.floor(cameraX / T);
  const lastCol = Math.min(level.cols - 1,
    Math.ceil((cameraX + CONFIG.WIDTH) / T));

  ctx.clearRect(0, 0, CONFIG.WIDTH, CONFIG.HEIGHT);
  ctx.save();
  ctx.translate(-Math.round(cameraX), 0);

  ctx.fillStyle = COLORS.platform;
  for (let row = 0; row < level.rows; row++) {
    for (let col = firstCol; col <= lastCol; col++) {
      if (level.isSolid(col, row)) {
        ctx.fillRect(col * T, row * T, T, T);
      }
    }
  }

  ctx.fillStyle = COLORS.spike;
  level.spikes.forEach((spike) => drawSpike(ctx, spike));

  ctx.fillStyle = COLORS.goal;
  ctx.fillRect(level.goal.x, level.goal.y, level.goal.w, level.goal.h);

  ctx.fillStyle = COLORS.player;
  ctx.fillRect(player.x, player.y, T, T);

  ctx.restore();
}
