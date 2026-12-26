// Short-lived marks the simulation leaves for the eye: damage numbers, bursts, gusts, words.
export function addFx(state, fx) {
  state.fx.push({ t: 0, life: 0.8, ...fx });
}

const MOST_FX = 80;

export function ageFx(state, dt) {
  for (const fx of state.fx) fx.t += dt;
  state.fx = state.fx.filter((fx) => fx.t < fx.life);
  // In the thick of a swarm, the oldest marks give way first.
  if (state.fx.length > MOST_FX) state.fx.splice(0, state.fx.length - MOST_FX);
}
