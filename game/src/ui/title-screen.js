// The title over the first room of a fresh descent: the name, the one idea, and every control. The
// name breathes with the same warm glow as Wick's flame.
import { PALETTE, SERIF } from '../render/palette.js';
import { HOOK_LINE } from './hook-line.js';
import { SCOPE_LINE } from './scope-strip.js';
import { CONTROLS } from './help-line.js';
import { plate, label } from './ui-kit.js';

export function drawTitleScreen(ctx, t) {
  ctx.fillStyle = 'rgba(8,4,10,0.55)';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.textAlign = 'center';
  ctx.font = `bold 92px ${SERIF}`;
  ctx.fillStyle = PALETTE.flame;
  ctx.shadowColor = 'rgba(255,150,60,0.8)';
  ctx.shadowBlur = 30 + Math.sin(t * 3) * 8;
  ctx.fillText('WICKWARD', 640, 150);
  ctx.shadowBlur = 0;
  label(ctx, HOOK_LINE, 640, 196, 22, PALETTE.text, 'center', 'italic 600', SERIF);
  label(ctx, 'Wick, a living candle, goes down through the chandlery cellars to light the Last Wick under the Hollow Bell.', 640, 228, 17, PALETTE.textDim, 'center', '600');
  plate(ctx, 230, 254, 820, 350, 0.8);
  CONTROLS.forEach(([key, what], i) => {
    label(ctx, key, 500, 284 + i * 28, 17, PALETTE.gold, 'right', '800');
    label(ctx, what, 518, 284 + i * 28, 17, PALETTE.text, 'left', '600');
  });
  const pulse = 0.6 + 0.4 * Math.sin(t * 4);
  label(ctx, 'Press Enter or click to light the wick', 640, 636, 24, `rgba(255,211,107,${pulse})`, 'center', '800');
  label(ctx, SCOPE_LINE, 640, 676, 14, PALETTE.textDim, 'center', '600');
}
