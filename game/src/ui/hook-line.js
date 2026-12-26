// The one line the whole game rests on, across the top of the screen.
import { PALETTE, SERIF } from '../render/palette.js';

export const HOOK_LINE = 'Your flame is your life, your light and your blade. Burn bright to fight, burn low to last.';

export function drawHookLine(ctx) {
  ctx.fillStyle = 'rgba(10,5,12,0.72)';
  ctx.fillRect(0, 0, 1280, 30);
  ctx.fillStyle = 'rgba(255,211,107,0.25)';
  ctx.fillRect(0, 30, 1280, 1);
  ctx.font = `italic 600 19px ${SERIF}`;
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText(`WICKWARD  —  ${HOOK_LINE}`, 640, 21);
}
