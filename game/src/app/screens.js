// What each key and click means on each screen: the title, play, the open pack, pause, the stair
// shrine and the results.
import { newRun } from '../run/new-run.js';
import { leaveShrine } from '../shrine/stair-shrine.js';
import { usePackSlot } from '../gear/equip.js';
import { takeFromPack } from '../gear/pack.js';
import { PACK_SIZE } from '../core/tuning.js';
import { digitPressed } from '../input/controls.js';
import { shrineCardBox, SHAFT_BOX } from '../ui/shrine-screen.js';
import { takeColdShaft } from '../shrine/cold-shaft.js';
import { toggleMute } from '../sound/audio-bus.js';

const inBox = (c, b) => c.x >= b.x && c.x <= b.x + b.w && c.y >= b.y && c.y <= b.y + b.h;

export function handleScreenKeys(app, pressed, clicks) {
  const s = app.state;
  if (pressed.includes('KeyM')) app.muted = toggleMute();
  if (app.screen === 'title') {
    if (pressed.includes('Enter') || pressed.includes('Space') || clicks.length > 0) app.screen = 'play';
    return true;
  }
  if (s.screen === 'shrine') {
    const d = digitPressed(pressed);
    const card = [0, 1, 2].find((i) => clicks.some((c) => inBox(c, shrineCardBox(i))));
    const shaft = pressed.includes('KeyC') || clicks.some((c) => inBox(c, SHAFT_BOX));
    if (d >= 0 && d < 3) leaveShrine(s, d);
    else if (card !== undefined) leaveShrine(s, card);
    else if (shaft) takeColdShaft(s);
    else if (pressed.includes('Enter')) leaveShrine(s, -1);
    return true;
  }
  if (s.screen === 'results') {
    if (pressed.includes('Enter') || clicks.length > 0) app.state = newRun((s.seed * 31 + 7) >>> 0);
    if (pressed.includes('KeyR')) app.state = newRun(s.seed);
    return true;
  }
  if (pressed.includes('Escape') || pressed.includes('KeyP')) app.paused = !app.paused;
  if (app.paused) return true;
  // R opens the Wax Register over the room; the descent waits while it is open.
  if (pressed.includes('KeyR') && !s.packOpen) s.registerOpen = !s.registerOpen;
  if (s.registerOpen) return true;
  if (pressed.includes('Tab') || pressed.includes('KeyI')) s.packOpen = !s.packOpen;
  if (!s.packOpen) return false;
  if (pressed.includes('KeyW') || pressed.includes('ArrowUp')) s.packPick = (s.packPick + PACK_SIZE - 1) % PACK_SIZE;
  if (pressed.includes('KeyS') || pressed.includes('ArrowDown')) s.packPick = (s.packPick + 1) % PACK_SIZE;
  const d = digitPressed(pressed);
  if (d >= 0) s.packPick = d;
  if (pressed.includes('KeyE') || pressed.includes('Enter')) usePackSlot(s, s.packPick);
  if (pressed.includes('KeyX')) {
    const item = takeFromPack(s.hero, s.packPick);
    if (item) s.loot.push({ x: s.hero.x + 18, y: s.hero.y + 8, item });
  }
  return true;
}
