// Every closed door in view says what it promises: the room behind, its foes and loot, and the flame
// the draught or the seal will take. Drawn over the door in the world, nearest doors first.
import { TILE, ZOOM } from '../core/tuning.js';
import { hudBoxes, underPanel } from './hud-boxes.js';
import { doorPromise, promiseWords } from '../doors/door-promise.js';
import { SANS } from '../render/palette.js';

/** No more than this many doors speak at once, so the room stays readable. */
const MOST_LABELS = 4;
const VIEW_W = 640;
const VIEW_H = 360;

export function drawDoorLabels(ctx, state, cam) {
  const f = state.floor;
  const h = state.hero;
  const doors = f.doors
    .filter((d) => !d.open && f.seen[d.ty * f.w + d.tx])
    .map((d) => ({ d, x: (d.tx + 0.5) * TILE - cam.x, y: d.ty * TILE - cam.y }))
    .filter((o) => o.x > 40 && o.x < VIEW_W - 40 && o.y > 40 && o.y < VIEW_H - 30)
    .sort((a, b) => Math.hypot(a.x + cam.x - h.x, a.y + cam.y - h.y) - Math.hypot(b.x + cam.x - h.x, b.y + cam.y - h.y))
    .slice(0, MOST_LABELS);
  const boxes = hudBoxes(state);
  for (const o of doors) {
    const p = doorPromise(state, o.d);
    if (!p) continue;
    const { title, line } = promiseWords(p);
    ctx.save();
    ctx.font = `700 7px ${SANS}`;
    const w = Math.max(ctx.measureText(line).width, ctx.measureText(title).width * 1.2) + 10;
    // A door whose words would sit under a panel keeps quiet rather than print across it.
    if (underPanel(boxes, o.x * ZOOM, (o.y - 26) * ZOOM, w * ZOOM, 26 * ZOOM)) { ctx.restore(); continue; }
    const bx = o.x - w / 2;
    const by = o.y - 26;
    ctx.fillStyle = 'rgba(16,8,18,0.82)';
    ctx.strokeStyle = p.sealed ? 'rgba(255,110,120,0.9)' : 'rgba(255,214,140,0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, w, 22, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(o.x - 3, by + 22);
    ctx.lineTo(o.x, by + 26);
    ctx.lineTo(o.x + 3, by + 22);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = p.sealed ? '#ffb0b8' : '#ffe2a0';
    ctx.font = `800 8.5px ${SANS}`;
    ctx.fillText(title, o.x, by + 10);
    ctx.fillStyle = '#f6e7c8';
    ctx.font = `700 7px ${SANS}`;
    ctx.fillText(line, o.x, by + 19);
    ctx.restore();
  }
}
