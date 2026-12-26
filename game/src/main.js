// Wickward: a dungeon crawler where you are a living candle. Your flame is your life, your light and
// your blade. The rules load first, in the order they matter: the flame, the doors and seals, the
// rooms, the gear, the monsters and the floors getting harder; then the game that runs them.
import { FLAME_RULES } from './flame/flame-is-life.js';
import { FLARE } from './flame/flare.js';
import { SCONCE_COST } from './flame/light-a-sconce.js';
import { draughtCost } from './doors/door-draught.js';
import { sealCost } from './doors/wax-seal.js';
import { ROOM_KINDS } from './rooms/room-kinds.js';
import { FORGEABLE_COUNT } from './gear/forge-gear.js';
import { MONSTER_KINDS } from './monsters/bestiary.js';
import { floorDanger } from './floor/floor-danger.js';
import { startGame } from './app/game-loop.js';
import { updateMusic } from './music/music-mood.js';

export const WICKWARD = { FLAME_RULES, FLARE, SCONCE_COST, draughtCost, sealCost, ROOM_KINDS, FORGEABLE_COUNT, MONSTER_KINDS, floorDanger };

const app = startGame(document.getElementById('game'), new URLSearchParams(location.search));
// The music comes last: it only follows the game, and the game runs the same without it.
if (!app.frameHooks) app.frameHooks = [];
app.frameHooks.push(updateMusic);
