// Standing by an unspent forge, Wick is told its price in one line, so the choice can be weighed.
import { dist } from '../core/geometry.js';
import { FORGE, forgePrice } from './wick-forge.js';

/** The price shows from a little further than E can reach, so Wick sees it while walking up. */
const PROMPT_REACH = 70;

export function forgePrompt(state) {
  const h = state.hero;
  for (const g of state.floor.forges) {
    if (g.used || dist(g.x, g.y, h.x, h.y) > PROMPT_REACH) continue;
    state.prompt = { text: `Wick Forge: E to pour, ${forgePrice(state.floor.number)} drippings for max flame +${FORGE.maxFlame}`, x: g.x, y: g.y - 26 };
  }
}
