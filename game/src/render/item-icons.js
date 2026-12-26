// One small picture per kind of thing carried: wicks, coats, chimneys, charms, tallow, powder, drippings.
import { PALETTE } from './palette.js';

const WAX_TINT = { tallow: '#efe0bc', beeswax: '#f2c14e', bayberry: '#8fbf7a', paraffin: '#e9eef2', sootblack: '#5a4d52', myrrh: '#c9683f' };

export function drawItemIcon(ctx, item, x, y, size) {
  const s = size / 24;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const tint = WAX_TINT[item.material] ?? PALETTE.wax;
  if (item.slot === 'wick') {
    ctx.strokeStyle = tint;
    ctx.lineWidth = item.base === 'hook' ? 4 : 3;
    ctx.beginPath();
    ctx.moveTo(-8, 9);
    if (item.base === 'hook') ctx.quadraticCurveTo(10, 4, 6, -9); else ctx.lineTo(8, -9);
    if (item.base === 'twin') { ctx.moveTo(-3, 10); ctx.lineTo(11, -5); }
    ctx.stroke();
    ctx.fillStyle = PALETTE.flame;
    ctx.beginPath();
    ctx.arc(item.base === 'hook' ? 6 : 8, -10, 3, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.slot === 'coat') {
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.moveTo(-9, -8); ctx.lineTo(9, -8); ctx.lineTo(10, 9); ctx.quadraticCurveTo(0, 13, -10, 9);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(-9, -2, 18, 3);
  } else if (item.slot === 'chimney') {
    ctx.strokeStyle = item.base === 'smoked' ? '#8a8078' : '#cfe8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-5, -11); ctx.quadraticCurveTo(-10, 0, -6, 11); ctx.lineTo(6, 11); ctx.quadraticCurveTo(10, 0, 5, -11);
    ctx.stroke();
    ctx.fillStyle = 'rgba(200,235,255,0.25)';
    ctx.fill();
  } else if (item.slot === 'charm') {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(0, -4); ctx.stroke();
    ctx.fillStyle = tint;
    ctx.beginPath(); ctx.arc(0, 3, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath(); ctx.arc(0, 3, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (item.slot === 'use') {
    if (item.key === 'flash') {
      ctx.fillStyle = '#6a4a8a'; ctx.fillRect(-7, -6, 14, 16);
      ctx.fillStyle = '#fff2a0'; ctx.beginPath(); ctx.arc(0, -8, 5, 0, Math.PI * 2); ctx.fill();
    } else if (item.key === 'sparewick') {
      ctx.strokeStyle = PALETTE.wax; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-9, 8); ctx.lineTo(9, -8); ctx.stroke();
    } else {
      ctx.fillStyle = PALETTE.wax; ctx.fillRect(-9, -6, 18, 13);
      ctx.fillStyle = PALETTE.waxShade; ctx.fillRect(-9, 4, 18, 3);
    }
  } else if (item.slot === 'drip') {
    ctx.fillStyle = PALETTE.gold;
    for (const [dx, dy] of [[-5, 2], [4, -3], [3, 6]]) {
      ctx.beginPath(); ctx.moveTo(dx, dy - 6); ctx.quadraticCurveTo(dx + 4, dy + 1, dx, dy + 3); ctx.quadraticCurveTo(dx - 4, dy + 1, dx, dy - 6); ctx.fill();
    }
  }
  ctx.restore();
}
