# Huat Ah!

A Singapore property-trading board game for the phone. Climb the ladder from BTO flats to resale, condos and landed property, collect rent, survive Kopi Talk and market news, and finish richest.

Play online: https://zackontherun.github.io/HuatAh/

Or open `index.html` (the whole game is one self-contained file).

Build from source: `node build.js` bundles `src/` into `dist/index.html`. Tests: `node --test test/*.test.js` (needs `npm install` for happy-dom).

### Steady rent

Tick **Steady rent** on the setup screen for a 10- or 25-round game. Leave it off for the original rules. In-progress games keep the rules they started with.

Each round ends with a bank payment to every player for their unmortgaged homes. The payment is based on list price, rounded to the nearest $10k per home. A single property earns 1%, a complete set earns 2%, one to four storeys earn 3–6%, and a tower earns 8%. Buildings of three storeys or more charge about 35% less landing rent. News and final-round multipliers affect landing rent only.

### What's new in 1.2

- **BTO Ballot start** (on by default): everyone begins with 2 HDB homes in different estates, paid from their starting money, so trading starts in round 1.
- Bots value a set by how many rounds are left, and may ask for a little more instead of a flat no.
- Bot turns run faster; your own turns and big moments stay at normal speed.
- Breaking news is rumoured one round ahead and lasts 3 rounds.
- Kopi Talk lobangs: take a gamble or play safe.
- Rare wild events: en bloc jackpot, Ah Gong's inheritance, circuit breaker, property bubble.
- Big rent payments get a bigger show.
- The GitHub site counts games anonymously with GoatCounter (no cookies, no names). `node tools/metrics.js 2000 1` prints bot-game stats.

### Checking a change

Run `npm install`, then `npm test` to build and test. Copy `dist/index.html` to the root `index.html` for GitHub Pages. Run `node test/balance.js` for 10,000 seeded three-bot games comparing both rulesets. Half the seeds use Kiasu bots and half use Chill bots.
