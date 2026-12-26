// The marks a moment leaves: damage numbers that rise and fade, hit sparks, bursts, soot puffs,
// door gusts and room banners.
import { SERIF, SANS, PALETTE } from './palette.js';
import { clearY } from './clear-of-bodies.js';

export function drawFx(ctx, state, cam) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const fx of state.fx) {
    const p = fx.t / fx.life;
    const x = (fx.x ?? 0) - cam.x;
    const y = (fx.y ?? 0) - cam.y;
    if (fx.type === 'number') {
      ctx.font = `bold ${fx.big ? 26 : 21}px ${SANS}`;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(20,8,10,0.85)';
      ctx.globalAlpha = 1 - p * p;
      ctx.strokeText(fx.text, x, y - p * 30);
      ctx.fillStyle = fx.color;
      ctx.fillText(fx.text, x, y - p * 30);
    } else if (fx.type === 'text') {
      ctx.font = `bold 17px ${SANS}`;
      ctx.globalAlpha = 1 - p;
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(20,8,10,0.85)';
      const ty = clearY(state, fx.x ?? 0, (fx.y ?? 0) - p * 18, ctx.measureText(fx.text).width + 8, 18) - cam.y;
      ctx.strokeText(fx.text, x, ty);
      ctx.fillStyle = fx.color;
      ctx.fillText(fx.text, x, ty);
    } else if (fx.type === 'hit') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,230,170,${1 - p})`;
      ctx.lineWidth = 3;
      for (let i = -2; i <= 2; i++) {
        const a = fx.angle + i * 0.4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * 6, y + Math.sin(a) * 6);
        ctx.lineTo(x + Math.cos(a) * (12 + p * 18), y + Math.sin(a) * (12 + p * 18));
        ctx.stroke();
      }
      ctx.globalCompositeOperation = 'source-over';
    } else if (fx.type === 'burst') {
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = `rgba(255,220,150,${1 - p})`;
      ctx.lineWidth = 6 * (1 - p) + 1;
      ctx.beginPath();
      ctx.arc(x, y, fx.r * (0.3 + p * 0.7), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    } else if (fx.type === 'puff') {
      ctx.fillStyle = `rgba(30,22,28,${0.6 * (1 - p)})`;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(x + Math.cos(i * 1.3) * fx.r * p, y + Math.sin(i * 1.3) * fx.r * p - p * 10, fx.r * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (fx.type === 'gust') {
      ctx.strokeStyle = `rgba(180,230,255,${0.7 * (1 - p)})`;
      ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        const a = fx.angle + i * 0.25;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * (10 + p * 50), y + Math.sin(a) * (10 + p * 50));
        ctx.lineTo(x + Math.cos(a) * (40 + p * 70), y + Math.sin(a) * (40 + p * 70));
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

/** Room and floor names, in screen space under the hook line. */
export function drawBanners(ctx, state) {
  ctx.save();
  ctx.textAlign = 'center';
  for (const fx of state.fx) {
    if (fx.type !== 'banner') continue;
    const p = fx.t / fx.life;
    ctx.globalAlpha = Math.min(1, (1 - p) * 3, fx.t * 4);
    ctx.font = `italic 30px ${SERIF}`;
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(10,5,10,0.8)';
    ctx.strokeText(fx.text, 640, 72);
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(fx.text, 640, 72);
  }
  ctx.restore();
}
