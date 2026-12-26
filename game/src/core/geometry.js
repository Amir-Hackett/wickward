// Small shared maths: distances, angles, clamps and blends. Angles are radians, 0 pointing east,
// growing clockwise on screen (y runs down).
export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export const dist = (ax, ay, bx, by) => Math.hypot(bx - ax, by - ay);
export const lerp = (a, b, t) => a + (b - a) * t;
export const angleTo = (ax, ay, bx, by) => Math.atan2(by - ay, bx - ax);

/** The signed gap from angle a to angle b, in -PI..PI. */
export function angleGap(a, b) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return d;
}
