// Sparks in flight: a hot point with a short streak behind it.
export function drawSparks(ctx, state, cam) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  for (const s of state.sparks) {
    const x = s.x - cam.x;
    const y = s.y - cam.y;
    ctx.strokeStyle = 'rgba(255,170,70,0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - s.vx * 0.04, y - s.vy * 0.04);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,150,60,0.25)';
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff6d6';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
