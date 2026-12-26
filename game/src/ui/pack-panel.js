// The open pack: every slot by name, and for the one picked, what wearing it would change in the
// fight, number by number, against what is worn now.
import { PACK_SIZE } from '../core/tuning.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { compareGear } from '../gear/gear-compare.js';
import { CONSUMABLES } from '../gear/consumables.js';
import { plate, label } from './ui-kit.js';

export const PACK_PANEL = { x: 806, y: 334, w: 458, h: 296 };
const ROW = 17;

export function drawPackPanel(ctx, state) {
  const h = state.hero;
  const { x, y, w, h: ph } = PACK_PANEL;
  plate(ctx, x, y, w, ph, 0.9);
  label(ctx, 'The pack', x + 16, y + 30, 24, PALETTE.gold, 'left', 'italic 700', SERIF);
  label(ctx, 'W/S pick · E wear or use · X drop · Tab close', x + w - 16, y + 28, 13, PALETTE.textDim, 'right', '600');
  for (let i = 0; i < PACK_SIZE; i++) {
    const item = h.pack[i];
    const ry = y + 42 + i * ROW;
    if (state.packPick === i) {
      ctx.fillStyle = 'rgba(255,200,120,0.18)';
      ctx.fillRect(x + 8, ry, w - 16, ROW);
    }
    label(ctx, `${i + 1}`, x + 20, ry + 15, 14, PALETTE.textDim, 'left', '700');
    if (item) {
      drawItemIcon(ctx, item, x + 46, ry + 9, 16);
      label(ctx, item.name, x + 60, ry + 15, 15, state.packPick === i ? PALETTE.gold : PALETTE.text, 'left', '700');
    }
  }
  const picked = h.pack[state.packPick];
  const cy = y + 42 + PACK_SIZE * ROW + 8;
  if (!picked) return;
  if (picked.slot === 'use') {
    label(ctx, `${picked.name}: ${CONSUMABLES[picked.key].text}`, x + 16, cy + 18, 16, PALETTE.text);
    return;
  }
  const worn = h.worn[picked.slot];
  label(ctx, `If worn instead of ${worn ? worn.short : `no ${picked.slot}`}:`, x + 16, cy + 12, 15, PALETTE.textDim, 'left', '700');
  const rows = compareGear(h, picked);
  rows.slice(0, 5).forEach((r, i) => {
    const ry = cy + 32 + i * 19;
    label(ctx, r.label, x + 24, ry, 16, PALETTE.text, 'left', '600');
    label(ctx, r.now, x + 300, ry, 16, PALETTE.textDim, 'right', '700');
    label(ctx, '→', x + 322, ry, 16, PALETTE.textDim, 'center', '700');
    label(ctx, r.then, x + 384, ry, 17, r.better ? PALETTE.good : PALETTE.bad, 'right', '800');
  });
  if (rows.length === 0) label(ctx, 'no change to the fight', x + 24, cy + 36, 15, PALETTE.textDim);
}
