// The Wax Register, open over the room (R): every monster drawn in its own art, lit if this run has
// met it and dark if not, with how many were felled; then every room kind, gear form, wax, quirk,
// consumable, boon and trap, with the run's finds against the game's true totals.
import { readRegister } from '../run/register.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { ROOM_KINDS } from '../rooms/room-kinds.js';
import { GEAR_SLOTS } from '../gear/forge-gear.js';
import { WAX_MATERIALS } from '../gear/wax-materials.js';
import { QUIRKS } from '../gear/quirks.js';
import { CONSUMABLES } from '../gear/consumables.js';
import { SHRINE_BOONS } from '../shrine/shrine-boons.js';
import { TRAP_KINDS } from '../traps/trap-kinds.js';
import { drawMonsterArt } from '../render/draw-monsters.js';
import { PALETTE, SERIF } from '../render/palette.js';
import { label } from './ui-kit.js';

const BASE_NAMES = Object.fromEntries(Object.values(GEAR_SLOTS).flat().map((b) => [b.key, b.name]));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const NAMES = {
  rooms: (k) => ROOM_KINDS[k].label,
  bases: (k) => BASE_NAMES[k],
  waxes: (k) => WAX_MATERIALS.find((w) => w.key === k).name,
  quirks: (k) => (k === 'none' ? 'Plain' : cap(QUIRKS.find((q) => q.key === k).suffix)),
  uses: (k) => CONSUMABLES[k].name,
  boons: (k) => SHRINE_BOONS.find((b) => b.key === k).name,
  traps: (k) => cap(TRAP_KINDS[k].name.replace(/^an? /, '')),
};

export const REGISTER_PANEL = { x: 96, y: 34, w: 1088, h: 652 };

/** A monster as the art expects one, standing still. */
const sitter = (kind, i) => ({ kind, id: i, x: 0, y: 0, half: MONSTER_KINDS[kind].half, hp: 1, maxHp: 1, state: 'hunt', timer: 0, windup: 1, awake: true, vx: 0, vy: 0, hurt: 0, cool: 1, attack: null });

function monsterCell(ctx, e, i, x, y, t) {
  const def = MONSTER_KINDS[e.key];
  // A met monster stands in a pool of warm light; one not yet met is a shape in a dark niche.
  if (e.found) {
    const pool = ctx.createRadialGradient(x + 56, y + 50, 4, x + 56, y + 50, 70);
    pool.addColorStop(0, 'rgba(255,200,120,0.45)');
    pool.addColorStop(1, 'rgba(255,170,90,0.08)');
    ctx.fillStyle = pool;
  } else ctx.fillStyle = 'rgba(10,4,14,0.5)';
  ctx.beginPath();
  ctx.roundRect(x, y, 112, 96, 6);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.translate(x + 56, y + 46);
  const k = Math.min(2.4, 30 / def.half);
  ctx.scale(k, k);
  if (!e.found) ctx.filter = 'brightness(0.12) saturate(0)';
  drawMonsterArt(ctx, sitter(e.key, i), t, 0);
  ctx.restore();
  const name = def.name.replace(/^The /, '');
  label(ctx, e.found ? name : '? ? ?', x + 56, y + 80, 11, e.found ? (def.boss ? PALETTE.gold : PALETTE.text) : PALETTE.textDim, 'center', '800');
  if (e.found) label(ctx, `${e.count} felled`, x + 56, y + 92, 10, e.count ? PALETTE.good : PALETTE.textDim, 'center', '700');
}

function chipRow(ctx, sec, x, y, w) {
  label(ctx, `${sec.title}`, x, y, 15, PALETTE.gold, 'left', '800');
  label(ctx, `${sec.found} / ${sec.total}`, x + w, y, 15, PALETTE.text, 'right', '800');
  let cx = x;
  let cy = y + 9;
  for (const e of sec.entries) {
    const text = `${NAMES[sec.id](e.key)}${sec.id === 'rooms' && e.count > 1 ? ` ×${e.count}` : ''}`;
    ctx.font = `700 11px sans-serif`;
    const cw = ctx.measureText(text).width + 14;
    if (cx + cw > x + w) { cx = x; cy += 20; }
    ctx.fillStyle = e.found ? 'rgba(255,214,140,0.22)' : 'rgba(0,0,0,0.4)';
    ctx.strokeStyle = e.found ? 'rgba(255,214,140,0.7)' : 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(cx, cy, cw, 17, 4);
    ctx.fill();
    ctx.stroke();
    label(ctx, text, cx + 7, cy + 13, 11, e.found ? PALETTE.text : 'rgba(200,190,170,0.45)', 'left', '700');
    cx += cw + 5;
  }
  return cy + 17 + 26;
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
  label(ctx, 'The Wax Register', x + 20, y + 36, 30, PALETTE.gold, 'left', 'italic 700', SERIF);
  label(ctx, `this run has found ${r.found} of ${r.total} · floors ${r.floors.found} / ${r.floors.total} · ${r.forgeable.total} forgeable pieces of gear, ${r.forgeable.reachable} of them from parts found`, x + w - 20, y + 32, 14, PALETTE.text, 'right', '700');
  const mons = r.sections[0];
  label(ctx, 'Monsters', x + 20, y + 66, 15, PALETTE.gold, 'left', '800');
  label(ctx, `${mons.found} / ${mons.total} met · ${mons.entries.reduce((a, e) => a + e.count, 0)} felled`, x + w - 20, y + 66, 15, PALETTE.text, 'right', '800');
  mons.entries.forEach((e, i) => monsterCell(ctx, e, i, x + 22 + (i % 9) * 116, y + 76 + Math.floor(i / 9) * 102, state.time));
  let cy = y + 304;
  const colW = (w - 60) / 2;
  const left = [r.sections[1], r.sections[2], r.sections[5]];
  const right = [r.sections[3], r.sections[4], r.sections[6], r.sections[7]];
  let ly = cy;
  for (const sec of left) ly = chipRow(ctx, sec, x + 20, ly, colW);
  let ry = cy;
  for (const sec of right) ry = chipRow(ctx, sec, x + 40 + colW, ry, colW);
  label(ctx, 'R close', x + w - 20, y + h - 14, 12, PALETTE.textDim, 'right', '600');
}
