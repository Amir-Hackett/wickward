// Names over loot Wick can reach, with the key to take it, and the prompt for whatever is at hand.
import { dist } from '../core/geometry.js';
import { PALETTE } from '../render/palette.js';
import { label } from './ui-kit.js';

export function drawLootLabels(ctx, state, cam) {
  const h = state.hero;
  for (const l of state.loot) {
    if (l.item.slot === 'drip') continue;
    const d = dist(l.x, l.y, h.x, h.y);
    if (d > state.heroRadius * 1.1 || !state.floor.seen[Math.floor(l.y / 32) * state.floor.w + Math.floor(l.x / 32)]) continue;
    const near = d < 44;
    label(ctx, near ? `E  ${l.item.name}` : l.item.short, l.x - cam.x, l.y - cam.y - 22, near ? 13 : 11, near ? PALETTE.gold : PALETTE.text, 'center', '700');
  }
  if (state.prompt) label(ctx, state.prompt.text, state.prompt.x - cam.x, state.prompt.y - cam.y - 10, 16, '#ffb3a0', 'center', '800');
}
