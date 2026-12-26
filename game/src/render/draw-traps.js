// Traps on the floor: a vent is an iron grate breathing pale blue, a drip is a wax stain under a
// bead of hot wax. While a trap winds up its ring is marked and fills, like a monster's strike.
import { TRAP_KINDS } from '../traps/trap-kinds.js';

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
    const cold = kind.draught;
    if (t.arming) {
      const p = 1 - Math.max(0, t.timer) / kind.windup;
      ctx.beginPath();
      ctx.arc(x, y, kind.r, 0, Math.PI * 2);
      ctx.fillStyle = cold ? `rgba(140,220,255,${0.08 + p * 0.22})` : `rgba(255,170,60,${0.08 + p * 0.25})`;
      ctx.fill();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = cold ? 'rgba(170,235,255,0.85)' : 'rgba(255,190,90,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (t.fired > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.beginPath();
      ctx.arc(x, y, kind.r * (1.2 - t.fired), 0, Math.PI * 2);
      ctx.fillStyle = cold ? `rgba(180,235,255,${t.fired * 1.6})` : `rgba(255,200,110,${t.fired * 1.6})`;
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.restore();
}
