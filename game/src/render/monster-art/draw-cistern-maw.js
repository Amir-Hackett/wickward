// The Cistern Maw: a great sea-green heap of cold tallow with a wide toothed mouth that gapes as it
// drinks in for a jet, and drips of wax running down its flanks.
import { brightEyes } from './bright-eyes.js';

export function drawCisternMaw(ctx, m, x, y, t, wind) {
  ctx.fillStyle = '#4fae96';
  ctx.strokeStyle = '#0e2a24';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 16);
  ctx.quadraticCurveTo(x - 34, y - 22, x, y - 28 - wind * 4);
  ctx.quadraticCurveTo(x + 34, y - 22, x + 30, y + 16);
  ctx.quadraticCurveTo(x, y + 24, x - 30, y + 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7fd6bc';
  ctx.beginPath();
  ctx.ellipse(x - 12, y - 16, 8, 5, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2f7a68';
  for (const dx of [-24, -8, 14, 26]) ctx.fillRect(x + dx, y + 4 + Math.sin(t * 2 + dx) * 2, 4, 12);
  // The mouth opens wider the nearer the jet is to coming.
  const gape = 5 + wind * 10;
  ctx.fillStyle = '#1a0a10';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 16, gape, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff6dc';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 4.5 - 2, y + 2 - gape + 1);
    ctx.lineTo(x + i * 4.5 + 2, y + 2 - gape + 1);
    ctx.lineTo(x + i * 4.5, y + 2 - gape + 6);
    ctx.fill();
  }
  brightEyes(ctx, x, y - 14, 9, 4, '#e6ff8a');
}
