// One frame, back to front: the seen floor, sconces, loot, monsters and Wick; then the light map with
// its shadows; then flames, cuts, sparks and wind-ups over the dark; then the quiet panels at the edges.
import { ZOOM } from '../core/tuning.js';
import { cameraFor } from './camera.js';
import { drawTiles } from './draw-tiles.js';
import { drawBedrock } from './draw-bedrock.js';
import { drawTrapBeds, drawTrapMarks } from './draw-traps.js';
import { drawForges } from './draw-forges.js';
import { drawSconces } from './draw-sconces.js';
import { drawLoot } from './draw-loot.js';
import { drawProps } from './draw-props.js';
import { drawMonsters } from './draw-monsters.js';
import { drawSnuffBursts } from './snuff-burst.js';
import { drawHero } from './draw-hero.js';
import { drawSwing } from './draw-swing.js';
import { drawSparks } from './draw-sparks.js';
import { drawTelegraphs } from './draw-telegraphs.js';
import { drawFx, drawBanners } from './draw-fx.js';
import { drawGlow, drawEyesInDark, drawLootGlow, drawMonsterRims } from './glow.js';
import { gatherLights } from '../light/light-sources.js';
import { drawLightmap } from '../light/lightmap.js';
import { drawHookLine } from '../ui/hook-line.js';
import { drawFlameMeter } from '../ui/flame-meter.js';
import { drawExploredMap } from '../ui/explored-map.js';
import { drawFloorBadge } from '../ui/floor-badge.js';
import { drawWornGear } from '../ui/worn-gear.js';
import { drawPackBar } from '../ui/pack-bar.js';
import { drawScopeStrip } from '../ui/scope-strip.js';
import { drawAimPreview } from '../ui/aim-preview.js';
import { drawTradeCaption, drawLightRings } from '../ui/trade-caption.js';
import { drawForecastPanel } from '../ui/forecast-panel.js';
import { drawDoorLabels } from '../ui/door-labels.js';
import { drawRegisterScreen } from '../ui/register-screen.js';
import { drawLootLabels } from '../ui/loot-labels.js';
import { drawPackPanel } from '../ui/pack-panel.js';
import { drawShrineScreen } from '../ui/shrine-screen.js';
import { drawResultsScreen } from '../ui/results-screen.js';
import { drawPauseScreen } from '../ui/pause-screen.js';
import { drawTitleScreen } from '../ui/title-screen.js';
import { wornStats } from '../gear/gear-stats.js';

export function drawFrame(ctx, state, view) {
  if (!state.stats) state.stats = wornStats(state.hero);
  const cam = cameraFor(state);
  drawBedrock(ctx, state, cam);
  ctx.save();
  ctx.scale(ZOOM, ZOOM);
  drawTiles(ctx, state, cam);
  drawTrapBeds(ctx, state, cam);
  drawForges(ctx, state, cam);
  drawSconces(ctx, state, cam);
  drawProps(ctx, state, cam);
  drawLoot(ctx, state, cam);
  drawMonsters(ctx, state, cam);
  drawSnuffBursts(ctx, state, cam);
  drawHero(ctx, state, cam);
  ctx.restore();
  drawLightmap(ctx, state, cam, gatherLights(state, cam));
  ctx.save();
  ctx.scale(ZOOM, ZOOM);
  drawMonsterRims(ctx, state, cam);
  drawGlow(ctx, state, cam);
  drawLootGlow(ctx, state, cam);
  drawEyesInDark(ctx, state, cam);
  drawTrapMarks(ctx, state, cam);
  drawTelegraphs(ctx, state, cam);
  drawSwing(ctx, state, cam);
  drawSparks(ctx, state, cam);
  const playing = view.screen !== 'title';
  if (playing && state.screen === 'play' && !state.packOpen && !view.paused) drawAimPreview(ctx, state, cam);
  if (playing && state.screen === 'play') drawLightRings(ctx, state, cam);
  if (playing && state.screen === 'play') drawDoorLabels(ctx, state, cam);
  if (playing) drawLootLabels(ctx, state, cam);
  if (playing) drawFx(ctx, state, cam);
  ctx.restore();
  if (!playing) {
    drawTitleScreen(ctx, view.clock);
    return;
  }
  drawHookLine(ctx);
  // The results lay their own story over the room the run ended in, so the panels step aside.
  if (state.screen === 'results') {
    drawResultsScreen(ctx, state);
    return;
  }
  drawBanners(ctx, state);
  drawFlameMeter(ctx, state);
  drawFloorBadge(ctx, state, drawExploredMap(ctx, state));
  drawWornGear(ctx, state);
  drawPackBar(ctx, state);
  drawScopeStrip(ctx);
  if (!state.packOpen && !state.registerOpen && state.screen === 'play') {
    drawForecastPanel(ctx, state);
    drawTradeCaption(ctx, state);
  }
  if (state.packOpen) drawPackPanel(ctx, state);
  if (state.registerOpen && state.screen === 'play') drawRegisterScreen(ctx, state);
  if (state.screen === 'shrine') drawShrineScreen(ctx, state);
  if (view.paused) drawPauseScreen(ctx);
}
