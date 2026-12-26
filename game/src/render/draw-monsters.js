// Every monster Wick has in sight, each in its own art, flashing white when cut, with a thin life bar
// once hurt.
import { drawMothling } from './monster-art/draw-mothling.js';
import { drawWaxling } from './monster-art/draw-waxling.js';
import { drawSootCrawler } from './monster-art/draw-soot-crawler.js';
import { drawShade } from './monster-art/draw-shade.js';
import { drawWisp } from './monster-art/draw-wisp.js';
import { drawBell } from './monster-art/draw-bell.js';
import { drawTallowRat } from './monster-art/draw-tallow-rat.js';
import { drawWickSpider } from './monster-art/draw-wick-spider.js';
import { drawTallowBrute } from './monster-art/draw-tallow-brute.js';
import { drawCinderImp } from './monster-art/draw-cinder-imp.js';
import { drawSmokeWraith } from './monster-art/draw-smoke-wraith.js';
import { drawMothQueen } from './monster-art/draw-moth-queen.js';
import { drawCisternMaw } from './monster-art/draw-cistern-maw.js';
import { drawCurator } from './monster-art/draw-curator.js';
import { drawGaleWarden } from './monster-art/draw-gale-warden.js';
import { drawKilnHeart } from './monster-art/draw-kiln-heart.js';
import { drawBelfryBat } from './monster-art/draw-belfry-bat.js';
import { drawWaxGargoyle } from './monster-art/draw-wax-gargoyle.js';
import { drawWickLeech } from './monster-art/draw-wick-leech.js';
import { MONSTER_KINDS } from '../monsters/bestiary.js';

/** Monster art is drawn larger than its body, so a silhouette reads at a glance; a guardian larger
 *  still, so it towers three and four times Wick's size. */
const ART_SCALE = 1.75;
const GUARDIAN_SCALE = 2.1;
export const artScale = (m) => (MONSTER_KINDS[m.kind].boss && m.kind !== 'hollowbell' ? GUARDIAN_SCALE : ART_SCALE);

/** Each kind's art, given the monster, the time and how far its wind-up has come (0 to 1). */
const ART = {
  tallowrat: (ctx, m, t, w) => drawTallowRat(ctx, m, 0, 0, w),
  wickspider: (ctx, m, t, w) => drawWickSpider(ctx, m, 0, 0, t, w),
  tallowbrute: (ctx, m, t, w) => drawTallowBrute(ctx, m, 0, 0, w),
  cinderimp: (ctx, m, t, w) => drawCinderImp(ctx, m, 0, 0, t, w),
  smokewraith: (ctx, m, t, w) => drawSmokeWraith(ctx, m, 0, 0, t, w),
  mothqueen: (ctx, m, t, w) => drawMothQueen(ctx, m, 0, 0, t, w),
  cisternmaw: (ctx, m, t, w) => drawCisternMaw(ctx, m, 0, 0, t, w),
  curator: (ctx, m, t, w) => drawCurator(ctx, m, 0, 0, t, w),
  galewarden: (ctx, m, t, w) => drawGaleWarden(ctx, m, 0, 0, t, w),
  kilnheart: (ctx, m, t, w) => drawKilnHeart(ctx, m, 0, 0, t, w),
  belfrybat: (ctx, m, t, w) => drawBelfryBat(ctx, m, 0, -4, t, w),
  gargoyle: (ctx, m, t, w) => drawWaxGargoyle(ctx, m, 0, 0, t, w),
  wickleech: (ctx, m, t) => drawWickLeech(ctx, m, 0, 0, t),
};

/** One monster's art at the origin, at its body's own scale: used in the world and in the register. */
export function drawMonsterArt(ctx, m, t, w) {
  if (m.kind === 'mothling') drawMothling(ctx, m, 0, -6, t);
  else if (m.kind === 'waxling') drawWaxling(ctx, m, 0, 0, w);
  else if (m.kind === 'sootcrawler') drawSootCrawler(ctx, m, 0, 0, t);
  else if (m.kind === 'shade') drawShade(ctx, m, 0, 0, t);
  else if (m.kind === 'wisp') drawWisp(ctx, m, 0, 0, t);
  else if (m.kind === 'snuffer') drawBell(ctx, m, 0, 0, 1, w, false);
  else if (m.kind === 'hollowbell') drawBell(ctx, m, 0, 0, 2.2, w, true);
  else ART[m.kind](ctx, m, t, w);
}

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
    if (x < -60 || y < -60 || x > 1340 || y > 780 || m.dead) continue;
    // A contact shadow as wide as the art, so every monster stands on the floor.
    const k = artScale(m);
    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(x, y + m.half * 0.5 * k, m.half * 0.75 * k, m.half * 0.3 * k, 0, 0, Math.PI * 2);
    ctx.fill();
    const w = windShare(m);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    drawMonsterArt(ctx, m, t, w);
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
