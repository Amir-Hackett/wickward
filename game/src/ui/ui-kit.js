// Shared drawing for the quiet panels at the edges: a dark rounded plate and outlined text.
import { PALETTE, SANS } from '../render/palette.js';

export function plate(ctx, x, y, w, h, alpha = 0.78) {
  ctx.fillStyle = `rgba(18,10,20,${alpha})`;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
}

export function label(ctx, text, x, y, size = 16, color = PALETTE.text, align = 'left', weight = '600', family = SANS) {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(10,5,10,0.7)';
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}
