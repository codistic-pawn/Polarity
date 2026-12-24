export const CONFIG = Object.freeze({
  WIDTH: 360,
  HEIGHT: 640,
  TILE: 40,

  STRIP: 270,          // floor and roof thickness
  PLAYER_SIZE: 40,
  PLAYER_X: 40,       // player stays here
  GRAVITY: 4500,      // pixels per second squared

  BASE_SPEED: 200,    // pixels per second at 1x
  SPEED_STEPS: [
    { score: 0, multiplier: 1 },
    { score: 50, multiplier: 1.67 },
    { score: 100, multiplier: 2.33 },
    { score: 150, multiplier: 3 }
  ],
  SCORE_INTERVAL: 0.5, // seconds per point

  SPIKE_HEIGHT: 20,
  MIN_SPIKE_GAP: 0.4   // seconds between spikes
});
