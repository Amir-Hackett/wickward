// A wick leech: a fat, ringed grub of blood-red wax that ripples as it creeps, a round sucker mouth
// at the front and, once it has drunk, an ember glow swelling inside its body.
export function drawWickLeech(ctx, m, x, y, t) {
  const ripple = Math.sin(t * 8 + m.id) * 1.5;
  const full = Math.min(1, (m.drunk ?? 0) / 12);
  // Four rings, back to front, each a little wider than the last.
  for (let i = 3; i >= 0; i--) {
    const cx = x - 7 + i * 4.5;
    const cy = y + Math.sin(t * 8 + m.id + i) * 1.2;
    const r = 4.5 + i * 0.7 + (i === 1 ? ripple * 0.3 : 0);
    ctx.fillStyle = i % 2 ? '#b8323a' : '#9a2430';
    ctx.strokeStyle = '#3a0a10';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // The drunk flame glowing through the wax.
  if (full > 0) {
    ctx.fillStyle = `rgba(255,170,70,${0.2 + full * 0.4})`;
    ctx.beginPath();
    ctx.ellipse(x - 1, y, 3 + full * 2.5, 2 + full * 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // The sucker: a dark ring with a hot rim, and two pale eyespots above it.
  ctx.fillStyle = '#2a0608';
  ctx.strokeStyle = '#ff8a5a';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x + 9, y, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe0c0';
  ctx.fillRect(x + 5, y - 5, 2, 2);
  ctx.fillRect(x + 8, y - 5.5, 2, 2);
}
