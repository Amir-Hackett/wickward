// What Wick has never seen is drawn as the same rough bedrock everywhere, tinted by the floor's
// palette: the view is never flat black, yet the rock gives nothing of the layout away.
import { VIEW_W, VIEW_H, ZOOM } from '../core/tuning.js';

const BLOCK_W = 48;
const BLOCK_H = 26;

export function drawBedrock(ctx, state, cam) {
  const theme = state.floor.theme;
  ctx.fillStyle = theme.wallFace;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.save();
  ctx.scale(ZOOM, ZOOM);
  ctx.strokeStyle = theme.grout;
  ctx.lineWidth = 2;
  const w = VIEW_W / ZOOM;
  const h = VIEW_H / ZOOM;
  const row0 = Math.floor(cam.y / BLOCK_H);
  for (let row = row0; row * BLOCK_H < cam.y + h; row++) {
    const y = row * BLOCK_H - cam.y;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    // Every other course is laid half a block over, like real masonry.
    const shift = (row & 1) * (BLOCK_W / 2);
    for (let x = Math.floor((cam.x - shift) / BLOCK_W) * BLOCK_W + shift; x < cam.x + w; x += BLOCK_W) {
      ctx.moveTo(x - cam.x, y);
      ctx.lineTo(x - cam.x, y + BLOCK_H);
    }
    ctx.stroke();
  }
  ctx.restore();
}
