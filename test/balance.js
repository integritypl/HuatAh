// node test/balance.js [seeds per length] — both modes use the same seeds.
const H = require('../src/engine.js');
const runs = Number(process.argv[2] || 2500);
for (const maxRounds of [10, 25]) {
  for (const steady of [false, true]) {
    const wins = [0, 0, 0];
    let bankruptcies = 0, totalLeases = 0, huge = 0, towerGames = 0;
    for (let seed = 1; seed <= runs; seed++) {
      const players = wins.map((_, i) => ({ name: 'Bot ' + i, kind: 'bot' }));
      const s = H.newGame({players, maxRounds, steady, botStyle: seed % 2 ? 'chill' : 'kiasu'}, seed);
      let steps = 0, peakRent = 0, tower = false;
      while (s.phase !== 'over') {
        if (++steps > 5000) throw new Error('Stalled on seed ' + seed);
        for (const e of H.botStep(s)) {
          if (e.t === 'rent') peakRent = Math.max(peakRent, e.amt);
          if (e.t === 'build' && e.lvl === 5) tower = true;
        }
      }
      wins[s.winner]++;
      if (s.players.some(p => p.out)) bankruptcies++;
      if (peakRent >= H.START_CASH) huge++;
      if (tower) towerGames++;
      totalLeases += s.players.reduce((v,p) => v + (p.leases || 0),0);
    }
    console.log({maxRounds,steady,runs,wins,bankruptcies,huge,towerGames,
      averageLeasePerPlayer: Math.round(totalLeases / (runs * 3))});
  }
}
