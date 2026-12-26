// A bell of dark brass, lifting as it winds up to drop: the snuffer, and at four times its size, the
// Hollow Bell with glowing cracks.
export function drawBell(ctx, m, x, y, scale, lift, cracked) {
  ctx.save();
  ctx.translate(x, y - lift * 12 * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 12 + lift * 12, 16 + lift * 4, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8c6230';
  ctx.strokeStyle = '#2a1a08';
  ctx.lineWidth = 2 / scale + 1;
  ctx.beginPath();
  ctx.moveTo(-15, 10);
  ctx.quadraticCurveTo(-13, -2, -9, -12);
  ctx.quadraticCurveTo(0, -20, 9, -12);
  ctx.quadraticCurveTo(13, -2, 15, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c08a45';
  ctx.fillRect(-16, 7, 32, 5);
  ctx.fillStyle = '#e0b46a';
  ctx.fillRect(-8, -12, 3, 18);
  // The crown loop the bell hangs from, and the clapper showing under the lip as it lifts.
  ctx.strokeStyle = '#5a3c18';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -18, 4, Math.PI, 0);
  ctx.stroke();
  if (lift > 0.05) {
    ctx.fillStyle = '#3a2610';
    ctx.beginPath();
    ctx.arc(0, 12 + lift * 4, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  if (cracked) {
    ctx.strokeStyle = '#ffb347';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, -14); ctx.lineTo(-1, -6); ctx.lineTo(-5, 2); ctx.lineTo(-2, 9);
    ctx.moveTo(6, -10); ctx.lineTo(4, -2); ctx.lineTo(8, 6);
    ctx.stroke();
    ctx.fillStyle = '#ffdf8a';
    ctx.fillRect(-5, -4, 3, 3);
    ctx.fillRect(4, -4, 3, 3);
  }
  ctx.restore();
}
