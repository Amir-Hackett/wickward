// A wick spider: a round green-black body on eight bent legs, a pale thread above it, and a cluster of
// lime eyes that swell as it draws up web.
import { brightEyes } from './bright-eyes.js';

export function drawWickSpider(ctx, m, x, y, t, draw) {
  ctx.strokeStyle = 'rgba(230,240,220,0.5)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y - 8);
  ctx.lineTo(x, y - 40);
  ctx.stroke();
  ctx.strokeStyle = '#1d2a14';
  ctx.lineWidth = 2.2;
  // Four legs a side, each bent at the knee and twitching a little.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const a = -0.9 + i * 0.6 + Math.sin(t * 12 + i) * 0.08;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + side * Math.cos(a) * 12, y + Math.sin(a) * 10 - 4);
      ctx.lineTo(x + side * Math.cos(a) * 18, y + Math.sin(a) * 14 + 4);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#3d5a24';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 9, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5f8a34';
  ctx.beginPath();
  ctx.arc(x, y - 6, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8ff7a';
  ctx.fillRect(x - 2, y + 2, 4, 6);
  brightEyes(ctx, x, y - 7, 2.6, 1.8 + draw * 1.2, '#c8ff6a');
}
