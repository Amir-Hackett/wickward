// A tallow brute: a broad yellow slab of fat with stubby arms, one clutching a snuffer-club that lifts
// back as it winds up its sweep.
import { brightEyes } from './bright-eyes.js';

export function drawTallowBrute(ctx, m, x, y, lift) {
  ctx.strokeStyle = '#3a2a0c';
  ctx.lineWidth = 2;
  ctx.save();
  ctx.translate(x + 14, y - 2);
  // The club swings back over the shoulder as the sweep winds up.
  ctx.rotate(-0.6 - lift * 1.6);
  ctx.fillStyle = '#6a5038';
  ctx.fillRect(-2, -26, 5, 26);
  ctx.fillStyle = '#9a9aa6';
  ctx.beginPath();
  ctx.moveTo(-7, -26);
  ctx.lineTo(8, -26);
  ctx.lineTo(0, -38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#e8c35a';
  ctx.beginPath();
  ctx.moveTo(x - 16, y + 10);
  ctx.quadraticCurveTo(x - 18, y - 16, x, y - 20);
  ctx.quadraticCurveTo(x + 18, y - 16, x + 16, y + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c9a03e';
  ctx.fillRect(x - 12, y + 2, 24, 4);
  ctx.fillStyle = '#fff0b0';
  ctx.fillRect(x - 10, y - 14, 5, 8);
  ctx.strokeStyle = '#2a1a0a';
  ctx.beginPath();
  ctx.moveTo(x - 5, y - 2);
  ctx.lineTo(x + 5, y - 2);
  ctx.stroke();
  brightEyes(ctx, x, y - 9, 5, 2.8, '#ff6a3a');
}
