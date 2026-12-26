// One monster's turn: knock-back slides, a wind-up ripens into a strike, a recovery runs out, and
// otherwise the monster's own kind decides what it does.
import { dist } from '../core/geometry.js';
import { moveBody } from '../core/move-body.js';
import { lineOfSight } from '../core/line-of-sight.js';
import { resolveStrike } from './telegraph.js';
import { mothlingTurn } from './mothling.js';
import { waxlingTurn } from './waxling.js';
import { sootCrawlerTurn, sootCrawlerStrike } from './soot-crawler.js';
import { shadeTurn, shadeStrike } from './shade.js';
import { wispTurn, wispStrike } from './draught-wisp.js';
import { snufferTurn } from './snuffer-bell.js';
import { hollowBellTurn, hollowBellStrike } from './hollow-bell.js';
import { tallowRatTurn, tallowRatStrike } from './tallow-rat.js';
import { wickSpiderTurn, wickSpiderStrike } from './wick-spider.js';
import { tallowBruteTurn } from './tallow-brute.js';
import { cinderImpTurn, cinderImpStrike } from './cinder-imp.js';
import { smokeWraithTurn, smokeWraithStrike } from './smoke-wraith.js';
import { mothQueenTurn, mothQueenStrike } from './moth-queen.js';
import { cisternMawTurn } from './cistern-maw.js';
import { curatorTurn } from './gallery-curator.js';
import { galeWardenTurn, galeWardenStrike } from './gale-warden.js';
import { kilnHeartTurn, kilnHeartStrike } from './kiln-heart.js';
import { belfryBatTurn, belfryBatStrike } from './belfry-bat.js';
import { waxGargoyleTurn, waxGargoyleStrike } from './wax-gargoyle.js';
import { wickLeechTurn, wickLeechStrike } from './wick-leech.js';

const TURNS = {
  mothling: mothlingTurn, waxling: waxlingTurn, sootcrawler: sootCrawlerTurn, shade: shadeTurn, wisp: wispTurn, snuffer: snufferTurn, hollowbell: hollowBellTurn,
  tallowrat: tallowRatTurn, wickspider: wickSpiderTurn, tallowbrute: tallowBruteTurn, cinderimp: cinderImpTurn, smokewraith: smokeWraithTurn,
  mothqueen: mothQueenTurn, cisternmaw: cisternMawTurn, curator: curatorTurn, galewarden: galeWardenTurn, kilnheart: kilnHeartTurn,
  belfrybat: belfryBatTurn, gargoyle: waxGargoyleTurn, wickleech: wickLeechTurn,
};
const STRIKES = {
  sootcrawler: sootCrawlerStrike, shade: shadeStrike, wisp: wispStrike, hollowbell: hollowBellStrike,
  tallowrat: tallowRatStrike, wickspider: wickSpiderStrike, cinderimp: cinderImpStrike, smokewraith: smokeWraithStrike,
  mothqueen: mothQueenStrike, galewarden: galeWardenStrike, kilnheart: kilnHeartStrike,
  belfrybat: belfryBatStrike, gargoyle: waxGargoyleStrike, wickleech: wickLeechStrike,
};

/** A sleeping monster wakes when it can see Wick this close: further when Wick flares. */
export const WAKE_REACH = { calm: 300, flaring: 480 };

function wake(state, m) {
  const h = state.hero;
  const reach = h.flaring ? WAKE_REACH.flaring : WAKE_REACH.calm;
  if (dist(m.x, m.y, h.x, h.y) < reach && lineOfSight(state.floor, m.x, m.y, h.x, h.y)) m.awake = true;
}

export function monsterTurn(state, m, dt) {
  if (m.vx !== 0 || m.vy !== 0) {
    moveBody(state.floor, m, m.vx * dt, m.vy * dt);
    m.vx *= 0.82;
    m.vy *= 0.82;
    if (Math.abs(m.vx) + Math.abs(m.vy) < 8) { m.vx = 0; m.vy = 0; }
  }
  m.hurt = Math.max(0, m.hurt - dt);
  m.cool -= dt;
  m.struckT = Math.max(0, m.struckT - dt);
  if (m.state === 'windup') {
    m.timer -= dt;
    if (m.timer <= 0) {
      const hit = resolveStrike(state, m);
      STRIKES[m.kind]?.(state, m, hit);
    }
    return;
  }
  if (m.state === 'recover') {
    m.timer -= dt;
    if (m.timer <= 0) m.state = 'hunt';
    return;
  }
  if (!m.awake) wake(state, m);
  if (m.awake || m.kind === 'mothling') TURNS[m.kind](state, m, dt);
}
