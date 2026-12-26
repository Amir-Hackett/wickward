// A flame's flicker, from time and an id alone, so no two flames waver together and a frame is repeatable.
// Two sines of unrelated speed keep it from looking like a pulse; it stays within 0.84 to 1.
export function flicker(t, id) {
  return 0.92 + 0.05 * Math.sin(t * 13 + id * 2.1) + 0.03 * Math.sin(t * 31 + id * 5.7);
}
