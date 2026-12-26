// The pointer in the game's own 1280 x 720 coordinates, however the canvas is scaled to the window,
// with buttons held and clicks just made.
import { VIEW_W, VIEW_H } from '../core/tuning.js';

export function makeMouse(canvas) {
  const mouse = { x: VIEW_W / 2 + 80, y: VIEW_H / 2, left: false, right: false, clicks: [] };
  const place = (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * VIEW_W;
    mouse.y = ((e.clientY - r.top) / r.height) * VIEW_H;
  };
  canvas.addEventListener('mousemove', place);
  canvas.addEventListener('mousedown', (e) => {
    place(e);
    if (e.button === 0) mouse.left = true;
    if (e.button === 2) mouse.right = true;
    mouse.clicks.push({ button: e.button, x: mouse.x, y: mouse.y });
  });
  window.addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.left = false;
    if (e.button === 2) mouse.right = false;
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  mouse.takeClicks = () => mouse.clicks.splice(0);
  return mouse;
}
