// A shade: a standing smear of violet dark whose hem never stops moving.
export function drawShade(ctx, m, x, y, t) {
  ctx.globalAlpha = m.lit ? 0.92 : 0.55;
  ctx.fillStyle = '#2a1840';
  ctx.beginPath();
  ctx.moveTo(x - 11, y + 10);
  for (let i = 0; i <= 6; i++) ctx.lineTo(x - 11 + i * (22 / 6), y + 10 + Math.sin(t * 9 + i * 1.3 + m.id) * 4);
  ctx.lineTo(x + 9, y - 10);
  ctx.quadraticCurveTo(x, y - 24, x - 9, y - 10);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4a2f6e';
  ctx.beginPath();
  ctx.ellipse(x, y - 9, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  if (m.lit) {
    // Caught in light it shows its edge: a thin cold rim it cannot hide behind.
    ctx.strokeStyle = 'rgba(190,160,255,0.7)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#bfe9ff';
  ctx.fillRect(x - 5, y - 11, 3, 2);
  ctx.fillRect(x + 2, y - 11, 3, 2);
}
