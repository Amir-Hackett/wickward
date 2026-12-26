// A blow pushes its target away from where it came from.
export function knockback(body, fromX, fromY, power) {
  const dx = body.x - fromX;
  const dy = body.y - fromY;
  const d = Math.hypot(dx, dy) || 1;
  body.vx = (dx / d) * power;
  body.vy = (dy / d) * power;
}
