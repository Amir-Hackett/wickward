// The running game: a fixed-step simulation fed by keys and pointer, drawn every frame, its events
// handed to the sound. A ?shot= address plays a seeded run to a moment and holds there instead.
import { STEP, VIEW_W, VIEW_H } from '../core/tuning.js';
import { newRun } from '../run/new-run.js';
import { stepGame, NO_INPUT } from '../run/game-step.js';
import { drawFrame } from '../render/draw-frame.js';
import { cameraFor } from '../render/camera.js';
import { makeKeyboard } from '../input/keyboard.js';
import { makeMouse } from '../input/mouse.js';
import { playInput } from '../input/controls.js';
import { handleScreenKeys } from './screens.js';
import { makeHitStop } from './hit-stop.js';
import { wakeAudio } from '../sound/audio-bus.js';
import { playEvents } from '../sound/sound-events.js';
import { playShotScene } from '../shots/shot-scenes.js';

export function startGame(canvas, params) {
  const ctx = canvas.getContext('2d');
  canvas.width = VIEW_W;
  canvas.height = VIEW_H;
  const seed = Number(params.get('seed')) || (Date.now() % 100000) + 1;
  // frameHooks: things that follow the game each frame without being part of it (the music, loaded last).
  const app = { state: newRun(seed), screen: 'title', paused: false, muted: false, clock: 0, frameHooks: [] };
  globalThis.wickward = app;
  const shot = params.get('shot');
  if (shot) {
    const scene = playShotScene(shot, seed);
    app.state = scene.state;
    app.screen = scene.screen;
    app.paused = false;
    drawFrame(ctx, app.state, app);
    document.body.dataset.shot = scene.ok ? 'ready' : 'failed';
    document.body.dataset.shotNote = scene.note;
    return app;
  }
  const kb = makeKeyboard(window);
  const mouse = makeMouse(canvas);
  const wake = () => wakeAudio();
  window.addEventListener('keydown', wake);
  canvas.addEventListener('mousedown', wake);
  let last = performance.now();
  let acc = 0;
  /** Presses and clicks held over to the next step when a frame runs no step, so none is lost. */
  const waiting = { pressed: [], clicks: [] };
  const stop = makeHitStop();
  const frame = (now) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    app.clock += dt;
    const pressed = kb.takePressed();
    const clicks = mouse.takeClicks();
    const held = handleScreenKeys(app, pressed, clicks);
    const s = app.state;
    if (app.screen === 'play' && !app.paused && !s.packOpen && !s.registerOpen && s.screen === 'play') {
      acc += stop.take(dt);
      let first = true;
      if (!held) { waiting.pressed.push(...pressed); waiting.clicks.push(...clicks); }
      while (acc >= STEP) {
        const input = held ? { ...NO_INPUT } : playInput(kb, mouse, cameraFor(s), first ? waiting.pressed.splice(0) : [], first ? waiting.clicks.splice(0) : []);
        stepGame(s, input, STEP);
        stop.note(s.events);
        playEvents(s.events);
        s.events.length = 0;
        acc -= STEP;
        first = false;
      }
    } else {
      acc = 0;
      playEvents(s.events);
      s.events.length = 0;
    }
    for (const hook of app.frameHooks) hook(app);
    drawFrame(ctx, app.state, app);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  return app;
}
