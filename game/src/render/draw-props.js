// Props standing up from the floor, each with a side, a top and a foot shadow: wax pillars, tallow
// barrels and vats, melted wax statues, cocoons, copper pipes, sealed urns, wick spools.
import { PALETTE } from './palette.js';

function column(ctx, x, y, r, h, side, top, edge) {
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(x + 3, y + 3, r + 3, r * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = side;
  ctx.fillRect(x - r, y - h, r * 2, h);
  ctx.beginPath();
  ctx.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(x + r * 0.35, y - h, r * 0.65, h);
  // A thin catch-light down the lit side gives the column its roundness.
  ctx.fillStyle = 'rgba(255,240,210,0.18)';
  ctx.fillRect(x - r * 0.7, y - h, r * 0.22, h);
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(x, y - h, r, r * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = edge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

const ART = {
  pillar(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#d9c49a', PALETTE.wax, '#8a7650');
    ctx.fillStyle = PALETTE.wax;
    for (let i = 0; i < 3; i++) {
      const dx = x - p.r + 3 + ((p.seed * 97 + i * 7) % (p.r * 2 - 6));
      ctx.fillRect(dx, y - p.h, 3, 6 + ((p.seed * 53 + i * 5) % 12));
    }
    ctx.strokeStyle = '#1a1010';
    ctx.beginPath(); ctx.moveTo(x, y - p.h); ctx.lineTo(x + 1, y - p.h - 6); ctx.stroke();
  },
  barrel(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#6b4428', '#efe0bc', '#3a2414');
    ctx.fillStyle = '#2b1c12';
    ctx.fillRect(x - p.r, y - p.h * 0.75, p.r * 2, 3);
    ctx.fillRect(x - p.r, y - p.h * 0.3, p.r * 2, 3);
  },
  vat(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#2e2a2c', '#e8cf8e', '#111');
    ctx.fillStyle = 'rgba(255,240,200,0.5)';
    ctx.fillRect(x - 4, y - p.h - 1, 6, 2);
  },
  statue(ctx, p, x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(x + 3, y + 3, p.r + 4, p.r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b7a888';
    ctx.strokeStyle = '#5d5240';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - p.r, y + 2);
    ctx.quadraticCurveTo(x - p.r - 2, y - p.h * 0.6, x - 4, y - p.h);
    ctx.quadraticCurveTo(x + 6, y - p.h - 4, x + p.r - 2, y - p.h * 0.5);
    ctx.quadraticCurveTo(x + p.r + 3, y - 6, x + p.r + 2, y + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3a3026';
    ctx.fillRect(x - 5, y - p.h + 9, 3, 5);
    ctx.fillRect(x + 1, y - p.h + 10, 3, 4);
    ctx.fillStyle = '#d6c8a6';
    ctx.fillRect(x - p.r - 1, y - 8, 5, 10);
  },
  cocoon(ctx, p, x, y) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath(); ctx.ellipse(x + 2, y + 3, p.r + 2, p.r * 0.45, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e6dcc6';
    ctx.beginPath(); ctx.ellipse(x, y - p.h / 2, p.r, p.h / 2, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,100,80,0.6)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.ellipse(x, y - p.h / 2, p.r * (1 - i * 0.2), p.h / 2, 0.15 + i * 0.4, 0, Math.PI); ctx.stroke(); }
  },
  pipe(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#3f7a6c', '#6fae9c', '#1d3a33');
    ctx.fillStyle = '#9fd3c0';
    for (let i = 0; i < 3; i++) ctx.fillRect(x - p.r, y - 8 - i * 12, p.r * 2, 2);
  },
  urn(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#8a4f36', '#5a2f20', '#2a140c');
    ctx.fillStyle = PALETTE.seal;
    ctx.beginPath(); ctx.arc(x, y - p.h, 4, 0, Math.PI * 2); ctx.fill();
  },
  spool(ctx, p, x, y) {
    column(ctx, x, y, p.r, p.h, '#e9dcbc', '#7a5534', '#3a2414');
    ctx.fillStyle = '#7a5534';
    ctx.fillRect(x - p.r - 1, y - 3, p.r * 2 + 2, 3);
  },
};

export function drawProps(ctx, state, cam) {
  const f = state.floor;
  for (const p of f.props) {
    if (!f.seen[p.ty * f.w + p.tx]) continue;
    const x = p.x - cam.x;
    const y = p.y - cam.y;
    if (x < -60 || y < -60 || x > 920 || y > 540) continue;
    ART[p.kind](ctx, p, x, y + 6);
  }
}
