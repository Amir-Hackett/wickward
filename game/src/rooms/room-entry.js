// Stepping into a room for the first time: it is counted as opened (the results screen tells how many
// were left dark), its name is shown, and what sleeps in it may wake.
import { TILE } from '../core/tuning.js';
import { ROOM_KINDS } from './room-kinds.js';
import { addFx } from '../render/fx-queue.js';

export function noteRoomEntry(state) {
  const f = state.floor;
  const id = f.roomAt[Math.floor(state.hero.y / TILE) * f.w + Math.floor(state.hero.x / TILE)];
  state.roomId = id;
  if (id < 0) return;
  const room = f.rooms[id];
  if (room.entered) return;
  room.entered = true;
  state.log.roomsEntered++;
  state.log.floors[f.number].entered++;
  if (room.kind !== 'start') addFx(state, { type: 'banner', text: ROOM_KINDS[room.kind].label, life: 1.6 });
  if (room.kind === 'belfry') for (const m of state.monsters) m.awake = true;
  state.events.push('room-enter');
}
