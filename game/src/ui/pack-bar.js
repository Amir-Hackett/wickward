// The pack along the bottom: eight numbered slots, each with what it holds.
import { PACK_SIZE } from '../core/tuning.js';
import { PALETTE } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { label } from './ui-kit.js';
import { foldParts } from '../gear/gear-stats.js';

export const PACK_SLOT = 42;

/** The slots sit at the right end of the low band, beside what is worn. */
export function packSlotBox(i) {
  const total = PACK_SIZE * (PACK_SLOT + 4) - 4;
  return { x: 1264 - 6 - total + i * (PACK_SLOT + 4), y: 645, w: PACK_SLOT, h: PACK_SLOT };
}

export function drawPackBar(ctx, state) {
  const h = state.hero;
  const first = packSlotBox(0);
  label(ctx, 'PACK', first.x - 10, first.y + 17, 12, PALETTE.textDim, 'right', '800');
  label(ctx, `${h.pack.length}/${PACK_SIZE}`, first.x - 10, first.y + 35, 14, PALETTE.text, 'right', '700');
  for (let i = 0; i < PACK_SIZE; i++) {
    const b = packSlotBox(i);
    const picked = state.packOpen && state.packPick === i;
    ctx.fillStyle = picked ? 'rgba(255,200,120,0.25)' : 'rgba(18,10,20,0.8)';
    ctx.strokeStyle = picked ? PALETTE.gold : PALETTE.panelEdge;
    ctx.lineWidth = picked ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 7);
    ctx.fill();
    ctx.stroke();
    label(ctx, String(i + 1), b.x + 4, b.y + 12, 10, PALETTE.textDim, 'left', '700');
    const item = h.pack[i];
    if (!item) continue;
    drawItemIcon(ctx, item, b.x + b.w / 2, b.y + b.h / 2 - 3, 22);
    label(ctx, packCaption(item), b.x + b.w / 2, b.y + b.h - 4, 10, PALETTE.gold, 'center', '800');
  }
}

/** The one number that says what a carried thing does. */
export function packCaption(item) {
  if (item.slot === 'use') return { tallow: '+30', flash: '16 all', sparewick: '+6 max' }[item.key];
  const s = foldParts({ dmg: 0, reach: 0, swingMul: 1, guard: 0, draughtGuard: 0, radius: 0, kindle: 0, mothWard: 0, flareDrainMul: 1, sparkDmg: 0, knockMul: 1, shadeSear: 0, sparkCostMul: 1 }, item.parts);
  if (item.slot === 'wick') return `${s.dmg} dmg`;
  if (item.slot === 'coat') return `${Math.round(s.guard * 100)}% grd`;
  if (item.slot === 'chimney') return `${Math.round(Math.min(0.9, s.draughtGuard) * 100)}% dr`;
  if (s.guard) return `${Math.round(s.guard * 100)}% grd`;
  if (s.sparkDmg) return `+${s.sparkDmg} spk`;
  // Multipliers fold as products (0.75 × 0.6), so they are shown rounded, as short as a slot allows.
  if (s.flareDrainMul < 1) return `−${Math.round((1 - s.flareDrainMul) * 100)}% flr`;
  if (s.reach) return `+${s.reach} rch`;
  if (s.swingMul < 1) return `−${Math.round((1 - s.swingMul) * 100)}% swg`;
  return `${s.knockMul.toFixed(1)}× knk`;
}
