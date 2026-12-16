/* Huat Ah! art: small inline SVG drawings. All original. */
var Art = (() => {
  const svg = (inner, vb = '0 0 40 40') => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
  const TOKENS = [
    { name: 'Durian', color: '#5f9e2f', g: `<circle cx="20" cy="20" r="19" fill="#5f9e2f"/><g fill="#a7d36b">${[...Array(12)].map((_, k) => { const a = k * Math.PI / 6, x = 20 + Math.cos(a) * 13, y = 21 + Math.sin(a) * 12; return `<path d="M${x - 3} ${y + 2}L${x} ${y - 4}L${x + 3} ${y + 2}Z"/>`; }).join('')}</g><ellipse cx="20" cy="21" rx="9" ry="8" fill="#c4e27a"/><path d="M20 12v-6" stroke="#6b4a1f" stroke-width="3" stroke-linecap="round"/><circle cx="17" cy="20" r="1.6" fill="#2d3b12"/><circle cx="23" cy="20" r="1.6" fill="#2d3b12"/><path d="M17 24q3 2 6 0" stroke="#2d3b12" stroke-width="1.4" fill="none"/>` },
    { name: 'Kopi', color: '#8b5a2b', g: `<circle cx="20" cy="20" r="19" fill="#8b5a2b"/><path d="M11 16h16l-2 14a3 3 0 0 1-3 2.5h-6a3 3 0 0 1-3-2.5z" fill="#fff"/><path d="M27 19h2.5a3 3 0 0 1 0 6H26" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M12 17h14v3H12z" fill="#c78b4a"/><path d="M16 13q-2-3 0-5M21 13q-2-3 0-5" stroke="#f3dcc0" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M15 25h8" stroke="#e0b48a" stroke-width="1.6"/>` },
    { name: 'Otter', color: '#6d4c35', g: `<circle cx="20" cy="20" r="19" fill="#3aa0c8"/><circle cx="11" cy="12" r="4" fill="#7a5238"/><circle cx="29" cy="12" r="4" fill="#7a5238"/><ellipse cx="20" cy="21" rx="12" ry="11" fill="#7a5238"/><ellipse cx="20" cy="25" rx="8" ry="6" fill="#e8cfa8"/><circle cx="15.5" cy="19" r="2" fill="#1d1d1d"/><circle cx="24.5" cy="19" r="2" fill="#1d1d1d"/><ellipse cx="20" cy="22.5" rx="2.6" ry="1.8" fill="#1d1d1d"/><path d="M20 24v2M17 27q3 2 6 0" stroke="#1d1d1d" stroke-width="1.2" fill="none"/>` },
    { name: 'Chilli Crab', color: '#d8342a', g: `<circle cx="20" cy="20" r="19" fill="#f6b23a"/><path d="M8 15q-3-6 3-8q-1 4 2 5zM32 15q3-6-3-8q1 4-2 5z" fill="#d8342a"/><ellipse cx="20" cy="23" rx="11" ry="8" fill="#d8342a"/><path d="M10 27l-4 4M30 27l4 4M12 30l-3 4M28 30l3 4" stroke="#d8342a" stroke-width="2.2" stroke-linecap="round"/><circle cx="16" cy="16" r="2.4" fill="#fff"/><circle cx="24" cy="16" r="2.4" fill="#fff"/><circle cx="16" cy="16" r="1.1" fill="#222"/><circle cx="24" cy="16" r="1.1" fill="#222"/><path d="M16 25q4 3 8 0" stroke="#7a1410" stroke-width="1.5" fill="none"/>` },
    { name: 'Ang Bao', color: '#c8102e', g: `<circle cx="20" cy="20" r="19" fill="#ffd54a"/><rect x="11" y="7" width="18" height="26" rx="2.5" fill="#c8102e"/><path d="M11 13l9 6 9-6" fill="#a50c24"/><circle cx="20" cy="22" r="5" fill="#ffd54a"/><path d="M18 22h4M20 20v4" stroke="#c8102e" stroke-width="1.6"/>` },
    { name: 'Train', color: '#20639b', g: `<circle cx="20" cy="20" r="19" fill="#20639b"/><rect x="10" y="8" width="20" height="21" rx="5" fill="#eef3f7"/><rect x="13" y="11" width="14" height="8" rx="2" fill="#2b3a4a"/><path d="M10 22h20" stroke="#e23b3b" stroke-width="3"/><circle cx="14.5" cy="25.5" r="1.6" fill="#ffd54a"/><circle cx="25.5" cy="25.5" r="1.6" fill="#ffd54a"/><path d="M14 29l-3 4M26 29l3 4" stroke="#eef3f7" stroke-width="2"/>` },
  ];
  const token = (i) => svg(TOKENS[i].g);

  const hdb = (c) => `<rect x="9" y="8" width="22" height="26" rx="1" fill="${c}"/><rect x="9" y="8" width="22" height="4" fill="#00000022"/>${[13, 18, 23, 28].map((y) => [12, 18, 24].map((x) => `<rect x="${x}" y="${y}" width="4" height="3" fill="#fff9e8"/>`).join('')).join('')}<rect x="17" y="30" width="6" height="4" fill="#5b3b25"/>`;
  const condo = (c) => `<rect x="14" y="3" width="12" height="32" rx="1.5" fill="${c}"/><rect x="5" y="15" width="9" height="20" fill="${c}" opacity=".7"/><path d="M14 3l6-3 6 3" fill="${c}"/>${[7, 11, 15, 19, 23, 27].map((y) => `<rect x="16" y="${y}" width="8" height="2.2" fill="#dff4ff"/>`).join('')}${[18, 23, 28].map((y) => `<rect x="7" y="${y}" width="5" height="2" fill="#dff4ff"/>`).join('')}`;
  const gcb = (c) => `<path d="M4 20L20 8l16 12z" fill="#8c3b2a"/><rect x="8" y="19" width="24" height="15" fill="${c}"/><rect x="11" y="23" width="5" height="5" fill="#fff9e8"/><rect x="24" y="23" width="5" height="5" fill="#fff9e8"/><rect x="18" y="25" width="5" height="9" fill="#5b3b25"/><circle cx="35" cy="28" r="4" fill="#2f8f4e"/><rect x="34" y="31" width="2" height="4" fill="#5b3b25"/>`;
  const ICON = {
    jacket: () => `<path d="M12 8l8 4 8-4 7 5-2 21H7L5 13z" fill="#1d1d1f"/><path d="M12 8l8 9 8-9" fill="none" stroke="#3a3a3e" stroke-width="2"/><path d="M20 17v17" stroke="#3a3a3e" stroke-width="1.5"/><path d="M16 12l4 5 4-5-4-2z" fill="#2b2b2f"/><path d="M9 15q2 1 2 5M31 15q-2 1-2 5" stroke="#4a4a50" stroke-width="1.2" fill="none"/><path d="M14 22l3 1M26 22l-3 1" stroke="#6a6a72" stroke-width="1.2"/><rect x="23.5" y="25" width="5" height="3" rx=".6" fill="#76b900"/>`,
    news: () => `<rect x="5" y="8" width="26" height="25" rx="2" fill="#fff" stroke="#333" stroke-width="1.5"/><path d="M31 13h4v17a3 3 0 0 1-3 3h-1" fill="#eee" stroke="#333" stroke-width="1.5"/><rect x="9" y="12" width="18" height="5" fill="#c8102e"/><path d="M9 21h8M9 24h8M9 27h8M20 21h7M20 24h7M20 27h7" stroke="#555" stroke-width="1.4"/>`,
    hdb, condo, gcb,
    mrt: (c) => `<rect x="9" y="6" width="22" height="24" rx="6" fill="#f5f7fa" stroke="${c}" stroke-width="2.5"/><rect x="12" y="10" width="16" height="8" rx="2" fill="#2b3a4a"/><path d="M9 22h22" stroke="${c}" stroke-width="3.5"/><circle cx="14.5" cy="26" r="1.7" fill="#ffd54a"/><circle cx="25.5" cy="26" r="1.7" fill="#ffd54a"/><path d="M14 30l-4 5M26 30l4 5M11 33h18" stroke="#666" stroke-width="2"/>`,
    power: () => `<path d="M23 3L10 22h9l-3 15 14-21h-9z" fill="#ffc21a" stroke="#b07a00" stroke-width="1.5" stroke-linejoin="round"/>`,
    water: () => `<path d="M20 4c7 10 11 15 11 21a11 11 0 0 1-22 0c0-6 4-11 11-21z" fill="#3aa7e0"/><path d="M14 26a6 6 0 0 0 6 6" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
    ang: () => `<rect x="11" y="4" width="18" height="30" rx="2.5" fill="#d0102a"/><path d="M11 11l9 7 9-7" fill="#a00b20"/><circle cx="20" cy="22" r="5.5" fill="#ffcf3a"/><path d="M17.5 22h5M20 19.5v5" stroke="#d0102a" stroke-width="1.6"/>`,
    kopi: () => `<path d="M9 14h18l-2 17a3 3 0 0 1-3 2.6h-8a3 3 0 0 1-3-2.6z" fill="#fff" stroke="#6b4423" stroke-width="1.5"/><path d="M27 17h3a3.5 3.5 0 0 1 0 7h-4" stroke="#6b4423" stroke-width="2" fill="none"/><path d="M10 15h16v4H10z" fill="#a8703d"/><path d="M15 10q-2-3 0-6M21 10q-2-3 0-6" stroke="#9a7b5d" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M6 36h28" stroke="#6b4423" stroke-width="2"/>`,
    gst: () => `<path d="M10 4h20v31l-3-2-3 2-4-2-4 2-3-2-3 2z" fill="#fff" stroke="#555" stroke-width="1.4"/><text x="20" y="18" font-size="9" font-weight="800" text-anchor="middle" fill="#c8102e" font-family="sans-serif">9%</text><path d="M14 23h12M14 27h8" stroke="#999" stroke-width="1.6"/>`,
    erp: () => `<rect x="4" y="8" width="32" height="9" rx="2" fill="#2f4858"/><rect x="7" y="10" width="26" height="5" rx="1" fill="#ff7a1a"/><path d="M7 17v19M33 17v19" stroke="#2f4858" stroke-width="3"/><rect x="13" y="25" width="14" height="8" rx="2.5" fill="#e23b3b"/><circle cx="16" cy="34" r="2" fill="#222"/><circle cx="24" cy="34" r="2" fill="#222"/>`,
    payday: () => `<circle cx="15" cy="24" r="10" fill="#ffcf3a" stroke="#b78b00" stroke-width="2"/><circle cx="25" cy="17" r="10" fill="#ffd95e" stroke="#b78b00" stroke-width="2"/><text x="25" y="22" font-size="13" font-weight="900" text-anchor="middle" fill="#9a6a00" font-family="sans-serif">$</text>`,
    tekong: () => `<path d="M3 30q17-10 34 0v6H3z" fill="#4b8b3b"/><path d="M8 24q12-18 24 0z" fill="#5a6b3a"/><rect x="7" y="23" width="26" height="4" rx="2" fill="#3c4a28"/><path d="M14 16l4-3M22 13l3 2" stroke="#7d8f50" stroke-width="1.5"/>`,
    hawker: () => `<path d="M4 15l16-9 16 9z" fill="#e23b3b"/><rect x="6" y="15" width="28" height="3" fill="#f6c343"/><path d="M8 18v17M32 18v17" stroke="#7a5a3a" stroke-width="2.5"/><path d="M12 27h16a8 8 0 0 1-16 0z" fill="#fff"/><path d="M13 27q7-4 14 0" stroke="#f0a030" stroke-width="2" fill="none"/><path d="M24 21l5 5M26 20l4 5" stroke="#5b3b25" stroke-width="1.4"/>`,
    gotekong: () => `<path d="M6 25q14-22 28 0z" fill="#5a6b3a"/><rect x="5" y="24" width="30" height="4" rx="2" fill="#3c4a28"/><path d="M20 30v7M16 33l4 4 4-4" stroke="#c8102e" stroke-width="3" fill="none" stroke-linecap="round"/><text x="20" y="20" font-size="8" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">NS</text>`,
  };
  function sqIcon(q, H) {
    const vb = '0 0 40 40';
    if (q.type === 'prop') {
      const g = H.GROUPS[q.group];
      return svg(ICON[g.tier](g.color), vb);
    }
    if (q.type === 'mrt') return svg(ICON.mrt(H.MRT_COLORS[q.line]), vb);
    if (q.type === 'util') return svg(ICON[q.kind](), vb);
    if (q.type === 'tax') return svg(q.name === 'GST' ? ICON.gst() : ICON.erp(), vb);
    return svg(ICON[q.type](), vb);
  }
  // Skyline poster for the middle of the board
  function skyline() {
    const blocks = [];
    let x = 0;
    const cols = ['#f4d6a0', '#f7c6a3', '#e8b48e', '#f2dcb5', '#dcb28c'];
    let k = 0;
    while (x < 1200) {
      const w = 34 + ((k * 37) % 30), h = 60 + ((k * 53) % 90), c = cols[k % cols.length];
      blocks.push(`<rect x="${x}" y="${200 - h}" width="${w}" height="${h}" fill="${c}" opacity=".9"/>`);
      for (let yy = 200 - h + 8; yy < 192; yy += 10) for (let xx = x + 5; xx < x + w - 6; xx += 9) blocks.push(`<rect x="${xx}" y="${yy}" width="4" height="4" fill="#fff6e0" opacity=".55"/>`);
      x += w + 4 + ((k * 11) % 9);
      k++;
    }
    const palms = [90, 410, 760, 1050].map((px) => `<g transform="translate(${px} 160)"><path d="M0 40q4-22 0-40" stroke="#6b4a2b" stroke-width="4" fill="none"/>${[-60, -20, 20, 60, 100].map((a) => `<path d="M0 0q${Math.cos(a * Math.PI / 180) * 20} ${-8 + Math.sin(a * Math.PI / 180) * 10} ${Math.cos(a * Math.PI / 180) * 30} ${Math.sin(a * Math.PI / 180) * 20 + 4}" stroke="#2e8b4a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>`).join('');
    return `<svg class="sky" viewBox="0 0 1200 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient></defs><circle cx="900" cy="80" r="55" fill="url(#sun)" opacity=".9"/>${blocks.join('')}${palms}</svg>`;
  }
  const DIE_PIPS = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
  const die = (n) => svg(`<defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f1e6cc"/></linearGradient></defs><rect x="1.5" y="3" width="37" height="36" rx="9" fill="#c9b48a"/><rect x="1.5" y="1" width="37" height="35" rx="9" fill="url(#dg)" stroke="#d9c9a3" stroke-width="1.5"/>${DIE_PIPS[n].map(([c, r]) => `<circle cx="${10 + c * 10}" cy="${9 + r * 9}" r="3.8" fill="${n === 1 || n === 4 ? '#c8102e' : '#2a1a12'}"/>`).join('')}`);
  return { TOKENS, token, sqIcon, skyline, die, ICON, svg };
})();
