// A smoke wraith: a pale hooded plume that trails off into wisps, its eyes two cold white slits; it
// stretches thin as it gathers for the rush.
export function drawSmokeWraith(ctx, m, x, y, t, gather) {
  // The trailing plume: four puffs, fainter and smaller the further they trail.
  for (let i = 3; i >= 0; i--) {
    const k = i / 3;
    ctx.fillStyle = `rgba(${200 + i * 10},${206 + i * 10},${230 + i * 5},${0.35 + (1 - k) * 0.55})`;
    ctx.beginPath();
    ctx.ellipse(x + Math.sin(t * 3 + i) * 3, y + 4 + i * 6, 11 - i * 2, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#e8ecff';
  ctx.strokeStyle = '#3a3c58';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 6);
  ctx.quadraticCurveTo(x - 12, y - 20 - gather * 8, x, y - 22 - gather * 10);
  ctx.quadraticCurveTo(x + 12, y - 20 - gather * 8, x + 12, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#20223a';
  ctx.beginPath();
  ctx.ellipse(x, y - 8 - gather * 6, 7, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bfe8ff';
  ctx.fillRect(x - 5, y - 10 - gather * 6, 4, 2);
  ctx.fillRect(x + 1, y - 10 - gather * 6, 4, 2);
}
