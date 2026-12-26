// A flame's flicker, from time and an id alone, so no two flames waver together and a frame is repeatable.
export function flicker(t, id) {
  return 0.92 + 0.05 * Math.sin(t * 13 + id * 2.1) + 0.03 * Math.sin(t * 31 + id * 5.7);
}
