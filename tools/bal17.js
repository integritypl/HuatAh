// Character win rates and "rent on a built-up place" rate, 3 bots, powers on.
const H = require('../src/engine.js');
const N = +process.argv[2] || 1200, LENS = (process.argv[3] || '10,15,25').split(',').map(Number);
for (const len of LENS) {
  const app = Array(12).fill(0), win = Array(12).fill(0); let built = 0, lead = 0, coe = 0, trades = 0;
  for (let g = 0; g < N; g++) {
    const toks = [g % 12, (g * 5 + 1) % 12, (g * 7 + 3) % 12];
    if (new Set(toks).size < 3) toks[2] = (toks[2] + 1) % 12, toks[1] === toks[2] && (toks[2] = (toks[2] + 1) % 12);
    const s = H.newGame({ players: toks.map((t, k) => ({ name: 'B' + k, kind: 'bot', token: t })), maxRounds: len, ballot: true, auctions: true, powers: true, botStyle: 'kiasu' }, 1000 + g * 31 + len);
    let n = 0, sawBuilt = false, sawCoe = false, prevLead = -1, changes = 0, finalChange = false;
    while (s.phase !== 'over' && n++ < 60000) {
      const ev = H.botStep(s);
      for (const e of ev) {
        if (e.t === 'rent' && e.i != null && (s.lvl[e.i] || 0) > 0) sawBuilt = true;
        if (e.t === 'coeReveal' && e.winner >= 0) sawCoe = true;
      }
      if (H.finalRound(s)) { let b = -1, bv = -1; s.players.forEach((p, k) => { if (!p.out) { const v = H.netWorth(s, k); if (v > bv) { bv = v; b = k; } } }); if (prevLead >= 0 && b !== prevLead) finalChange = true; prevLead = b; }
    }
    toks.forEach((t) => app[t]++); if (s.winner >= 0) win[toks[s.winner]]++;
    if (sawBuilt) built++; if (finalChange) lead++; if (sawCoe) coe++;
  }
  console.log('len', len, '| built-rent', (100 * built / N).toFixed(1) + '%', '| final-round lead change', (100 * lead / N).toFixed(1) + '%', '| COE won', (100 * coe / N).toFixed(1) + '%');
  console.log('  ' + H.POWERS.map((p, t) => p.key + ' ' + (100 * win[t] / Math.max(1, app[t])).toFixed(1)).join(' | '));
}
