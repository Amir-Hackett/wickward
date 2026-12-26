// What Wick wears, each piece with the numbers it puts into the fight.
import { PALETTE } from '../render/palette.js';
import { drawItemIcon } from '../render/item-icons.js';
import { plate, label } from './ui-kit.js';

export function wornLine(slot, s) {
  if (slot === 'wick') return `${s.dmg.toFixed(0)} dmg · ${s.reach}px · ${s.arc}° · ${s.swing.toFixed(2)}s`;
  if (slot === 'coat') return `guard ${Math.round(s.guard * 100)}%`;
  if (slot === 'chimney') return `draught guard ${Math.round(Math.min(0.9, s.draughtGuard) * 100)}%`;
  return '';
}

export function drawWornGear(ctx, state) {
  const h = state.hero;
  const s = state.stats;
  const x = 16;
  const y = 720 - 28 - 122;
  plate(ctx, x, y, 330, 122);
  label(ctx, 'WORN', x + 12, y + 20, 13, PALETTE.textDim, 'left', '800');
  const slots = ['wick', 'coat', 'chimney', 'charm'];
  slots.forEach((slot, i) => {
    const item = h.worn[slot];
    const ry = y + 30 + i * 23;
    if (item) drawItemIcon(ctx, item, x + 22, ry + 9, 20);
    label(ctx, item ? item.short : `no ${slot}`, x + 40, ry + 15, 15, item ? PALETTE.text : PALETTE.textDim, 'left', '700');
    label(ctx, item ? wornLine(slot, s) : '', x + 318, ry + 15, 13, PALETTE.gold, 'right', '600');
  });
}
