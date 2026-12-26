// Turns keys and the pointer into one step's orders for Wick: where to walk, where to aim, and
// whether to cut, spark, flare, take or use.
import { NO_INPUT } from '../run/game-step.js';
import { ZOOM } from '../core/tuning.js';

const DIGITS = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8'];

export function playInput(kb, mouse, cam, pressed, clicks) {
  const d = kb.down;
  const input = { ...NO_INPUT };
  input.moveX = (d.has('KeyD') || d.has('ArrowRight') ? 1 : 0) - (d.has('KeyA') || d.has('ArrowLeft') ? 1 : 0);
  input.moveY = (d.has('KeyS') || d.has('ArrowDown') ? 1 : 0) - (d.has('KeyW') || d.has('ArrowUp') ? 1 : 0);
  input.aimX = mouse.x / ZOOM + cam.x;
  input.aimY = mouse.y / ZOOM + cam.y;
  input.swing = mouse.left || d.has('KeyJ') || clicks.some((c) => c.button === 0);
  input.spark = mouse.right || d.has('KeyK') || clicks.some((c) => c.button === 2);
  input.flare = d.has('ShiftLeft') || d.has('ShiftRight') || d.has('Space');
  input.interact = pressed.includes('KeyE');
  for (let i = 0; i < DIGITS.length; i++) if (pressed.includes(DIGITS[i])) input.useSlot = i;
  return input;
}

export const digitPressed = (pressed) => DIGITS.findIndex((k) => pressed.includes(k));
