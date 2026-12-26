// The end of a descent, over the room it ended in: the story of this run, floor by floor.
import { LAST_FLOOR } from '../core/tuning.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { resultsStory } from '../run/results-story.js';
import { plate, label } from './ui-kit.js';

export function drawResultsScreen(ctx, state) {
  const story = resultsStory(state);
  ctx.fillStyle = 'rgba(8,4,10,0.35)';
  ctx.fillRect(0, 0, 1280, 720);
  const x = 250;
  const y = 150;
  const w = 780;
  plate(ctx, x, y, w, 420, 0.9);
  label(ctx, state.log.won ? 'The Last Wick is lit' : 'Wick is snuffed out', 640, y + 48, 36, state.log.won ? PALETTE.gold : PALETTE.bad, 'center', 'italic 700', SERIF);
  label(ctx, story.headline, 640, y + 82, 17, PALETTE.text, 'center', '600');
  for (let n = 1; n <= LAST_FLOOR; n++) {
    const f = story.floors.find((e) => e.n === n);
    const bx = x + 40 + (n - 1) * 118;
    const by = y + 108;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(bx, by, 104, 58);
    if (f) {
      ctx.fillStyle = 'rgba(255,190,90,0.75)';
      ctx.fillRect(bx, by + 58 - (58 * f.entered) / f.rooms, 104, (58 * f.entered) / f.rooms);
    }
    label(ctx, `Floor ${n}`, bx + 52, by + 24, 16, f ? PALETTE.gold : PALETTE.textDim, 'center', '800');
    label(ctx, f ? `${f.entered}/${f.rooms} rooms` : 'never seen', bx + 52, by + 46, 14, f ? PALETTE.text : PALETTE.textDim, 'center', '700');
  }
  story.lines.forEach((line, i) => label(ctx, line, x + 40, y + 206 + i * 30, 16, i === 3 ? PALETTE.gold : PALETTE.text, 'left', '600'));
  label(ctx, `Enter or click: a new descent from a new seed  ·  R: seed ${state.seed} again`, 640, y + 400, 15, PALETTE.textDim, 'center');
}
