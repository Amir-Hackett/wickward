// The pack along the bottom: eight numbered slots, each with what it holds.
import { PACK_SIZE } from '../core/tuning.js';
import { PALETTE } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { label } from './ui-kit.js';
import { foldParts } from '../gear/gear-stats.js';

export const PACK_SLOT = 54;

export function packSlotBox(i) {
  const total = PACK_SIZE * (PACK_SLOT + 6) - 6;
  return { x: 640 - total / 2 + i * (PACK_SLOT + 6) + 80, y: 720 - 28 - PACK_SLOT - 4, w: PACK_SLOT, h: PACK_SLOT };
}

export function drawPackBar(ctx, state) {
  const h = state.hero;
  const first = packSlotBox(0);
  label(ctx, 'PACK', first.x - 10, first.y + 20, 13, PALETTE.textDim, 'right', '800');
  label(ctx, `${h.pack.length}/${PACK_SIZE}`, first.x - 10, first.y + 40, 15, PALETTE.text, 'right', '700');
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
    label(ctx, String(i + 1), b.x + 6, b.y + 15, 13, PALETTE.textDim, 'left', '700');
    const item = h.pack[i];
    if (!item) continue;
    drawItemIcon(ctx, item, b.x + b.w / 2, b.y + b.h / 2 - 1, 28);
    label(ctx, packCaption(item), b.x + b.w / 2, b.y + b.h - 5, 12, PALETTE.gold, 'center', '800');
  }
}

/** The one number that says what a carried thing does. */
export function packCaption(item) {
  if (item.slot === 'use') return { tallow: '+30', flash: '16 all', sparewick: '+6 max' }[item.key];
  const s = foldParts({ dmg: 0, guard: 0, draughtGuard: 0, radius: 0, kindle: 0, mothWard: 0, flareDrainMul: 1, sparkDmg: 0, knockMul: 1, shadeSear: 0, sparkCostMul: 1 }, item.parts);
  if (item.slot === 'wick') return `${s.dmg} dmg`;
  if (item.slot === 'coat') return `${Math.round(s.guard * 100)}% grd`;
  if (item.slot === 'chimney') return `${Math.round(Math.min(0.9, s.draughtGuard) * 100)}% dr`;
  if (s.guard) return `${Math.round(s.guard * 100)}% grd`;
  if (s.sparkDmg) return `+${s.sparkDmg} spk`;
  // Multipliers fold as products (0.75 × 0.6), so they are shown rounded, as short as a slot allows.
  if (s.flareDrainMul < 1) return `−${Math.round((1 - s.flareDrainMul) * 100)}% flr`;
  return `${s.knockMul.toFixed(1)}× knk`;
}
