// The forecast before the blow: a small panel that says, for each thing Wick can do now, how hard it
// hits, how many of the foes it reaches it would fell, and what it costs in flame and in light.
import { forecastBlows } from '../combat/blow-forecast.js';
import { dist } from '../core/geometry.js';
import { PALETTE } from '../render/palette.js';
import { plate, label } from './ui-kit.js';

const KEYS = { cut: 'click', flare: 'shift+click', spark: 'right' };
const NAMES = { cut: 'Cut', flare: 'Flared cut', spark: 'Spark' };

/** One option's cost in words: free, or flame burned and the light it is worth. */
export function costWords(o) {
  if (o.cost <= 0) return o.gain > 0 ? `+${Math.round(o.gain)} flame` : 'free';
  return `−${o.cost.toFixed(1)} flame · −${Math.abs(Math.round(o.light))}px light`;
}

/** The panel shows while something awake is near enough to fight. */
export const FORECAST_NEAR = 300;

export function drawForecastPanel(ctx, state) {
  const h = state.hero;
  if (!state.monsters.some((m) => !m.dead && m.awake && dist(m.x, m.y, h.x, h.y) < FORECAST_NEAR)) return;
  const rows = forecastBlows(state);
  const x = 16;
  const y = 444;
  const w = 330;
  plate(ctx, x, y, w, 116, 0.82);
  label(ctx, 'NEXT BLOW', x + 12, y + 20, 13, PALETTE.gold, 'left', '800');
  label(ctx, 'dmg · fells · costs', x + w - 12, y + 20, 12, PALETTE.textDim, 'right', '700');
  rows.forEach((o, i) => {
    const ry = y + 44 + i * 26;
    const dim = !o.usable;
    const best = o.fells > 0 && o.fells === Math.max(...rows.map((r) => r.fells));
    label(ctx, NAMES[o.name], x + 12, ry, 15, dim ? PALETTE.textDim : best ? '#ffe08a' : PALETTE.text, 'left', '800');
    label(ctx, KEYS[o.name], x + 12, ry + 11, 9, PALETTE.textDim, 'left', '600');
    label(ctx, `${o.dmg}`, x + 128, ry, 15, PALETTE.text, 'right', '800');
    label(ctx, `${o.fells}/${o.reach}`, x + 170, ry, 15, o.fells > 0 ? PALETTE.good : PALETTE.textDim, 'right', '800');
    label(ctx, costWords(o), x + w - 12, ry, 12, o.cost > 0 ? '#ffb07a' : PALETTE.good, 'right', '700');
  });
}
