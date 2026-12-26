// The stair shrine over the floor just left: three offers, each with its price, the warm stair down,
// and the cold shaft beside it with its own price.
import { PALETTE, SERIF } from '../render/palette.js';
import { canTake } from '../shrine/stair-shrine.js';
import { COLD_SHAFT, shaftDrippings } from '../shrine/cold-shaft.js';
import { plate, label } from './ui-kit.js';

export function shrineCardBox(i) {
  return { x: 230 + i * 280, y: 300, w: 260, h: 170 };
}

export function drawShrineScreen(ctx, state) {
  ctx.fillStyle = 'rgba(8,4,10,0.6)';
  ctx.fillRect(0, 0, 1280, 720);
  label(ctx, 'The Stair Shrine', 640, 200, 40, PALETTE.gold, 'center', 'italic 700', SERIF);
  label(ctx, `Floor ${state.floor.number} behind you. Flame ${Math.ceil(state.hero.flame)} / ${state.hero.maxFlame}. ${state.hero.drippings} drippings to spend. One offer, or none.`, 640, 240, 18, PALETTE.text, 'center');
  state.shrine.offers.forEach((boon, i) => {
    const b = shrineCardBox(i);
    const ok = canTake(state, boon);
    plate(ctx, b.x, b.y, b.w, b.h, ok ? 0.88 : 0.6);
    label(ctx, `${i + 1}`, b.x + 16, b.y + 30, 22, PALETTE.gold, 'left', '800');
    label(ctx, boon.name, b.x + 40, b.y + 30, 19, ok ? PALETTE.text : PALETTE.textDim, 'left', 'italic 700', SERIF);
    label(ctx, boon.text, b.x + 16, b.y + 80, 15, ok ? PALETTE.text : PALETTE.textDim, 'left', '600');
    const price = boon.price > 0 ? `costs ${boon.price} drippings` : boon.price < 0 ? `pays ${-boon.price} drippings` : 'free';
    label(ctx, price, b.x + 16, b.y + 140, 16, ok ? PALETTE.gold : PALETTE.bad, 'left', '800');
  });
  const b = SHAFT_BOX;
  plate(ctx, b.x, b.y, b.w, b.h, 0.88);
  label(ctx, 'C', b.x + 16, b.y + 30, 22, '#9fdcff', 'left', '800');
  label(ctx, 'Or drop down the Cold Shaft', b.x + 40, b.y + 30, 19, '#cfeaff', 'left', 'italic 700', SERIF);
  label(ctx, `No offer; scrape ${shaftDrippings(state.floor.number)} drippings off its walls. Below: every sconce cold, +${COLD_SHAFT.budget} monster points.`, b.x + 16, b.y + 62, 15, PALETTE.text, 'left', '600');
  label(ctx, 'Press 1, 2 or 3 to take an offer · C for the Cold Shaft · Enter to go down with nothing', 640, 640, 18, PALETTE.textDim, 'center');
}

/** The cold shaft's card, under the three offers. */
export const SHAFT_BOX = { x: 230, y: 492, w: 820, h: 84 };
