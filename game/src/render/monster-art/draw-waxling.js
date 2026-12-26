// A waxling: a heap of melted red wax with a drowned black wick, rearing up as it winds a slam.
export function drawWaxling(ctx, m, x, y, rise) {
  ctx.fillStyle = '#b93a4c';
  ctx.strokeStyle = '#2a0c12';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y + 4, 15, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y - 4 - rise * 8, 10, 11 + rise * 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#e0677a';
  ctx.fillRect(x - 6, y - 10 - rise * 10, 4, 8);
  // Runs of wax down the heap's sides.
  ctx.fillStyle = '#8f2a3a';
  ctx.fillRect(x + 6, y - 2 - rise * 4, 3, 9 + rise * 4);
  ctx.fillRect(x - 11, y + 1, 3, 6);
  ctx.strokeStyle = '#111';
  ctx.beginPath();
  ctx.moveTo(x + 1, y - 14 - rise * 14);
  ctx.quadraticCurveTo(x + 6, y - 22 - rise * 14, x + 9, y - 17 - rise * 14);
  ctx.stroke();
  ctx.fillStyle = '#fff1d0';
  ctx.fillRect(x - 6, y - 6 - rise * 8, 4, 4);
  ctx.fillRect(x + 2, y - 6 - rise * 8, 4, 4);
  ctx.fillStyle = '#1a0a0e';
  ctx.fillRect(x - 5, y - 5 - rise * 8, 2, 2);
  ctx.fillRect(x + 3, y - 5 - rise * 8, 2, 2);
}
