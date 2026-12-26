// Each floor of the descent has its own name and its own wax-and-stone palette.
export const FLOOR_THEMES = [
  null,
  // cap: the top of a wall seen from above; face: its tall front; base: the dark foot where it meets
  // the floor; sconce: the colour this floor's candles burn (rgb); ambient: the cool light the room
  // keeps where no flame reaches, so the unlit parts stay a deep colour and never go brown-black.
  { name: "The Chandler's Cellar", floorA: '#8e4f72', floorB: '#7f4566', grout: '#4a2342', cap: '#b9789a', face: '#7a3c62', base: '#3a1630', drip: '#ffe2a8', ambient: '#8e78c4', sconce: '255,196,104', door: '#3f9a84', puddles: 0 },
  { name: 'The Tallow Cistern', floorA: '#2e7f7c', floorB: '#28716f', grout: '#10403f', cap: '#55b2a8', face: '#1f6061', base: '#0c2c30', drip: '#e2f3c8', ambient: '#609cba', sconce: '196,255,150', door: '#b08a3a', puddles: 0.14 },
  // The gallery: an indigo floor between magenta walls, its candles amber against the cool dark.
  { name: 'The Shade Gallery', floorA: '#3c58a8', floorB: '#354e98', grout: '#1a2658', cap: '#c070d6', face: '#6a2e8e', base: '#2a1042', drip: '#ffe6b0', ambient: '#7a72d0', sconce: '255,186,96', door: '#e0a040', puddles: 0 },
  { name: 'The Draught Stair', floorA: '#3a66b0', floorB: '#335c9e', grout: '#18305e', cap: '#649ae0', face: '#264a8a', base: '#102246', drip: '#e2f0ff', ambient: '#6a8ad2', sconce: '176,222,255', door: '#b06a3a', puddles: 0.05 },
  // The kilns: a brick-red floor between soot-teal stone, so the fire's floor and the cool walls
  // are two colours, and the amber of a flame stands off both.
  { name: 'The Soot Kilns', floorA: '#9a4230', floorB: '#88392a', grout: '#521a10', cap: '#3f9a98', face: '#1f5a60', base: '#0a262c', drip: '#ffd29a', ambient: '#6a78b0', sconce: '255,140,56', door: '#3f8aa0', puddles: 0 },
  { name: 'The Hollow Belfry', floorA: '#8e7e2e', floorB: '#7f7028', grout: '#423a0c', cap: '#c4b052', face: '#5e5018', base: '#2c2408', drip: '#fff0b0', ambient: '#8aa08c', sconce: '255,232,140', door: '#7a4aa0', puddles: 0 },
];

export const themeOf = (n) => FLOOR_THEMES[Math.max(1, Math.min(n, FLOOR_THEMES.length - 1))];
