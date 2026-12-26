// What Wick wears, each piece with the numbers it puts into the fight.
import { PALETTE, SANS } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { plate, label } from './ui-kit.js';

export function wornLine(slot, s) {
  if (slot === 'wick') return `${s.dmg.toFixed(0)} dmg · ${s.reach}px · ${s.arc}° · ${s.swing.toFixed(2)}s`;
  if (slot === 'coat') return `guard ${Math.round(s.guard * 100)}%`;
  if (slot === 'chimney') return `draught guard ${Math.round(Math.min(0.9, s.draughtGuard) * 100)}%`;
  return '';
}

/** The low band along the bottom that holds what is worn (left) and the pack (right). */
export const BAND = { x: 16, y: 642, w: 1248, h: 48 };

export function drawWornGear(ctx, state) {
  const h = state.hero;
  const s = state.stats;
  plate(ctx, BAND.x, BAND.y, BAND.w, BAND.h, 0.8);
  let x = BAND.x + 12;
  label(ctx, 'WORN', x, BAND.y + 29, 12, PALETTE.textDim, 'left', '800');
  x += 50;
  for (const slot of ['wick', 'coat', 'chimney', 'charm']) {
    const item = h.worn[slot];
    const name = item ? item.short : `no ${slot}`;
    const nums = item ? wornLine(slot, s) || 'charm' : '';
    ctx.font = `700 14px ${SANS}`;
    const nameW = ctx.measureText(name).width;
    ctx.font = `600 12px ${SANS}`;
    const w = Math.max(nameW, ctx.measureText(nums).width);
    if (item) drawItemIcon(ctx, item, x + 11, BAND.y + 24, 22);
    label(ctx, name, x + 28, BAND.y + 21, 14, item ? PALETTE.text : PALETTE.textDim, 'left', '700');
    label(ctx, nums, x + 28, BAND.y + 38, 12, PALETTE.gold, 'left', '600');
    x += 28 + w + 22;
  }
}
