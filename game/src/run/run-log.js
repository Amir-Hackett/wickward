// The story of one descent, kept as it happens, for the results screen. Plain numbers and names only,
// so it can be printed or compared in a test.
export function newRunLog() {
  return {
    floorsReached: 1, floors: {}, roomsEntered: 0, doorsOpened: 0, sealsMelted: 0,
    sconcesLit: 0, sconcesBlown: 0, flareSeconds: 0, kills: {}, gearFound: [], drippingsEarned: 0,
    boonsTaken: [], cause: null, diedOn: null, won: false, time: 0,
  };
}

export function logFloor(log, floor) {
  log.floorsReached = Math.max(log.floorsReached, floor.number);
  log.floors[floor.number] = {
    name: floor.theme.name, rooms: floor.rooms.length, entered: 0,
    seals: floor.doors.filter((d) => d.sealed).length,
  };
}
