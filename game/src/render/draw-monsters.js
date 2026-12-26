// Every monster Wick has in sight, each in its own art, flashing white when cut, with a thin life bar
// once hurt.
import { drawMothling } from './monster-art/draw-mothling.js';
import { drawWaxling } from './monster-art/draw-waxling.js';
import { drawSootCrawler } from './monster-art/draw-soot-crawler.js';
import { drawShade } from './monster-art/draw-shade.js';
import { drawWisp } from './monster-art/draw-wisp.js';
import { drawBell } from './monster-art/draw-bell.js';

/** Monster art is drawn a little larger than its body, so a silhouette reads at a glance. */
const ART_SCALE = 1.3;

function windShare(m) {
  return m.state === 'windup' ? 1 - m.timer / m.windup : 0;
}

export function drawMonsters(ctx, state, cam) {
  const f = state.floor;
  const t = state.time;
  for (const m of state.monsters) {
    const tx = Math.floor(m.x / 32);
    const ty = Math.floor(m.y / 32);
    if (!f.seen[ty * f.w + tx]) continue;
    const x = Math.round(m.x - cam.x);
    const y = Math.round(m.y - cam.y);
    if (x < -60 || y < -60 || x > 1340 || y > 780) continue;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + m.half * 0.8, m.half, m.half * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
    const w = windShare(m);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(ART_SCALE, ART_SCALE);
    if (m.kind === 'mothling') drawMothling(ctx, m, 0, -6, t);
    else if (m.kind === 'waxling') drawWaxling(ctx, m, 0, 0, w);
    else if (m.kind === 'sootcrawler') drawSootCrawler(ctx, m, 0, 0, t);
    else if (m.kind === 'shade') drawShade(ctx, m, 0, 0, t);
    else if (m.kind === 'wisp') drawWisp(ctx, m, 0, 0, t);
    else if (m.kind === 'snuffer') drawBell(ctx, m, 0, 0, 1, w, false);
    else if (m.kind === 'hollowbell') drawBell(ctx, m, 0, 0, 2.2, w, true);
    ctx.restore();
    if (m.hurt > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = `rgba(255,240,200,${m.hurt * 3})`;
      ctx.beginPath();
      ctx.arc(x, y - 2, m.half + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    if (m.hp < m.maxHp) {
      const bw = Math.max(20, m.half * 2.2);
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(x - bw / 2, y - m.half - 16, bw, 4);
      ctx.fillStyle = '#ffb35a';
      ctx.fillRect(x - bw / 2, y - m.half - 16, bw * Math.max(0, m.hp / m.maxHp), 4);
    }
  }
}
