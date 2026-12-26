// One fixed step of the dungeon: Wick burns, moves, cuts and flicks sparks; monsters take their turn;
// drippings are gathered; the run's end is watched for. Pure state in, state out: seeded and repeatable.
import { TILE } from '../core/tuning.js';
import { angleTo, dist } from '../core/geometry.js';
import { wornStats } from '../gear/gear-stats.js';
import { flameRadius } from '../flame/flame-is-life.js';
import { FLARE, updateFlare } from '../flame/flare.js';
import { keepFlareLedger } from '../flame/flare-ledger.js';
import { noteRegister } from './register.js';
import { relightNearSconces } from '../flame/relight-at-sconce.js';
import { moveHero } from '../hero/hero-move.js';
import { interact } from '../hero/interact.js';
import { usePackSlot } from '../gear/equip.js';
import { startSwing, advanceSwing } from '../combat/blade-swing.js';
import { fireSpark, advanceSparks } from '../combat/spark-shot.js';
import { monsterTurn } from '../monsters/monster-turn.js';
import { trapTurn } from '../traps/trap-turn.js';
import { forgePrompt } from '../rooms/forge-prompt.js';
import { keepApart } from '../monsters/steer.js';
import { refreshHuntField } from '../monsters/hunt-field.js';
import { noteRoomEntry } from '../rooms/room-entry.js';
import { castVisibility } from '../light/cast-visibility.js';
import { advanceRunEnd, snuffOut } from './run-end.js';
import { ageFx } from '../render/fx-queue.js';

export const NO_INPUT = { moveX: 0, moveY: 0, aimX: 0, aimY: 0, swing: false, spark: false, flare: false, interact: false, useSlot: -1 };

function gatherDrippings(state) {
  const h = state.hero;
  for (let i = state.loot.length - 1; i >= 0; i--) {
    const l = state.loot[i];
    if (l.item.slot === 'drip' && dist(l.x, l.y, h.x, h.y) < 26) {
      h.drippings += l.item.amount;
      state.log.drippingsEarned += l.item.amount;
      state.loot.splice(i, 1);
      state.events.push('drippings');
    }
  }
}

export function stepGame(state, input, dt) {
  if (state.screen !== 'play') return;
  const h = state.hero;
  state.time += dt;
  state.prompt = null;
  state.stats = wornStats(h);
  h.iframes = Math.max(0, h.iframes - dt);
  h.hurt = Math.max(0, h.hurt - dt);
  h.soot = Math.max(0, h.soot - dt);
  h.webbed = Math.max(0, h.webbed - dt);
  h.sparkCool = Math.max(0, h.sparkCool - dt);
  state.shake = Math.max(0, state.shake - dt * 30);
  if (!state.over) {
    updateFlare(state, input.flare, dt);
    moveHero(state, input, dt);
    h.aim = angleTo(h.x, h.y, input.aimX, input.aimY);
    if (input.swing) startSwing(state, h.aim);
    if (input.spark) fireSpark(state, h.aim);
    if (input.interact) interact(state);
    if (input.useSlot >= 0) usePackSlot(state, input.useSlot);
    relightNearSconces(state, dt);
  }
  state.heroRadius = flameRadius(h, state.stats, FLARE.radiusMul);
  advanceSwing(state, dt);
  advanceSparks(state, dt);
  noteRoomEntry(state);
  castVisibility(state.floor, h.x, h.y, state.heroRadius, 120, state.floor.seen);
  refreshHuntField(state);
  if (!state.over) for (const m of state.monsters) if (!m.dead) monsterTurn(state, m, dt);
  if (!state.over) trapTurn(state, dt);
  forgePrompt(state);
  state.monsters = state.monsters.filter((m) => !m.dead);
  keepFlareLedger(state, dt);
  noteRegister(state);
  keepApart(state);
  gatherDrippings(state);
  ageFx(state, dt);
  if (h.flame <= 0 && !state.over) snuffOut(state, state.snuffCause ?? 'the dark');
  advanceRunEnd(state, dt);
  state.heroTile = Math.floor(h.y / TILE) * state.floor.w + Math.floor(h.x / TILE);
}
