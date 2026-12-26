// A Wick Forge on the floor: a squat iron crucible on its coals, the wax inside glowing gold until it
// has been poured, then dull.
export function drawForges(ctx, state, cam) {
  const f = state.floor;
  for (const g of f.forges) {
    if (!f.seen[Math.floor(g.y / 32) * f.w + Math.floor(g.x / 32)]) continue;
    const x = g.x - cam.x;
    const y = g.y - cam.y;
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    // The coals under the crucible, still hot until it has been poured.
    ctx.fillStyle = g.used ? '#3a2a24' : '#ff7a2a';
    ctx.fillRect(x - 14, y + 4, 28, 6);
    ctx.fillStyle = '#2c2a30';
    ctx.strokeStyle = '#0e0c10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 16, y - 12);
    ctx.lineTo(x + 16, y - 12);
    ctx.lineTo(x + 11, y + 6);
    ctx.lineTo(x - 11, y + 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = g.used ? '#6a5a48' : '#ffd86a';
    ctx.beginPath();
    ctx.ellipse(x, y - 12, 14, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}
