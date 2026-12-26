// Keys held and keys just pressed, by physical key code, so WASD sits under the same fingers on any
// keyboard layout. Keys that would scroll the page are kept for the game.
const SWALLOW = new Set(['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

export function makeKeyboard(target) {
  const down = new Set();
  const pressed = [];
  target.addEventListener('keydown', (e) => {
    if (SWALLOW.has(e.code)) e.preventDefault();
    if (!e.repeat) pressed.push(e.code);
    down.add(e.code);
  });
  target.addEventListener('keyup', (e) => down.delete(e.code));
  target.addEventListener('blur', () => down.clear());
  return { down, takePressed: () => pressed.splice(0) };
}
