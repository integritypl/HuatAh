// Dumps a mid-game layout as JSON so tools/render.py can draw a preview picture.
const fs = require('fs');
const { Window } = require('happy-dom');
const [w, h, out] = [+process.argv[2], +process.argv[3], process.argv[4]];
(async () => {
  const win = new Window({ width: w, height: h, url: 'https://example.test/', settings: { disableJavaScriptFileLoading: true, disableCSSFileLoading: true } });
  win.localStorage.setItem('huat.prefs.v1', JSON.stringify({ sound: false, speed: 400 }));
  win.document.write(fs.readFileSync(__dirname + '/../dist/index.html', 'utf8'));
  await win.happyDOM.waitUntilComplete();
  const doc = win.document, hk = win.__huat;
  doc.querySelector('#setup #go').click();
  await new Promise((r) => setTimeout(r, 50));
  const S = hk.S;
  // fake a mid-game
  const own = { 1: 0, 3: 0, 6: 1, 8: 1, 9: 1, 11: 2, 14: 0, 5: 2, 15: 0, 19: 2, 24: 1, 29: 0, 34: 2, 10: 1 };
  for (const [i, o] of Object.entries(own)) S.own[i] = o;
  S.lvl[6] = 2; S.lvl[8] = 2; S.lvl[9] = 3; S.lvl[1] = 1; S.lvl[3] = 1; S.mort[19] = true;
  S.players[0].pos = 12; S.players[1].pos = 12; S.players[2].pos = 27; S.players[0].cash = 8450; S.players[1].cash = 4300; S.players[2].cash = 320;
  S.dice = [4, 3]; S.turn = 0; S.phase = 'roll'; S.round = 6;
  hk.sync(); hk.renderAll(); hk.placeAll();
  const box = (el) => ({ x: parseFloat(el.style.left) || 0, y: parseFloat(el.style.top) || 0, w: parseFloat(el.style.width) || 0, h: parseFloat(el.style.height) || 0 });
  const board = doc.querySelector('#board');
  const css = doc.documentElement.style;
  const data = {
    vw: w, vh: h, bw: parseFloat(board.style.width), bh: parseFloat(board.style.height), tiny: board.classList.contains('tiny'),
    fs: parseFloat(css.getPropertyValue('--fs')), u: parseFloat(css.getPropertyValue('--u')),
    cells: [...doc.querySelectorAll('.cell')].map((c) => ({ ...box(c), cls: c.className, oc: c.style.getPropertyValue('--oc'), band: c.querySelector('.band').style.display === 'none' ? null : { bg: c.querySelector('.band').style.background, st: c.querySelectorAll('.band .st').length, tw: c.querySelectorAll('.band .tw').length }, nm: c.querySelector('.nm').textContent, one: c.querySelector('.nm').classList.contains('one'), ic: c.querySelector('.ic').innerHTML, ob: c.querySelector('.ob') ? c.querySelector('.ob').innerHTML : null, pr: c.querySelector('.pr').style.display === 'none' ? null : { svg: c.querySelector('.pr .pt') ? c.querySelector('.pr .pt').innerHTML : null, t: c.querySelector('.pr').textContent, cls: c.querySelector('.pr').className, bg: c.querySelector('.pr').style.background } })),
    toks: [...doc.querySelectorAll('.tok')].map((t) => ({ ...box(t), svg: t.innerHTML, me: t.classList.contains('me'), pc: t.style.getPropertyValue('--pc') })),
    mid: { ...box(doc.querySelector('#mid')), cls: doc.querySelector('#mid').className },
    players: S.players.map((p, k) => ({ name: p.name, cash: doc.querySelector('#pl' + k + ' .cash').textContent, tag: (doc.querySelector('#pl' + k + ' .tag') || {}).textContent || '', on: doc.querySelector('#pl' + k).classList.contains('on'), svg: doc.querySelector('#pl' + k + ' .tk').innerHTML, color: p.color })),
    dice: S.dice, msg: doc.querySelector('#msg .tx').textContent, who: doc.querySelector('#msg .who').innerHTML,
    acts: [...doc.querySelectorAll('#acts button')].map((b) => ({ t: b.textContent, cls: b.className })),
    speed: doc.querySelector('#bSpeed').textContent,
  };
  fs.writeFileSync(out, JSON.stringify(data));
  await win.happyDOM.close();
  process.exit(0);
})();
