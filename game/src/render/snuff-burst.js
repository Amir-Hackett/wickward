// A snuffed foe does not simply vanish: for a moment its own shape tips over, sinks and fades in a
// gold flash while embers fly out of it, so the blow that felled it is seen landing.
import { drawMonsterArt, artScale } from './draw-monsters.js';

export const SNUFF_BURST = { life: 0.7, embers: 10, tilt: 0.9, sink: 10, emberReach: 2.6 };

export function drawSnuffBursts(ctx, state, cam) {
  for (const fx of state.fx) {
    if (fx.type !== 'snuff') continue;
    const p = fx.t / fx.life;
    const m = fx.body;
    const x = fx.x - cam.x;
    const y = fx.y - cam.y;
    const side = m.x >= state.hero.x ? 1 : -1;
    // The shape, tipping away from Wick, sinking and shrinking as it goes.
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - p * 1.1);
    ctx.translate(x, y + p * SNUFF_BURST.sink);
    ctx.rotate(side * p * SNUFF_BURST.tilt);
    const s = artScale(m) * (1 - p * 0.45);
    ctx.scale(s, s);
    drawMonsterArt(ctx, m, state.time ?? 0, 0);
    ctx.restore();
    // A gold flash over where it stood, and embers flying out.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const r = m.half * artScale(m);
    const flash = ctx.createRadialGradient(x, y, 0, x, y, r * (1 + p));
    flash.addColorStop(0, `rgba(255,220,140,${0.75 * (1 - p)})`);
    flash.addColorStop(1, 'rgba(255,140,40,0)');
    ctx.fillStyle = flash;
    ctx.beginPath();
    ctx.arc(x, y, r * (1 + p), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = `rgba(255,200,110,${1 - p})`;
    for (let i = 0; i < SNUFF_BURST.embers; i++) {
      const a = (i / SNUFF_BURST.embers) * Math.PI * 2 + m.half;
      const d = r * (0.6 + p * SNUFF_BURST.emberReach);
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d - p * 14, 2.6 * (1 - p * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
