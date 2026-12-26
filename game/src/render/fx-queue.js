// Short-lived marks the simulation leaves for the eye: damage numbers, bursts, gusts, words.
export function addFx(state, fx) {
  state.fx.push({ t: 0, life: 0.8, ...fx });
}

export function ageFx(state, dt) {
  for (const fx of state.fx) fx.t += dt;
  state.fx = state.fx.filter((fx) => fx.t < fx.life);
}
