// The Wax Register, open over the room (R): every monster drawn large in its own art, lit if this run
// has met it and dark if not, with how many were felled; then, in big type, how many of the room
// kinds, gear forms, waxes, quirks, consumables, boons and traps this run found, of the game's true
// totals.
import { readRegister } from '../run/register.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { drawMonsterArt } from '../render/draw-monsters.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { label } from './ui-kit.js';

export const REGISTER_PANEL = { x: 96, y: 34, w: 1088, h: 652 };

/** A monster as the art expects one, standing still. */
const sitter = (kind, i) => ({ kind, id: i, x: 0, y: 0, half: MONSTER_KINDS[kind].half, hp: 1, maxHp: 1, state: 'hunt', timer: 0, windup: 1, awake: true, vx: 0, vy: 0, hurt: 0, cool: 1, attack: null });

/** Monster cells: six to a row, each big enough that its creature reads at a quarter of the size. */
export const CELL = { w: 168, h: 136, gap: 4, perRow: 6 };

function monsterCell(ctx, e, i, x, y, t) {
  const def = MONSTER_KINDS[e.key];
  const { w, h } = CELL;
  // A met monster stands in a pool of warm light; one not yet met is a shape in a dark niche.
  if (e.found) {
    const pool = ctx.createRadialGradient(x + w / 2, y + h * 0.42, 6, x + w / 2, y + h * 0.42, w * 0.62);
    pool.addColorStop(0, 'rgba(255,206,120,0.75)');
    pool.addColorStop(1, 'rgba(255,150,80,0.12)');
    ctx.fillStyle = pool;
  } else ctx.fillStyle = 'rgba(10,4,14,0.5)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.translate(x + w / 2, y + h * 0.42);
  const k = Math.min(3.4, 46 / def.half);
  ctx.scale(k, k);
  if (!e.found) ctx.filter = 'brightness(0.12) saturate(0)';
  drawMonsterArt(ctx, sitter(e.key, i), t, 0);
  ctx.restore();
  const name = def.name.replace(/^The /, '');
  label(ctx, e.found ? name : '? ? ?', x + w / 2, y + h - 22, 15, e.found ? (def.boss ? PALETTE.gold : PALETTE.text) : PALETTE.textDim, 'center', '800');
  if (e.found) label(ctx, `${e.count} felled`, x + w / 2, y + h - 6, 13, e.count ? PALETTE.good : PALETTE.textDim, 'center', '800');
}

/** One section's count, in type big enough to read at a quarter of the size. */
function tallyTile(ctx, sec, x, y, w, h) {
  const all = sec.found === sec.total;
  ctx.fillStyle = sec.found ? 'rgba(255,206,120,0.2)' : 'rgba(0,0,0,0.35)';
  ctx.strokeStyle = all ? PALETTE.gold : 'rgba(255,214,140,0.5)';
  ctx.lineWidth = all ? 2.5 : 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  label(ctx, `${sec.found}/${sec.total}`, x + w / 2, y + 44, 36, sec.found ? '#ffe08a' : PALETTE.textDim, 'center', '800');
  label(ctx, sec.title.toLowerCase(), x + w / 2, y + h - 14, 15, PALETTE.text, 'center', '700');
}

export function drawRegisterScreen(ctx, state) {
  const r = readRegister(state);
  const { x, y, w, h } = REGISTER_PANEL;
  // A warm plum page edged in gold, lit from the top, so the register reads as a book held to the light.
  const page = ctx.createLinearGradient(0, y, 0, y + h);
  page.addColorStop(0, 'rgba(92,48,82,0.93)');
  page.addColorStop(1, 'rgba(48,24,52,0.93)');
  ctx.fillStyle = page;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,214,120,0.85)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  label(ctx, 'The Wax Register', x + 20, y + 40, 32, PALETTE.gold, 'left', 'italic 700', SERIF);
  const mons = r.sections[0];
  const felled = mons.entries.reduce((a, e) => a + e.count, 0);
  label(ctx, `${mons.found} of ${mons.total} monsters met · ${felled} felled`, x + w - 20, y + 40, 26, PALETTE.text, 'right', '800');
  const gridW = CELL.perRow * (CELL.w + CELL.gap) - CELL.gap;
  const gx = x + (w - gridW) / 2;
  mons.entries.forEach((e, i) => monsterCell(ctx, e, i, gx + (i % CELL.perRow) * (CELL.w + CELL.gap), y + 58 + Math.floor(i / CELL.perRow) * (CELL.h + CELL.gap), state.time));
  // The last cell of the grid, left by seventeen monsters in eighteen places, holds the run's total.
  const lx = gx + 5 * (CELL.w + CELL.gap);
  const ly = y + 58 + 2 * (CELL.h + CELL.gap);
  label(ctx, `${r.found}/${r.total}`, lx + CELL.w / 2, ly + 66, 44, '#ffe08a', 'center', '800');
  label(ctx, 'found this run', lx + CELL.w / 2, ly + 96, 15, PALETTE.text, 'center', '700');
  const rest = r.sections.slice(1);
  const tw = (gridW - (rest.length - 1) * 8) / rest.length;
  rest.forEach((sec, i) => tallyTile(ctx, sec, gx + i * (tw + 8), y + 490, tw, 84));
  label(ctx, `floors ${r.floors.found} of ${r.floors.total} · ${r.forgeable.total} forgeable pieces of gear, ${r.forgeable.reachable} of them from parts found`, x + 20, y + h - 18, 15, PALETTE.text, 'left', '700');
  label(ctx, 'R close', x + w - 20, y + h - 18, 13, PALETTE.textDim, 'right', '600');
}
