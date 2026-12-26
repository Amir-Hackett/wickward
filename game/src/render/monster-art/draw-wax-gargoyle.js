// A wax gargoyle: a squat lilac-grey figure carved in hard wax, horned, its stubby wings folded, two
// pale eyes burning; it rises and spreads its wings as it gathers to leap.
export function drawWaxGargoyle(ctx, m, x, y, t, gather) {
  const rise = gather * 5;
  const spread = gather;
  ctx.strokeStyle = '#2c2440';
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#8f86b4';
    ctx.beginPath();
    ctx.moveTo(x + side * 8, y - 6 - rise);
    ctx.lineTo(x + side * (16 + spread * 8), y - 16 - rise - spread * 6);
    ctx.lineTo(x + side * (14 + spread * 6), y - 2 - rise);
    ctx.lineTo(x + side * 9, y + 2 - rise);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = '#b4acd6';
  ctx.beginPath();
  ctx.moveTo(x - 11, y + 10);
  ctx.quadraticCurveTo(x - 13, y - 10 - rise, x, y - 14 - rise);
  ctx.quadraticCurveTo(x + 13, y - 10 - rise, x + 11, y + 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#d8d0ff';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + side * 4, y - 12 - rise);
    ctx.lineTo(x + side * 9, y - 21 - rise);
    ctx.lineTo(x + side * 8, y - 10 - rise);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.fillStyle = `rgba(200,240,255,${0.75 + 0.25 * Math.sin(t * 4 + m.id)})`;
  ctx.fillRect(x - 6, y - 7 - rise, 4, 3);
  ctx.fillRect(x + 2, y - 7 - rise, 4, 3);
  // A hard straight mouth, cut into the wax.
  ctx.strokeStyle = '#2c2440';
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 1 - rise);
  ctx.lineTo(x + 4, y - 1 - rise);
  ctx.stroke();
}
