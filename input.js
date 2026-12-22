export const input = { left: false, right: false };

let flipQueued = false;

export function consumeFlip() {
  const queued = flipQueued;
  flipQueued = false;
  return queued;
}

function bindButton(id, onDown, onUp) {
  const button = document.getElementById(id);
  const pointers = new Set();

  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    const wasIdle = pointers.size === 0;
    pointers.add(event.pointerId);
    if (wasIdle) {
      button.classList.add('pressed');
      onDown();
    }
  });

  const release = (event) => {
    if (!pointers.delete(event.pointerId)) return;
    if (pointers.size === 0) {
      button.classList.remove('pressed');
      onUp();
    }
  };

  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  button.addEventListener('contextmenu', (event) => event.preventDefault());
}

export function initInput() {
  bindButton('btn-left',
    () => { input.left = true; },
    () => { input.left = false; });

  bindButton('btn-right',
    () => { input.right = true; },
    () => { input.right = false; });

  bindButton('btn-flip',
    () => { flipQueued = true; },
    () => {});
}
