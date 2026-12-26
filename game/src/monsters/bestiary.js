// What lives in the chandlery's cellars, and what each costs a floor's danger budget. hp and dmg are
// floor-1 values; each floor multiplies them (see floor-danger.js). recover is the opening, in seconds,
// after each strike.
export const MONSTER_KINDS = {
  mothling: { name: 'Mothling', hp: 7, speed: 132, half: 7, dmg: 3, cost: 1, drips: 1, recover: 0.5, note: 'drawn to any bright flame' },
  waxling: { name: 'Waxling', hp: 24, speed: 55, half: 12, dmg: 9, cost: 2, drips: 3, recover: 0.6, note: 'slow, slams the floor' },
  sootcrawler: { name: 'Soot Crawler', hp: 16, speed: 96, half: 9, dmg: 5, cost: 2, drips: 2, recover: 0.35, note: 'its bite soots the glass: light −30%' },
  shade: { name: 'Shade', hp: 18, speed: 120, half: 10, dmg: 8, cost: 3, drips: 3, recover: 0.5, note: 'cannot be cut in the dark' },
  wisp: { name: 'Draught Wisp', hp: 15, speed: 85, half: 9, dmg: 11, cost: 3, drips: 3, recover: 0.7, note: 'gusts from afar, blows out sconces' },
  snuffer: { name: 'Snuffer Bell', hp: 60, speed: 44, half: 15, dmg: 18, cost: 5, drips: 6, recover: 1, heavy: true, note: 'a long slam that snuffs' },
  hollowbell: { name: 'The Hollow Bell', hp: 320, speed: 40, half: 26, dmg: 20, cost: 0, drips: 0, recover: 0.9, heavy: true, boss: true, note: 'tolls up moths' },
};

export const MONSTER_KIND_COUNT = Object.keys(MONSTER_KINDS).length;
