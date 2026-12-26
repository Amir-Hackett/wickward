// A pair of bright eyes with a dark pupil and a hot glint, so any monster reads as alive at a glance.
/** Draws two eyes centred on (x, y), `gap` px either side, each `size` px across the iris. */
export function brightEyes(ctx, x, y, gap, size, colour) {
  for (const side of [-1, 1]) {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(x + side * gap, y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#140a10';
    ctx.beginPath();
    ctx.arc(x + side * gap, y + size * 0.15, size * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + side * gap - size * 0.55, y - size * 0.6, size * 0.4, size * 0.4);
  }
}
