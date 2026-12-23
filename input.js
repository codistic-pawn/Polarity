let flipQueued = false;

export function consumeFlip() {
  const queued = flipQueued;
  flipQueued = false;
  return queued;
}

export function initInput() {
  window.addEventListener('pointerdown', (event) => {
    // The restart button (added later) must not flip
    if (event.target.closest('#btn-restart')) return;
    event.preventDefault();
    flipQueued = true;
  });

  window.addEventListener('contextmenu', (event) => event.preventDefault());
}
