// The Wax Register: everything the descent holds, with what this run has met of it. Every total is
// counted from the game's own tables, and every find is noted as it happens in play.
import { MONSTER_KINDS } from '../monsters/bestiary.js';
import { ROOM_KINDS } from '../rooms/room-kinds.js';
import { WICK_BASES } from '../gear/wick-bases.js';
import { COAT_BASES } from '../gear/coat-bases.js';
import { CHIMNEY_BASES } from '../gear/chimney-bases.js';
import { CHARM_BASES } from '../gear/charm-bases.js';
import { WAX_MATERIALS } from '../gear/wax-materials.js';
import { QUIRKS } from '../gear/quirks.js';
import { CONSUMABLES } from '../gear/consumables.js';
import { SHRINE_BOONS } from '../shrine/shrine-boons.js';
import { TRAP_KINDS } from '../traps/trap-kinds.js';
import { FORGEABLE_COUNT } from '../gear/forge-gear.js';
import { LAST_FLOOR, TILE } from '../core/tuning.js';
import { dist } from '../core/geometry.js';
import { lineOfSight } from '../core/line-of-sight.js';

const keys = (list) => list.map((b) => b.key);

/** Every section of the register: its title and every entry the game holds, by key. */
export const REGISTER_SECTIONS = [
  { id: 'monsters', title: 'Monsters', all: Object.keys(MONSTER_KINDS) },
  { id: 'rooms', title: 'Room kinds', all: Object.keys(ROOM_KINDS) },
  { id: 'bases', title: 'Gear forms', all: [...keys(WICK_BASES), ...keys(COAT_BASES), ...keys(CHIMNEY_BASES), ...keys(CHARM_BASES)] },
  { id: 'waxes', title: 'Waxes', all: keys(WAX_MATERIALS) },
  { id: 'quirks', title: 'Quirks', all: keys(QUIRKS) },
  { id: 'uses', title: 'Consumables', all: Object.keys(CONSUMABLES) },
  { id: 'boons', title: 'Shrine boons', all: keys(SHRINE_BOONS) },
  { id: 'traps', title: 'Traps', all: Object.keys(TRAP_KINDS) },
];

/** The run's own book of finds, kept on the run log so it is plain data. */
function book(state) {
  return (state.log.register ??= { monsters: {}, felled: {}, rooms: {}, bases: {}, waxes: {}, quirks: {}, uses: {}, boons: {}, traps: {}, floors: {} });
}

/** A trap is met once Wick has stood within this many pixels of it. */
const TRAP_MET = 160;

function notePiece(b, item) {
  if (item.slot === 'use') { b.uses[item.key] = 1; return; }
  if (item.slot === 'drip') return;
  b.bases[item.base] = 1;
  b.waxes[item.material] = 1;
  b.quirks[item.quirk] = 1;
}

/** Called once a step: notes the monsters Wick has met awake, the room it stands in, the gear it
 *  carries, the traps it has come near and the boons it has bought. */
export function noteRegister(state) {
  const b = book(state);
  const h = state.hero;
  const f = state.floor;
  b.floors[f.number] = 1;
  for (const m of state.monsters) if (m.awake && !m.dead && f.seen[Math.floor(m.y / TILE) * f.w + Math.floor(m.x / TILE)]) b.monsters[m.kind] = 1;
  if (state.roomId >= 0) {
    const room = f.rooms[state.roomId];
    if (!room.registered) { room.registered = true; b.rooms[room.kind] = (b.rooms[room.kind] ?? 0) + 1; }
  }
  for (const item of Object.values(h.worn)) if (item) notePiece(b, item);
  for (const item of h.pack) notePiece(b, item);
  for (const t of f.traps) if (dist(t.x, t.y, h.x, h.y) < TRAP_MET && lineOfSight(f, h.x, h.y, t.x, t.y)) b.traps[t.kind] = 1;
  for (const name of state.log.boonsTaken) {
    const boon = SHRINE_BOONS.find((x) => x.name === name);
    if (boon) b.boons[boon.key] = 1;
  }
}

/** The register as it stands: for each section, every entry with whether it was found (and, for
 *  monsters, how many were felled), and the found and true totals. */
export function readRegister(state) {
  const b = book(state);
  const felledByKind = {};
  for (const [kind, def] of Object.entries(MONSTER_KINDS)) felledByKind[kind] = state.log.kills[def.name] ?? 0;
  const sections = REGISTER_SECTIONS.map((sec) => {
    const entries = sec.all.map((key) => {
      const found = sec.id === 'monsters' ? !!b.monsters[key] || felledByKind[key] > 0 : !!b[sec.id][key];
      return { key, found, count: sec.id === 'monsters' ? felledByKind[key] : sec.id === 'rooms' ? b.rooms[key] ?? 0 : found ? 1 : 0 };
    });
    return { ...sec, entries, found: entries.filter((e) => e.found).length, total: sec.all.length };
  });
  const pieces = (id) => sections.find((s) => s.id === id).found;
  return {
    sections,
    floors: { found: Object.keys(b.floors).length, total: LAST_FLOOR },
    forgeable: { total: FORGEABLE_COUNT, reachable: pieces('bases') * pieces('waxes') * pieces('quirks') },
    found: sections.reduce((a, s) => a + s.found, 0),
    total: sections.reduce((a, s) => a + s.total, 0),
  };
}
