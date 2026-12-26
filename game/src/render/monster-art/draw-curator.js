// The Gallery Curator: a tall violet figure in a frame-cut cloak, holding up an empty gilt picture
// frame, its face a pale mask with violet eyes; it draws the frame back as it winds up a cut.
import { brightEyes } from './bright-eyes.js';

export function drawCurator(ctx, m, x, y, t, wind) {
  ctx.strokeStyle = '#1a0e2a';
  ctx.lineWidth = 2.5;
  ctx.fillStyle = '#6a3ea8';
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 18);
  ctx.lineTo(x - 12, y - 18);
  ctx.quadraticCurveTo(x, y - 30, x + 12, y - 18);
  ctx.lineTo(x + 20, y + 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#8f62d0';
  ctx.fillRect(x - 2, y - 12, 4, 28);
  ctx.fillStyle = '#f4eadf';
  ctx.beginPath();
  ctx.ellipse(x, y - 20, 8, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  brightEyes(ctx, x, y - 21, 3.5, 2.4, '#c89aff');
  // The frame is drawn back across the body as the cut winds up.
  const fx = x + 22 - wind * 10;
  const fy = y - 10 - wind * 8;
  ctx.strokeStyle = '#f2c65a';
  ctx.lineWidth = 3.5;
  ctx.strokeRect(fx - 9, fy - 11, 18, 22);
  ctx.strokeStyle = '#8a6420';
  ctx.lineWidth = 1;
  ctx.strokeRect(fx - 6, fy - 8, 12, 16);
}
