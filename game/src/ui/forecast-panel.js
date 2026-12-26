// The forecast before the blow: one slim strip under Wick that says, for each thing it can do now,
// how hard it hits, how many of the foes it reaches it would fell, and what it costs in flame and light.
import { forecastBlows } from '../combat/blow-forecast.js';
import { dist } from '../core/geometry.js';
import { PALETTE, SANS } from '../render/palette.js';
import { cameraFor } from '../render/camera.js';
import { ZOOM } from '../core/tuning.js';
import { plate, label } from './ui-kit.js';

const NAMES = { cut: 'Cut', flare: 'Flared', spark: 'Spark' };

/** One option's cost in words: free, or flame burned and the light it is worth. */
export function costWords(o) {
  if (o.cost <= 0) return o.gain > 0 ? `+${Math.round(o.gain)} flame` : 'free';
  return `−${o.cost.toFixed(1)} flame · −${Math.abs(Math.round(o.light))}px light`;
}

/** The panel shows while something awake is near enough to fight. */
export const FORECAST_NEAR = 300;

/** Short cost words for the strip: free, or the flame it burns and the light that flame is worth. */
export function shortCost(o) {
  if (o.cost <= 0) return o.gain > 0 ? `+${Math.round(o.gain)} flame` : 'free';
  return `−${o.cost.toFixed(1)} flame −${Math.abs(Math.round(o.light))}px`;
}

/** Where the strip sits this frame: just under Wick's feet, kept on screen. */
export function forecastStripBox(state, w) {
  const cam = cameraFor(state);
  const hx = (state.hero.x - cam.x) * ZOOM;
  const hy = (state.hero.y - cam.y) * ZOOM;
  const x = Math.max(16, Math.min(1264 - w, hx - w / 2));
  const y = Math.max(140, Math.min(600, hy + 46));
  return { x, y, w, h: 26 };
}

export function drawForecastPanel(ctx, state) {
  const h = state.hero;
  if (!state.monsters.some((m) => !m.dead && m.awake && dist(m.x, m.y, h.x, h.y) < FORECAST_NEAR)) return;
  const rows = forecastBlows(state);
  const most = Math.max(...rows.map((r) => r.fells));
  // Measure each option's words first, so the strip is exactly as wide as what it says.
  ctx.font = `800 13px ${SANS}`;
  const head = 'NEXT';
  const parts = rows.map((o) => ({ o, name: `${NAMES[o.name]} ${o.dmg}`, fells: `${o.fells}/${o.reach}`, cost: shortCost(o) }));
  const widthOf = (p) => ctx.measureText(`${p.name}  ${p.fells}  ${p.cost}`).width + 22;
  const w = ctx.measureText(head).width + 20 + parts.reduce((s, p) => s + widthOf(p), 0);
  const box = forecastStripBox(state, w);
  plate(ctx, box.x, box.y, box.w, box.h, 0.78);
  let x = box.x + 10;
  const y = box.y + 18;
  label(ctx, head, x, y, 12, PALETTE.gold, 'left', '800');
  x += ctx.measureText(head).width + 12;
  for (const p of parts) {
    const best = p.o.fells > 0 && p.o.fells === most;
    const say = (t, colour) => {
      label(ctx, t, x, y, 13, colour, 'left', '800');
      ctx.font = `800 13px ${SANS}`;
      x += ctx.measureText(`${t}  `).width;
    };
    say(p.name, !p.o.usable ? PALETTE.textDim : best ? '#ffe08a' : PALETTE.text);
    say(p.fells, p.o.fells > 0 ? PALETTE.good : PALETTE.textDim);
    say(p.cost, p.o.cost > 0 ? '#ffb07a' : PALETTE.good);
    x += 8;
  }
}
