// Each floor of the descent has its own name and its own wax-and-stone palette.
export const FLOOR_THEMES = [
  null,
  { name: "The Chandler's Cellar", floorA: '#4d3448', floorB: '#432c3f', grout: '#2a1a28', wallTop: '#664358', wallFace: '#301c2b', drip: '#ecd6a8', ambient: '#3a2838', door: '#3f7a6c', puddles: 0 },
  { name: 'The Tallow Cistern', floorA: '#34444d', floorB: '#2d3b43', grout: '#172128', wallTop: '#44606b', wallFace: '#1b2a31', drip: '#d9e3c9', ambient: '#20343b', door: '#7a6a3f', puddles: 0.14 },
  { name: 'The Shade Gallery', floorA: '#3d3156', floorB: '#352a4b', grout: '#1d1630', wallTop: '#55427a', wallFace: '#22193c', drip: '#e2d0f0', ambient: '#2b2142', door: '#6f7a3f', puddles: 0 },
  { name: 'The Draught Stair', floorA: '#30405b', floorB: '#2a3850', grout: '#162034', wallTop: '#465c84', wallFace: '#1a253a', drip: '#d2e4f4', ambient: '#1c2840', door: '#8a5a3a', puddles: 0.05 },
  { name: 'The Soot Kilns', floorA: '#48312a', floorB: '#3d2a24', grout: '#221613', wallTop: '#66402f', wallFace: '#2b1812', drip: '#f2c28c', ambient: '#36201a', door: '#3f6a7a', puddles: 0 },
  { name: 'The Hollow Belfry', floorA: '#4c3f2b', floorB: '#413625', grout: '#261e14', wallTop: '#776139', wallFace: '#2e2416', drip: '#f6de9e', ambient: '#352a18', door: '#5a3f7a', puddles: 0 },
];

export const themeOf = (n) => FLOOR_THEMES[Math.max(1, Math.min(n, FLOOR_THEMES.length - 1))];
