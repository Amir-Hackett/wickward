// The pack along the bottom: eight numbered slots, each with what it holds.
import { PACK_SIZE } from '../core/tuning.js';
import { PALETTE } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { label } from './ui-kit.js';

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
    if (item) drawItemIcon(ctx, item, b.x + b.w / 2, b.y + b.h / 2 + 3, 32);
  }
}
