// The Kiln Heart: a squat brick furnace on stubby legs, its fire-mouth glowing white-hot and swelling
// as it winds up a blast, with a stack puffing soot.
import { brightEyes } from './bright-eyes.js';

export function drawKilnHeart(ctx, m, x, y, t, wind) {
  ctx.strokeStyle = '#1e0c06';
  ctx.lineWidth = 2.5;
  ctx.fillStyle = '#4a2a20';
  ctx.fillRect(x + 8, y - 40, 10, 16);
  ctx.strokeRect(x + 8, y - 40, 10, 16);
  ctx.fillStyle = 'rgba(60,40,36,0.7)';
  ctx.beginPath();
  ctx.arc(x + 13, y - 46 - ((t * 20) % 12), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a4442c';
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 18);
  ctx.lineTo(x - 24, y - 20);
  ctx.quadraticCurveTo(x, y - 32, x + 24, y - 20);
  ctx.lineTo(x + 26, y + 18);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#6a2618';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    ctx.moveTo(x - 24, y - 12 + row * 8);
    ctx.lineTo(x + 24, y - 12 + row * 8);
    ctx.stroke();
  }
  // The fire-mouth flickers, and runs white-hot as a blast comes.
  const glow = 0.6 + wind * 0.4 + Math.sin(t * 9) * 0.08;
  ctx.fillStyle = `rgb(255,${Math.round(150 + glow * 100)},${Math.round(60 + wind * 150)})`;
  ctx.beginPath();
  ctx.moveTo(x - 13, y + 14);
  ctx.lineTo(x - 13, y + 2);
  ctx.quadraticCurveTo(x, y - 8 - wind * 6, x + 13, y + 2);
  ctx.lineTo(x + 13, y + 14);
  ctx.closePath();
  ctx.fill();
  brightEyes(ctx, x, y - 16, 8, 3.6, '#ffe06a');
}
