// A cinder imp: a hopping coal with little horns, cracked with orange heat, holding up an ember that
// brightens as it winds up its throw.
import { brightEyes } from './bright-eyes.js';

export function drawCinderImp(ctx, m, x, y, t, wind) {
  // Each imp hops on its own beat, so a pair never bobs in step.
  const hop = Math.abs(Math.sin(t * 8 + m.id)) * 4;
  y -= hop;
  ctx.fillStyle = '#2a1410';
  ctx.strokeStyle = '#ff7a2a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 7);
  ctx.lineTo(x - 9, y - 15);
  ctx.lineTo(x - 2, y - 9);
  ctx.moveTo(x + 6, y - 7);
  ctx.lineTo(x + 9, y - 15);
  ctx.lineTo(x + 2, y - 9);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#ffae3a';
  ctx.beginPath();
  ctx.moveTo(x - 6, y + 4);
  ctx.lineTo(x - 1, y + 1);
  ctx.lineTo(x + 2, y + 6);
  ctx.moveTo(x + 4, y - 2);
  ctx.lineTo(x + 8, y + 2);
  ctx.stroke();
  brightEyes(ctx, x, y - 3, 3.6, 2.4, '#ffd04a');
  const ember = 3 + wind * 4;
  ctx.fillStyle = `rgba(255,${200 - wind * 80},80,1)`;
  ctx.beginPath();
  ctx.arc(x + 12, y - 10 - wind * 8, ember, 0, Math.PI * 2);
  ctx.fill();
}
