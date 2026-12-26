// Traps on the floor: a vent is an iron grate breathing pale blue, a drip is a wax stain under a
// bead of hot wax, a soot puff is a blackened flue mouth, an ember grate glows over its coals. While a trap winds up its ring is marked and fills, like a monster's strike.
import { TRAP_KINDS } from '../traps/trap-kinds.js';

/** Each kind marks its ring in its own colour: cold blue, wax amber, soot grey, ember red. */
const MARK_RGB = { vent: '160,228,255', drip: '255,185,80', soot: '170,160,170', ember: '255,110,60' };

function seenAt(f, x, y) {
  return f.seen[Math.floor(y / 32) * f.w + Math.floor(x / 32)];
}

export function drawTrapBeds(ctx, state, cam) {
  const f = state.floor;
  for (const t of f.traps) {
    if (!seenAt(f, t.x, t.y)) continue;
    const x = t.x - cam.x;
    const y = t.y - cam.y;
    if (t.kind === 'vent') {
      ctx.fillStyle = '#1a1e26';
      ctx.fillRect(x - 13, y - 9, 26, 18);
      ctx.strokeStyle = '#5a6a7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 13, y - 9, 26, 18);
      for (let i = -8; i <= 8; i += 5) {
        ctx.beginPath();
        ctx.moveTo(x + i, y - 8);
        ctx.lineTo(x + i, y + 8);
        ctx.stroke();
      }
    } else if (t.kind === 'soot') {
      // A round flue mouth, blackened, with soot smeared out around it.
      ctx.fillStyle = 'rgba(20,16,18,0.55)';
      ctx.beginPath();
      ctx.ellipse(x, y + 1, 17, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#121014';
      ctx.strokeStyle = '#4a4248';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(x, y, 10, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (t.kind === 'ember') {
      // A square grate over coals that glow brighter as it winds up.
      const heat = t.arming ? 1 : 0.55 + 0.15 * Math.sin(state.time * 5 + t.x);
      ctx.fillStyle = `rgba(255,${Math.round(90 + 60 * heat)},40,${heat})`;
      ctx.fillRect(x - 11, y - 8, 22, 16);
      ctx.strokeStyle = '#2a1a14';
      ctx.lineWidth = 3;
      ctx.strokeRect(x - 11, y - 8, 22, 16);
      for (let i = -5; i <= 5; i += 5) {
        ctx.beginPath();
        ctx.moveTo(x + i, y - 8);
        ctx.lineTo(x + i, y + 8);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = 'rgba(240,200,140,0.55)';
      ctx.beginPath();
      ctx.ellipse(x, y + 2, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();
      // The bead hangs above its stain and sags as the drip winds up.
      ctx.fillStyle = '#ffd890';
      ctx.beginPath();
      ctx.arc(x, y - 22 + (t.arming ? 6 : 0), 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawTrapMarks(ctx, state, cam) {
  const f = state.floor;
  ctx.save();
  for (const t of f.traps) {
    if (!seenAt(f, t.x, t.y)) continue;
    const kind = TRAP_KINDS[t.kind];
    const x = t.x - cam.x;
    const y = t.y - cam.y;
    const c = MARK_RGB[t.kind] ?? MARK_RGB.drip;
    if (t.arming) {
      const p = 1 - Math.max(0, t.timer) / kind.windup;
      ctx.beginPath();
      ctx.arc(x, y, kind.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c},${0.08 + p * 0.24})`;
      ctx.fill();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = `rgba(${c},0.85)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (t.fired > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.arc(x, y, kind.r * (1.2 - t.fired), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c},${t.fired * 1.6})`;
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.restore();
}
