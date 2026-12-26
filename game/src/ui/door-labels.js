// Every closed door in view says what it promises: the room behind, its foes and loot, and the flame
// the draught or the seal will take. Drawn over the door in the world, nearest doors first.
import { TILE, ZOOM } from '../core/tuning.js';
import { hudBoxes, underPanel } from './hud-boxes.js';
import { doorPromise, promiseWords } from '../doors/door-promise.js';
import { SANS } from '../render/palette.js';

/** No more than this many doors speak at once, so the room stays readable. */
const MOST_LABELS = 3;
/** Type sizes in world units; the world is drawn at ZOOM, so on screen they are twice this. */
const TITLE_PX = 10;
const LINE_PX = 8.5;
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
    ctx.font = `700 ${LINE_PX}px ${SANS}`;
    const lineW = ctx.measureText(line).width;
    ctx.font = `800 ${TITLE_PX}px ${SANS}`;
    const w = Math.max(lineW, ctx.measureText(title).width) + 12;
    // A door whose words would sit under a panel keeps quiet rather than print across it.
    if (underPanel(boxes, o.x * ZOOM, (o.y - 32) * ZOOM, w * ZOOM, 32 * ZOOM)) { ctx.restore(); continue; }
    const bx = o.x - w / 2;
    const by = o.y - 32;
    ctx.fillStyle = 'rgba(16,8,18,0.82)';
    ctx.strokeStyle = p.sealed ? 'rgba(255,110,120,0.9)' : 'rgba(255,214,140,0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, w, 28, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(o.x - 3, by + 28);
    ctx.lineTo(o.x, by + 32);
    ctx.lineTo(o.x + 3, by + 28);
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.fillStyle = p.sealed ? '#ffb0b8' : '#ffe2a0';
    ctx.font = `800 ${TITLE_PX}px ${SANS}`;
    ctx.fillText(title, o.x, by + 12);
    ctx.fillStyle = '#f6e7c8';
    ctx.font = `700 ${LINE_PX}px ${SANS}`;
    ctx.fillText(line, o.x, by + 24);
    ctx.restore();
  }
}
