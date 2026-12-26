// A draught wisp: a pale curl of cold air turning on itself, with two pinhole eyes.
export function drawWisp(ctx, m, x, y, t) {
  ctx.strokeStyle = 'rgba(170,240,245,0.85)';
  ctx.lineWidth = 2.5;
  for (let ring = 0; ring < 3; ring++) {
    ctx.beginPath();
    const r = 5 + ring * 4;
    const a = t * (3 + ring) + ring;
    ctx.arc(x, y - 4, r, a, a + Math.PI * 1.3);
    ctx.stroke();
  }
  // A trailing tail of cold air.
  ctx.strokeStyle = 'rgba(170,240,245,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y + 4);
  ctx.quadraticCurveTo(x - 8 + Math.sin(t * 5) * 4, y + 12, x - 2 + Math.sin(t * 7) * 6, y + 20);
  ctx.stroke();
  ctx.fillStyle = 'rgba(210,250,255,0.5)';
  ctx.beginPath();
  ctx.ellipse(x, y - 4, 6, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0b2a33';
  ctx.fillRect(x - 3, y - 6, 2, 2);
  ctx.fillRect(x + 1, y - 6, 2, 2);
}
