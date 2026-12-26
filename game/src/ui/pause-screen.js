// Paused: the dungeon holds still and the controls are shown again.
import { PALETTE, SERIF } from '../render/palette.js';
import { CONTROLS } from './help-line.js';
import { plate, label } from './ui-kit.js';

export function drawPauseScreen(ctx) {
  ctx.fillStyle = 'rgba(8,4,10,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  plate(ctx, 330, 170, 620, 400, 0.9);
  label(ctx, 'Paused', 640, 220, 36, PALETTE.gold, 'center', 'italic 700', SERIF);
  CONTROLS.forEach(([key, what], i) => {
    label(ctx, key, 600, 262 + i * 27, 16, PALETTE.gold, 'right', '800');
    label(ctx, what, 618, 262 + i * 27, 16, PALETTE.text, 'left', '600');
  });
  label(ctx, 'Esc or P to carry on  ·  the flame does not burn while paused', 640, 548, 17, PALETTE.textDim, 'center');
}
