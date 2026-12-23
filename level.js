import { CONFIG } from './config.js';

const SPIKE_UNIT = 40;    // width of one spike group
const FIRST_SPIKE_DELAY = 200;
const GAP_VARIATION = 0.6; // extra seconds, random

export function createLevel() {
  const spikes = [];

  function addSpike(x) {
    const count = Math.random() < 0.3 ? 2 : 1;
    spikes.push({
      x,
      width: count * SPIKE_UNIT,
      pointsUp: Math.random() < 0.5
    });
  }

  function reset() {
    spikes.length = 0;
    addSpike(CONFIG.WIDTH + FIRST_SPIKE_DELAY);
  }

  function update(distance, speed) {
    spikes.forEach((spike) => { spike.x -= distance; });

    while (spikes.length && spikes[0].x + spikes[0].width < 0) {
      spikes.shift();
    }

    const last = spikes[spikes.length - 1];
    if (!last || last.x < CONFIG.WIDTH) {
      const seconds = CONFIG.MIN_SPIKE_GAP + Math.random() * GAP_VARIATION;
      const from = last ? last.x + last.width : CONFIG.WIDTH;
      addSpike(Math.max(CONFIG.WIDTH, from + seconds * speed));
    }
  }

  reset();
  return { spikes, reset, update };
}
