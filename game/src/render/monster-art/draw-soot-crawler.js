// A soot crawler: a black clot on eight scratching legs, speckled with live embers.
export function drawSootCrawler(ctx, m, x, y, t) {
  ctx.strokeStyle = '#0c0808';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const wig = Math.sin(t * 20 + i * 1.7 + m.id) * 3;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(x, y - 3 + i * 3);
      ctx.lineTo(x + side * 13, y - 7 + i * 5 + wig * side);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#1d1414';
  ctx.beginPath();
  ctx.ellipse(x, y, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // A dull sheen on the back so the black body separates from a dark floor.
  ctx.fillStyle = 'rgba(150,120,110,0.35)';
  ctx.beginPath();
  ctx.ellipse(x - 2, y - 3, 5, 2.5, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ff7a2a';
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 6 + ((i * 5 + m.id) % 11), y - 4 + ((i * 7) % 8), 2, 2);
  ctx.fillStyle = '#ff3a2a';
  ctx.fillRect(x - 4, y - 7, 2, 2);
  ctx.fillRect(x + 2, y - 7, 2, 2);
}
