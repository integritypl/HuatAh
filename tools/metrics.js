// node tools/metrics.js [games] [ballot 0/1] — game-flow metrics for 3 bots, Steady rent on.
const H = require('../src/engine.js');
const runs = +(process.argv[2] || 2000), ballot = process.argv[3] === '1';
function one(seed, maxRounds, noTrade) {
  const s = H.newGame({ players: [0, 1, 2].map(i => ({ name: 'B' + i, kind: 'bot' })), maxRounds, steady: true, botStyle: 'kiasu', ballot }, seed);
  const m = { set: 0, trade: 0, trade5: 0, tower: 0, devRent: 0, newsHit: 0, newsRent: 0 };
  let lead = -1, steps = 0, curNews = null, hit = false;
  const closeNews = () => { if (curNews) { m.newsRent++; if (hit) m.newsHit++; } curNews = null; hit = false; };
  while (s.phase !== 'over') {
    if (++steps > 20000) throw new Error('stall ' + seed);
    if (s.phase === 'deal') { H.answerProposal(s, false); continue; }
    if (noTrade != null && s.turn === noTrade) s.tradeTurn = s.turns;
    if (s.maxRounds && s.round === s.maxRounds && lead < 0 && s.turn === 0) { let b = -1, bv = -1e9; s.players.forEach((p, k) => { const v = H.netWorth(s, k); if (!p.out && v > bv) { bv = v; b = k; } }); lead = b; }
    const before = s.news;
    for (const e of H.botStep(s)) {
      if (e.t === 'set' && e.g !== 'MRT') m.set = 1;
      if (e.t === 'trade') { m.trade = 1; if (s.round <= 5) m.trade5 = 1; }
      if (e.t === 'build' && e.lvl === 5) m.tower = 1;
      if (e.t === 'rent' && H.SQ[e.i].type === 'prop' && s.lvl[e.i] > 0) m.devRent = 1;
      if (e.t === 'news') { closeNews(); if (s.news && s.news.m) curNews = s.news; }
      if (e.t === 'newsEnd') closeNews();
      if (e.t === 'rent' && curNews && s.news === curNews && H.SQ[e.i].type === 'prop' && curNews.g.includes(H.SQ[e.i].group)) hit = true;
    }
  }
  closeNews();
  m.bankrupt = s.players.some(p => p.out) ? 1 : 0;
  m.flip = lead >= 0 && lead !== s.winner ? 1 : 0;
  m.winner = s.winner;
  return m;
}
for (const len of [10, 25]) {
  const tot = {}; let nr = 0, nh = 0;
  for (let seed = 1; seed <= runs; seed++) { const m = one(seed, len); for (const k in m) if (k !== 'winner') tot[k] = (tot[k] || 0) + m[k]; }
  const pct = (k) => (100 * tot[k] / runs).toFixed(1) + '%';
  console.log(`${len} rounds, ballot ${ballot}: set ${pct('set')} trade ${pct('trade')} trade<=r5 ${pct('trade5')} tower ${pct('tower')} devRent ${pct('devRent')} bankrupt ${pct('bankrupt')} finalFlip ${pct('flip')} newsHit ${(100 * tot.newsHit / tot.newsRent).toFixed(1)}%`);
  // never-initiate-trades strategy, rotated through seats
  let w = 0, g = 0;
  for (let seed = 1; seed <= runs; seed++) { const seat = seed % 3; const m = one(seed + 100000, len, seat); g++; if (m.winner === seat) w++; }
  console.log(`  bot that never starts trades wins ${(100 * w / g).toFixed(1)}% (fair share 33.3%)`);
}
