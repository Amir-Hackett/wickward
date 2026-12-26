// A mothling: dusty pale wings beating fast around a small furred body, with dark eye-spots.
export function drawMothling(ctx, m, x, y, t) {
  const flap = Math.abs(Math.sin(t * 22 + m.id));
  ctx.fillStyle = '#d8c69c';
  ctx.strokeStyle = '#4a3622';
  ctx.lineWidth = 1.2;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(x + side * 7, y - 2, 8 * (0.4 + flap * 0.6), 6, side * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // The hind wings, smaller and darker, so the moth reads as a moth even at thumbnail size.
    ctx.fillStyle = '#b39a6c';
    ctx.beginPath();
    ctx.ellipse(x + side * 5, y + 4, 5 * (0.4 + flap * 0.6), 4, -side * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8c69c';
  }
  ctx.fillStyle = '#5b4632';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(x + side * 7 * (0.4 + flap * 0.6), y - 2, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#8a6e4a';
  ctx.beginPath();
  ctx.ellipse(x, y, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
}
