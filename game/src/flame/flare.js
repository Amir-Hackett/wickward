// Flaring: hold the key and Wick burns bright. The light reaches 45% further and the blade cuts 60%
// harder, but the flame drains every second, and every moth on the floor turns toward the glare.
export const FLARE = { radiusMul: 1.45, damageMul: 1.6, drainPerSecond: 7, minFlame: 6, mothCall: 720 };

export function updateFlare(state, held, dt) {
  const h = state.hero;
  const was = h.flaring;
  h.flaring = held && h.flame > FLARE.minFlame && !state.over;
  if (!h.flaring) return;
  if (!was) state.events.push('flare-on');
  h.flame -= FLARE.drainPerSecond * state.stats.flareDrainMul * dt;
  state.log.flareSeconds += dt;
}

export const flareDamageMul = (hero) => (hero.flaring ? FLARE.damageMul : 1);
