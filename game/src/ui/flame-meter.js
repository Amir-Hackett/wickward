// Wick's life, shown as what it is: the flame, its number, and what that flame buys right now:
// the reach of the light and the edge of the blade.
import { PALETTE, SANS } from '../render/palette.js';
import { bladeEdge } from '../flame/flame-is-life.js';
import { flareDamageMul, FLARE } from '../flame/flare.js';
import { RELIGHT_PER_SECOND } from '../flame/light-a-sconce.js';
import { isGuttering } from '../flame/guttering.js';
import { flareAccount } from '../flame/flare-ledger.js';
import { plate, label } from './ui-kit.js';

/** The flame's state word, right-aligned, its type stepped down until it fits beside the count. */
function status(ctx, text, x, y, room, color) {
  let size = 15;
  for (; size > 10; size--) {
    ctx.font = `800 ${size}px ${SANS}`;
    if (ctx.measureText(text).width <= room) break;
  }
  label(ctx, text, x, y, size, color, 'right', '800');
}

export function drawFlameMeter(ctx, state) {
  const h = state.hero;
  const x = 16;
  const y = 40;
  plate(ctx, x, y, 344, 84);
  const share = h.flame / h.maxFlame;
  ctx.fillStyle = PALETTE.wax;
  ctx.fillRect(x + 16, y + 34, 16, 34);
  ctx.fillStyle = h.flaring ? '#fff0b8' : PALETTE.flame;
  ctx.beginPath();
  ctx.ellipse(x + 24, y + 24, 5 + share * 4, 8 + share * 9, 0, 0, Math.PI * 2);
  ctx.fill();
  label(ctx, 'FLAME', x + 46, y + 26, 15, PALETTE.textDim);
  const count = `${Math.ceil(h.flame)} / ${h.maxFlame}`;
  label(ctx, count, x + 106, y + 27, 21, isGuttering(h) ? PALETTE.bad : PALETTE.text, 'left', '700');
  const room = x + 330 - (x + 106 + ctx.measureText(count).width) - 10;
  if (h.flaring) status(ctx, `FLARING −${(FLARE.drainPerSecond * state.stats.flareDrainMul).toFixed(1)}/s`, x + 330, y + 26, room, '#fff0b8');
  else if (h.relighting) status(ctx, `RELIGHT +${RELIGHT_PER_SECOND}/s`, x + 330, y + 26, room, PALETTE.good);
  else if (isGuttering(h)) status(ctx, 'GUTTERING', x + 330, y + 26, room, PALETTE.bad);
  const bx = x + 46;
  const bw = 284;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(bx, y + 35, bw, 14);
  const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  grad.addColorStop(0, PALETTE.flameEdge);
  grad.addColorStop(1, PALETTE.flameCore);
  ctx.fillStyle = grad;
  ctx.fillRect(bx, y + 35, bw * share, 14);
  // What the last flare took is left on the bar as a red ghost, so the bar is seen to have shortened.
  const a = flareAccount(state);
  if (a && a.flameFrom > h.flame) {
    const from = Math.min(1, a.flameFrom / h.maxFlame);
    ctx.fillStyle = 'rgba(255,80,60,0.75)';
    ctx.fillRect(bx + bw * share, y + 35, bw * (from - share), 14);
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.fillRect(bx + bw * from - 1, y + 33, 2, 18);
  }
  const edge = bladeEdge(h) * flareDamageMul(h);
  label(ctx, `light ${Math.round(state.heroRadius)}px   ·   blade ×${edge.toFixed(2)}   ·   ${h.drippings} drippings`, bx, y + 70, 15, PALETTE.textDim);
}
