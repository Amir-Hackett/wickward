// A belfry bat: a plum body between two wings of bell bronze that beat fast, two hot amber eyes and
// a pair of little fangs; it folds its wings tight as it gathers for the swoop.
export function drawBelfryBat(ctx, m, x, y, t, gather) {
  const beat = Math.sin(t * 22 + m.id) * (1 - gather);
  const spread = 1 - gather * 0.6;
  for (const side of [-1, 1]) {
    // Each wing: three scalloped ribs from the shoulder, the tips lifting and falling with the beat.
    ctx.fillStyle = '#c8873a';
    ctx.strokeStyle = '#3a1e10';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + side * 5, y - 4);
    ctx.quadraticCurveTo(x + side * 16 * spread, y - 16 - beat * 6, x + side * 22 * spread, y - 6 - beat * 8);
    ctx.quadraticCurveTo(x + side * 17 * spread, y - 2, x + side * 15 * spread, y + 2 - beat * 3);
    ctx.quadraticCurveTo(x + side * 11 * spread, y, x + side * 9 * spread, y + 4 - beat * 2);
    ctx.quadraticCurveTo(x + side * 7, y + 2, x + side * 5, y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,220,150,0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + side * 6, y - 3);
    ctx.lineTo(x + side * 18 * spread, y - 9 - beat * 7);
    ctx.stroke();
  }
  ctx.fillStyle = '#6a2e5a';
  ctx.strokeStyle = '#2a0e24';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y - 2, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Two pointed ears, two hot eyes and two small fangs.
  ctx.fillStyle = '#6a2e5a';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + side * 2, y - 9);
    ctx.lineTo(x + side * 6, y - 16);
    ctx.lineTo(x + side * 6, y - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#ffcf5a';
  ctx.fillRect(x - 5, y - 5, 3, 3);
  ctx.fillRect(x + 2, y - 5, 3, 3);
  ctx.fillStyle = '#fff4dc';
  ctx.fillRect(x - 3, y + 2, 1.5, 3);
  ctx.fillRect(x + 1.5, y + 2, 1.5, 3);
}
