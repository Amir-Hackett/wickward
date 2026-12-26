// The end of a descent, over the room it ended in: the story of this run, floor by floor.
import { LAST_FLOOR } from '../core/tuning.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { resultsStory } from '../run/results-story.js';
import { plate, label } from './ui-kit.js';

/** The title and floor row sit high, the tally low, and the room the run ended in shows between. */
const TOP = 40;
const TALLY_Y = 452;

export function drawResultsScreen(ctx, state) {
  const story = resultsStory(state);
  const shade = ctx.createLinearGradient(0, 0, 0, 720);
  shade.addColorStop(0, 'rgba(8,4,10,0.85)');
  shade.addColorStop(0.36, 'rgba(8,4,10,0.25)');
  shade.addColorStop(0.58, 'rgba(8,4,10,0.15)');
  shade.addColorStop(0.64, 'rgba(8,4,10,0.6)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 1280, 720);
  const x = 150;
  const w = 980;
  label(ctx, state.log.won ? 'The Last Wick is lit' : 'Wick is snuffed out', 640, TOP + 62, 64, state.log.won ? PALETTE.gold : PALETTE.bad, 'center', 'italic 700', SERIF);
  label(ctx, story.headline, 640, TOP + 102, 22, PALETTE.text, 'center', '700');
  plate(ctx, x, TALLY_Y, w, 250, 0.9);
  for (let n = 1; n <= LAST_FLOOR; n++) {
    const f = story.floors.find((e) => e.n === n);
    const bx = 640 - 3 * 150 + (n - 1) * 150 + 8;
    const by = TOP + 124;
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(bx, by, 134, 62);
    if (f) {
      ctx.fillStyle = 'rgba(255,190,90,0.75)';
      ctx.fillRect(bx, by + 62 - (62 * f.entered) / f.rooms, 134, (62 * f.entered) / f.rooms);
    }
    label(ctx, `Floor ${n}`, bx + 67, by + 26, 20, f ? '#fff2c8' : PALETTE.textDim, 'center', '800');
    label(ctx, f ? `${f.entered}/${f.rooms} rooms` : 'never seen', bx + 67, by + 50, 16, f ? PALETTE.text : PALETTE.textDim, 'center', '700');
  }
  story.lines.forEach((line, i) => label(ctx, line, x + 36, TALLY_Y + 38 + i * 31, 19, i === 3 ? PALETTE.gold : PALETTE.text, 'left', '600'));
  label(ctx, `Enter or click: a new descent from a new seed  ·  R: seed ${state.seed} again`, 640, TALLY_Y + 234, 15, PALETTE.textDim, 'center');
}
