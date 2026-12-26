// The trade, said in numbers as it happens: while Wick flares and just after, a caption over the room
// gives what the flare burned, what it felled, and the light and blade that are left; and on the floor
// the old reach of the light is drawn dashed beside the new, so the dark can be seen closing in.
import { flareAccount } from '../flame/flare-ledger.js';
import { PALETTE, SANS } from '../render/palette.js';
import { plate, label } from './ui-kit.js';

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** What the flare felled, by kind, shortest first: "2 Mothlings, a Waxling". */
export function felledWords(felled) {
  const parts = Object.entries(felled).sort((a, b) => b[1] - a[1]).map(([name, n]) => (n === 1 ? `a ${name}` : `${n} ${name}s`));
  return parts.length > 2 ? `${parts.slice(0, 2).join(', ')} and more` : parts.join(', ');
}

/** The caption's two lines, from the ledger alone, so a test can read the same words. */
export function captionLines(a) {
  const head = `${a.live ? `Flaring ${a.seconds.toFixed(1)}s` : 'Flare spent'}: ${Math.round(a.burned)} flame burned → ${a.felledCount > 0 ? `${plural(a.felledCount, 'foe')} felled` : 'nothing felled'}`;
  const tail = `${a.live ? 'at rest: ' : ''}light ${Math.round(a.lightFrom)} → ${Math.round(a.lightTo)} px   ·   blade ×${a.edgeFrom.toFixed(2)} → ×${a.edgeTo.toFixed(2)}`;
  return { head, tail, felled: a.felledCount > 0 ? felledWords(a.felled) : '' };
}

export function drawTradeCaption(ctx, state) {
  const a = flareAccount(state);
  if (!a || (a.live && a.seconds < 0.4)) return;
  const fade = a.live ? 1 : Math.min(1, (4.5 - a.age) / 0.8);
  const { head, tail, felled } = captionLines(a);
  ctx.save();
  ctx.globalAlpha = fade;
  // Between the flame panel on the left and the map on the right.
  const w = 600;
  const cx = 676;
  const x = cx - w / 2;
  const y = 44;
  plate(ctx, x, y, w, felled ? 82 : 62, 0.84);
  ctx.strokeStyle = 'rgba(255,214,120,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, felled ? 82 : 62, 8);
  ctx.stroke();
  label(ctx, head, cx, y + 27, 22, '#ffe08a', 'center', '800', SANS);
  label(ctx, tail, cx, y + 51, 16, PALETTE.text, 'center', '700', SANS);
  if (felled) label(ctx, felled, cx, y + 72, 14, PALETTE.textDim, 'center', '600', SANS);
  ctx.restore();
}

/** In the world: the light's reach before the flare, dashed, and its reach now, with its number. */
export function drawLightRings(ctx, state, cam) {
  const a = flareAccount(state);
  // Only once the flare is out: while it burns the light is wider than either resting reach.
  if (!a || a.live || a.lightFrom - a.lightTo < 4) return;
  const h = state.hero;
  const x = h.x - cam.x;
  const y = h.y - cam.y;
  ctx.save();
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 7]);
  ctx.strokeStyle = 'rgba(255,236,190,0.45)';
  ctx.beginPath();
  ctx.arc(x, y, a.lightFrom, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,170,80,0.85)';
  ctx.beginPath();
  ctx.arc(x, y, a.lightTo, 0, Math.PI * 2);
  ctx.stroke();
  // Low on the right of the ring, clear of the caption above and the forecast on the left.
  const ang = Math.PI * 0.22;
  label(ctx, `light ${Math.round(a.lightTo)}px`, x + Math.cos(ang) * a.lightTo + 6, y + Math.sin(ang) * a.lightTo, 10, '#ffc77a', 'left', '800');
  ctx.restore();
}
