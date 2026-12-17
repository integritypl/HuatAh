const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const { Window } = require('happy-dom');

async function boot(w, h, prefs, saved) {
  const win = new Window({ width: w, height: h, url: 'https://example.test/', settings: { disableJavaScriptFileLoading: true, disableCSSFileLoading: true, navigator: { userAgent: 'test' } } });
  const errors = [];
  win.addEventListener('error', (e) => { const t = String(e.error || e.message); if (!/external stylesheet/.test(t)) errors.push(t); });
  win.console.error = (...a) => { const t = a.join(' '); if (!/external stylesheet/.test(t)) errors.push(t); };
  win.localStorage.setItem('huat.prefs.v1', JSON.stringify(Object.assign({ sound: false, speed: 400 }, prefs || {})));
  if (saved) win.localStorage.setItem('huat.save.v1', saved);
  const html = fs.readFileSync(__dirname + '/../dist/index.html', 'utf8');
  win.document.write(html);
  await win.happyDOM.waitUntilComplete();
  return { win, doc: win.document, errors };
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function drive(win, doc, maxSteps = 6000, choose = {}) {
  const hk = win.__huat;
  let steps = 0, picks = 0, buys = 0, cards = 0, deals = 0, debts = 0, trades = 0, manages = 0;
  while (steps++ < maxSteps) {
    await sleep(2);
    if (hk.S && hk.S.phase === 'over') break;
    const m = doc.querySelector('#modal.show');
    if (m) {
      const id = (s) => m.querySelector(s);
      if (id('#yes') || id('#no')) { if (id('#yes') && !id('#yes').disabled && steps % 3) { id('#yes').click(); buys++; } else id('#no').click(); continue; }
      if (id('.cardbox #ok')) { id('#ok').click(); cards++; continue; }
      if (id('[data-ang]')) { const bs = [...m.querySelectorAll('[data-ang]')].filter((b) => !b.disabled); if (bs.length) { bs[steps % bs.length].click(); picks++; } continue; }
      if (id('#y') && id('#n')) { (steps % 2 ? id('#y') : id('#n')).click(); deals++; continue; }
      if (id('#pay')) { debts++; if (!id('#pay').disabled) id('#pay').click(); else if (debts % 2) id('#auto').click(); else id('#gg').click(); continue; }
      if (id('#again')) break;
      if (id('#x')) { id('#x').click(); continue; }
      continue;
    }
    if (hk.busy) continue;
    const acts = [...doc.querySelectorAll('#acts button')];
    if (!acts.length) continue;
    // sometimes open manager and build, sometimes trade
    if (choose.extras && steps % 37 === 0) {
      const mp = acts.find((b) => b.dataset.k === 'prop');
      if (mp) { mp.click(); manages++; await sleep(1); const mm = doc.querySelector('#modal.show'); const b = mm && [...mm.querySelectorAll('[data-a]')].find((x) => !x.disabled && x.dataset.a[0] === 'b'); if (b) b.click(); const x = doc.querySelector('#modal.show #x'); if (x) x.click(); continue; }
    }
    if (choose.extras && steps % 53 === 0) {
      const tb = acts.find((b) => b.dataset.k === 'trade');
      if (tb) { tb.click(); trades++; await sleep(1); let mm = doc.querySelector('#modal.show'); const c = mm.querySelector('[data-s="r"]'); if (c) c.click(); mm = doc.querySelector('#modal.show'); const plus = mm.querySelector('[data-c="g+"]'); if (plus) plus.click(); mm = doc.querySelector('#modal.show'); mm.querySelector('#go').click(); await sleep(1); const x = doc.querySelector('#modal.show #x'); if (x) x.click(); continue; }
    }
    const main = acts.find((b) => b.classList.contains('big') && !b.disabled) || acts.find((b) => !b.disabled);
    if (main) main.click();
  }
  return { steps, picks, buys, cards, deals, debts, trades, manages };
}

for (const [w, h] of [[747, 253], [932, 430], [390, 844]]) {
  test(`full game at ${w}x${h} with a human and 2 bots, no script errors`, async () => {
    const { win, doc, errors } = await boot(w, h, { len: 15 });
    assert.ok(doc.querySelector('#setup #go'), 'setup screen shows');
    doc.querySelector('#setup #go').click();
    await sleep(5);
    assert.strictEqual(doc.querySelectorAll('.cell').length, 36);
    const r = await drive(win, doc, 20000, { extras: true });
    const S = win.__huat.S;
    console.log(w + 'x' + h, JSON.stringify(r), 'phase', S && S.phase, 'round', S && S.round);
    assert.strictEqual(S.phase, 'over', 'game finished');
    assert.ok(doc.querySelector('#modal.show #again'), 'game over sheet');
    assert.deepStrictEqual(errors, []);
    // layout: board fits viewport
    const board = doc.querySelector('#board');
    const bw = parseFloat(board.style.width), bh = parseFloat(board.style.height);
    assert.ok(bw <= w && bh <= h, `board ${bw}x${bh} fits ${w}x${h}`);
    await win.happyDOM.close();
  });
}

test('pass-and-play with two people and saved game resumes', async () => {
  const { win, doc, errors } = await boot(747, 253, { len: 15, seats: [
    { name: 'Zac', kind: 'human', token: 0 }, { name: 'Wife', kind: 'human', token: 4 }, { name: 'Ah Beng', kind: 'bot', token: 3 }, { name: 'x', kind: 'off', token: 2 }] });
  doc.querySelector('#setup #go').click();
  await sleep(5);
  await drive(win, doc, 300);
  const saved = win.localStorage.getItem('huat.save.v1');
  assert.ok(saved, 'game saved');
  const st = JSON.parse(saved);
  assert.strictEqual(st.players.length, 3);
  assert.deepStrictEqual(errors, []);
  await win.happyDOM.close();
  const b = await boot(747, 253, {}, saved);
  assert.ok(b.doc.querySelector('#resume'), 'continue button shows');
  b.doc.querySelector('#resume').click();
  await sleep(5);
  assert.strictEqual(b.win.__huat.S.players[1].name, 'Wife');
  const r = await drive(b.win, b.doc, 20000);
  assert.strictEqual(b.win.__huat.S.phase, 'over');
  assert.deepStrictEqual(b.errors, []);
  await b.win.happyDOM.close();
});
