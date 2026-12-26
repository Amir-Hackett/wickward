// What every monster is about to do, marked on the ground: the outline is where it will land, the
// fill grows until it lands. Drawn over the dark, so a wind-up can always be read.
function shapePath(ctx, g, cam) {
  const x = g.x - cam.x;
  const y = g.y - cam.y;
  ctx.beginPath();
  if (g.type === 'circle') ctx.arc(x, y, g.r, 0, Math.PI * 2);
  else if (g.type === 'cone') { ctx.moveTo(x, y); ctx.arc(x, y, g.range, g.angle - g.spread, g.angle + g.spread); ctx.closePath(); }
  else if (g.type === 'line') {
    const c = Math.cos(g.angle);
    const s = Math.sin(g.angle);
    const w = g.width / 2;
    ctx.moveTo(x - s * w, y + c * w);
    ctx.lineTo(x - s * w + c * g.length, y + c * w + s * g.length);
    ctx.lineTo(x + s * w + c * g.length, y - c * w + s * g.length);
    ctx.lineTo(x + s * w, y - c * w);
    ctx.closePath();
  }
}

export function drawTelegraphs(ctx, state, cam) {
  ctx.save();
  for (const m of state.monsters) {
    if (m.state === 'windup' && m.attack) {
      const p = 1 - m.timer / m.windup;
      const cold = m.attack.draught;
      shapePath(ctx, m.attack, cam);
      ctx.fillStyle = cold ? `rgba(140,220,255,${0.08 + p * 0.22})` : `rgba(255,70,50,${0.08 + p * 0.24})`;
      ctx.fill();
      ctx.strokeStyle = cold ? 'rgba(170,235,255,0.8)' : 'rgba(255,110,80,0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      if (m.attack.type === 'circle') {
        ctx.beginPath();
        ctx.arc(m.attack.x - cam.x, m.attack.y - cam.y, m.attack.r * p, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,200,160,0.7)';
        ctx.stroke();
      } else if (p > 0.7) {
        // The last moment before it lands: the outline goes solid.
        shapePath(ctx, m.attack, cam);
        ctx.strokeStyle = cold ? 'rgba(220,250,255,0.9)' : 'rgba(255,200,170,0.9)';
        ctx.stroke();
      }
    } else if (m.struckT > 0 && m.struck) {
      // Where it landed flashes: a thin wash and a bright edge, so what stands inside still reads.
      shapePath(ctx, m.struck, cam);
      const c = m.struck.draught ? '200,245,255' : '255,150,100';
      ctx.fillStyle = `rgba(${c},${Math.min(0.22, m.struckT * 0.7)})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${c},${Math.min(0.9, m.struckT * 3)})`;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  ctx.restore();
}
