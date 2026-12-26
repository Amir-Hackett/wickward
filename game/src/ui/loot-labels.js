// Names over loot Wick can reach, with the key to take it, and the prompt for whatever is at hand.
import { dist } from '../core/geometry.js';
import { PALETTE } from '../render/palette.js';
import { label } from './ui-kit.js';
import { clearY } from '../render/clear-of-bodies.js';
import { hudBoxes, underPanel } from './hud-boxes.js';
import { ZOOM } from '../core/tuning.js';

export function drawLootLabels(ctx, state, cam) {
  const h = state.hero;
  // Names already set this frame, so two pieces lying close never print over each other, and the
  // damage numbers in the air, which a name steps clear of.
  const placed = state.fx
    .filter((fx) => fx.type === 'number')
    .map((fx) => ({ x0: fx.x - 18, x1: fx.x + 18, y0: fx.y - 30 - (fx.t / fx.life) * 30, y1: fx.y + 4 }));
  const boxes = hudBoxes(state);
  for (const l of state.loot) {
    if (l.item.slot === 'drip') continue;
    const d = dist(l.x, l.y, h.x, h.y);
    if (d > state.heroRadius * 1.1 || !state.floor.seen[Math.floor(l.y / 32) * state.floor.w + Math.floor(l.x / 32)]) continue;
    const near = d < 44;
    const text = near ? `E  ${l.item.name}` : l.item.short;
    // The name lifts clear of any monster standing over the piece, so neither hides the other.
    const y = clearY(state, l.x, l.y - 22, text.length * (near ? 7 : 6), 14, placed);
    // A name that would fall under a panel is left unsaid; the piece's glow still shows where it lies.
    if (underPanel(boxes, (l.x - cam.x) * ZOOM, (y - cam.y - 12) * ZOOM, text.length * (near ? 7 : 6) * ZOOM, 16 * ZOOM)) continue;
    label(ctx, text, l.x - cam.x, y - cam.y, near ? 13 : 11, near ? PALETTE.gold : PALETTE.text, 'center', '700');
  }
  if (state.prompt) label(ctx, state.prompt.text, state.prompt.x - cam.x, state.prompt.y - cam.y - 10, 16, '#ffb3a0', 'center', '800');
}
