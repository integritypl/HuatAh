// Win share per character power in 4-bot games (fair share 25%).
const H = require('../src/engine.js');
const N = +process.argv[2] || 2000, R = +process.argv[3] || 10;
const games = Array(12).fill(0), wins = Array(12).fill(0);
for (let seed = 1; seed <= N; seed++) {
  const toks = []; let x = seed * 2654435761 >>> 0;
  const rnd = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  while (toks.length < 4) { const t = Math.floor(rnd() * 12); if (!toks.includes(t)) toks.push(t); }
  const s = H.newGame({ players: toks.map((t, k) => ({ name: 'B' + k, kind: 'bot', token: t })), maxRounds: R, ballot: true }, seed);
  let st = 0;
  while (s.phase !== 'over' && st < 60000) { if (s.phase === 'deal') H.answerProposal(s, false); else H.botStep(s); st++; }
  toks.forEach((t) => games[t]++); if (s.winner >= 0) wins[toks[s.winner]]++;
}
H.POWERS.forEach((p, t) => console.log(p.key.padEnd(7), (100 * wins[t] / games[t]).toFixed(1) + '%', 'of', games[t]));
