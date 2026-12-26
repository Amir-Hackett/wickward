// Sconces on the north walls: an iron bracket and a candle stub, burning or cold.
import { PALETTE } from './palette.js';
import { flicker } from '../light/flicker.js';

export function drawSconces(ctx, state, cam) {
  for (const s of state.floor.sconces) {
    if (!state.floor.seen[s.ty * state.floor.w + s.tx]) continue;
    const x = s.x - cam.x;
    const y = s.y - cam.y;
    ctx.fillStyle = '#2a2224';
    ctx.fillRect(x - 7, y - 4, 14, 4);
    ctx.fillRect(x - 2, y - 10, 4, 8);
    ctx.fillStyle = PALETTE.waxShade;
    ctx.fillRect(x - 4, y - 16, 8, 12);
    if (s.lit) {
      const k = flicker(state.time, s.id);
      ctx.fillStyle = PALETTE.flame;
      ctx.beginPath();
      ctx.ellipse(x, y - 21, 3.5 * k, 6 * k, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PALETTE.flameCore;
      ctx.beginPath();
      ctx.ellipse(x, y - 20, 1.6, 3, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#111';
      ctx.fillRect(x - 0.5, y - 20, 1.5, 4);
    }
  }
}
