// Loot lying on the floor: each piece on a soft glint so it reads in the dark.
import { drawItemIcon } from './item-icons.js';

export function drawLoot(ctx, state, cam) {
  const f = state.floor;
  for (const l of state.loot) {
    const tx = Math.floor(l.x / 32);
    const ty = Math.floor(l.y / 32);
    if (!f.seen[ty * f.w + tx]) continue;
    const x = l.x - cam.x;
    const y = l.y - cam.y;
    const bob = Math.sin(state.time * 3 + l.x) * 1.5;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y + 9, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Gear lies on a thin gold ring, so it tells itself apart from drippings and tallow at a glance.
    if (l.item.slot !== 'drip' && l.item.slot !== 'use') {
      ctx.strokeStyle = 'rgba(255,211,107,0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(x, y + 9, 14, 5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    drawItemIcon(ctx, l.item, x, y - 2 + bob, l.item.slot === 'drip' ? 18 : 26);
  }
}
