// Wick's life, shown as what it is: the flame, its number, and what that flame buys right now:
// the reach of the light and the edge of the blade.
import { PALETTE } from '../render/palette.js';
import { bladeEdge } from '../flame/flame-is-life.js';
import { flareDamageMul, FLARE } from '../flame/flare.js';
import { RELIGHT_PER_SECOND } from '../flame/light-a-sconce.js';
import { isGuttering } from '../flame/guttering.js';
import { plate, label } from './ui-kit.js';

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
  label(ctx, `${Math.ceil(h.flame)} / ${h.maxFlame}`, x + 106, y + 27, 21, isGuttering(h) ? PALETTE.bad : PALETTE.text, 'left', '700');
  if (h.flaring) label(ctx, `FLARING −${(FLARE.drainPerSecond * state.stats.flareDrainMul).toFixed(1)}/s`, x + 330, y + 26, 15, '#fff0b8', 'right', '800');
  // Short enough to sit clear of a three-figure flame count.
  else if (h.relighting) label(ctx, `RELIGHT +${RELIGHT_PER_SECOND}/s`, x + 330, y + 26, 15, PALETTE.good, 'right', '800');
  else if (isGuttering(h)) label(ctx, 'GUTTERING', x + 330, y + 26, 15, PALETTE.bad, 'right', '800');
  const bx = x + 46;
  const bw = 284;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(bx, y + 35, bw, 14);
  const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
  grad.addColorStop(0, PALETTE.flameEdge);
  grad.addColorStop(1, PALETTE.flameCore);
  ctx.fillStyle = grad;
  ctx.fillRect(bx, y + 35, bw * share, 14);
  const edge = bladeEdge(h) * flareDamageMul(h);
  label(ctx, `light ${Math.round(state.heroRadius)}px   ·   blade ×${edge.toFixed(2)}   ·   ${h.drippings} drippings`, bx, y + 70, 15, PALETTE.textDim);
}
