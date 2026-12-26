// What lives in the chandlery's cellars, and what each costs a floor's danger budget. hp and dmg are
// floor-1 values; each floor multiplies them (see floor-danger.js). recover is the opening, in seconds,
// after each strike.
export const MONSTER_KINDS = {
  mothling: { name: 'Mothling', hp: 7, speed: 132, half: 7, dmg: 3, cost: 1, drips: 1, recover: 0.5, glow: '#ffd98a', note: 'drawn to any bright flame' },
  waxling: { name: 'Waxling', hp: 24, speed: 55, half: 12, dmg: 9, cost: 2, drips: 3, recover: 0.6, glow: '#ff5a6e', note: 'slow, slams the floor' },
  tallowrat: { name: 'Tallow Rat', hp: 10, speed: 120, half: 8, dmg: 5, cost: 1, drips: 1, recover: 0.45, glow: '#ffb070', note: 'leaps the gap in one bound' },
  sootcrawler: { name: 'Soot Crawler', hp: 16, speed: 96, half: 9, dmg: 5, cost: 2, drips: 2, recover: 0.35, glow: '#ff7a3a', note: 'its bite soots the glass: light −30%' },
  wickspider: { name: 'Wick Spider', hp: 14, speed: 90, half: 9, dmg: 6, cost: 2, drips: 2, recover: 0.6, glow: '#b4ff7a', note: 'spits web from afar: Wick walks at half pace' },
  shade: { name: 'Shade', hp: 18, speed: 120, half: 10, dmg: 8, cost: 3, drips: 3, recover: 0.5, glow: '#b48cff', note: 'cannot be cut in the dark' },
  tallowbrute: { name: 'Tallow Brute', hp: 44, speed: 60, half: 14, dmg: 12, cost: 4, drips: 5, recover: 0.8, heavy: true, glow: '#ffcf6a', note: 'sweeps a wide arc before it' },
  wisp: { name: 'Draught Wisp', hp: 15, speed: 85, half: 9, dmg: 11, cost: 3, drips: 3, recover: 0.7, glow: '#8ad8ff', note: 'gusts from afar, blows out sconces' },
  cinderimp: { name: 'Cinder Imp', hp: 16, speed: 100, half: 9, dmg: 10, cost: 3, drips: 3, recover: 0.6, glow: '#ff6a2a', note: 'lobs an ember where Wick stands' },
  snuffer: { name: 'Snuffer Bell', hp: 60, speed: 44, half: 15, dmg: 18, cost: 5, drips: 6, recover: 1, heavy: true, glow: '#ffc24a', note: 'a long slam that snuffs' },
  smokewraith: { name: 'Smoke Wraith', hp: 26, speed: 95, half: 11, dmg: 13, cost: 4, drips: 4, recover: 0.7, glow: '#e0e8ff', note: 'dashes straight through Wick' },
  gargoyle: { name: 'Wax Gargoyle', hp: 40, speed: 30, half: 12, dmg: 16, cost: 4, drips: 5, recover: 0.9, heavy: true, glow: '#d8d0ff', note: 'sits still until you come near, then leaps onto your spot' },
  wickleech: { name: 'Wick Leech', hp: 18, speed: 70, half: 8, dmg: 4, cost: 3, drips: 3, recover: 0.4, glow: '#ff8a5a', note: 'latches onto Wick and drinks the flame until cut or flared off' },
  belfrybat: { name: 'Belfry Bat', hp: 14, speed: 150, half: 9, dmg: 9, cost: 3, drips: 3, recover: 0.4, glow: '#ffcf70', note: 'swoops through Wick, then flits out of reach' },
  mothqueen: { name: 'The Moth Queen', hp: 70, speed: 70, half: 20, dmg: 8, cost: 0, drips: 14, recover: 0.7, boss: true, glow: '#ffe3a0', note: 'beats a ring of dust, calls her brood' },
  cisternmaw: { name: 'The Cistern Maw', hp: 100, speed: 45, half: 22, dmg: 9, cost: 0, drips: 18, recover: 0.8, heavy: true, boss: true, glow: '#9affd8', note: 'spews a long jet of tallow' },
  curator: { name: 'The Gallery Curator', hp: 150, speed: 80, half: 20, dmg: 14, cost: 0, drips: 22, recover: 0.7, boss: true, glow: '#c9a0ff', note: 'steps through shadow to your side' },
  galewarden: { name: 'The Gale Warden', hp: 170, speed: 60, half: 22, dmg: 15, cost: 0, drips: 26, recover: 0.9, boss: true, glow: '#a6e4ff', note: 'a gale that blows out the room' },
  kilnheart: { name: 'The Kiln Heart', hp: 220, speed: 38, half: 24, dmg: 19, cost: 0, drips: 30, recover: 1, heavy: true, boss: true, glow: '#ff7a2a', note: 'a widening blast of heat, hatches imps' },
  hollowbell: { name: 'The Hollow Bell', hp: 320, speed: 40, half: 26, dmg: 20, cost: 0, drips: 0, recover: 0.9, heavy: true, boss: true, last: true, glow: '#ffd36a', note: 'tolls up moths' },
};

/** The guardian waiting by the stairs of each floor; the Hollow Bell guards the Last Wick. */
export const FLOOR_BOSS = { 1: 'mothqueen', 2: 'cisternmaw', 3: 'curator', 4: 'galewarden', 5: 'kilnheart', 6: 'hollowbell' };

export const MONSTER_KIND_COUNT = Object.keys(MONSTER_KINDS).length;
