/* Jeet Celebrations: original night-garden illustrations, shared by every page. */
(() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const sky = (id, a, b, glow = '#F2D29B') => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="${id}h"><stop offset="0" stop-color="${glow}" stop-opacity=".38"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="500" fill="url(#${id})"/>`;
  const stars = (n, h = 220) => Array.from({ length: n }, () => `<circle cx="${(rnd() * 400).toFixed(0)}" cy="${(rnd() * h).toFixed(0)}" r="${(.4 + rnd()).toFixed(1)}" fill="#F1EADB" opacity="${(.3 + rnd() * .6).toFixed(2)}"/>`).join('');
  const glints = (n, y0, y1, hid) => Array.from({ length: n }, () => { const x = (rnd() * 400).toFixed(0), y = (y0 + rnd() * (y1 - y0)).toFixed(0); return `<circle cx="${x}" cy="${y}" r="14" fill="url(#${hid})"/><circle cx="${x}" cy="${y}" r="1.6" fill="#F4E7B0"/>`; }).join('');
  const candle = (x, y, h, hid) => `<circle cx="${x}" cy="${y - 4}" r="24" fill="url(#${hid})"/><rect x="${x - 2.5}" y="${y}" width="5" height="${h}" rx="1" fill="#EDE8DD"/><ellipse cx="${x}" cy="${y - 5}" rx="3" ry="6" fill="#F6DDA6"/>`;
  const pine = (x, y, k, f) => `<path transform="translate(${x} ${y}) scale(${k})" fill="${f}" d="M0 0 L-14 0 L0 -66 L14 0Z"/>`;

  const S = {
    lights: () => `<svg viewBox="0 0 400 500" role="img" aria-label="Garden lit by strings of warm bulbs above a candlelit table">${sky('a1', '#08110E', '#15281F')}${stars(40)}
      <path d="M0 110 Q200 50 400 120" stroke="#3E5544" fill="none" stroke-width="1.5"/>
      ${[30, 85, 140, 200, 260, 315, 370].map((x, i) => { const y = 112 - Math.sin(x / 400 * Math.PI) * 36; return `<circle cx="${x}" cy="${y + 18}" r="40" fill="url(#a1h)"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y + 6}" stroke="#3E5544"/><circle cx="${x}" cy="${y + 16}" r="9" fill="#F6DDA6"/><ellipse cx="${x + (i % 2 ? 14 : -14)}" cy="${y - 2}" rx="10" ry="4" fill="#3E6A4C" transform="rotate(${i % 2 ? 25 : -25} ${x} ${y})"/>`; }).join('')}
      <path d="M0 330 C100 300 300 310 400 330 V500 H0Z" fill="#0E1D17"/>
      <rect x="40" y="372" width="320" height="10" rx="3" fill="#EDE8DD"/><path d="M60 382v84M340 382v84" stroke="#CFC7B6" stroke-width="4"/>
      ${[70, 120, 170, 230, 280, 330].map(x => candle(x, 352, 20, 'a1h')).join('')}
      <ellipse cx="200" cy="371" rx="40" ry="6" fill="#4F7A5A"/><circle cx="190" cy="366" r="5" fill="#E3B3B6"/><circle cx="208" cy="365" r="4" fill="#F1EADB"/></svg>`,

    table: () => `<svg viewBox="0 0 400 500" role="img" aria-label="A long candlelit dinner table with a greenery runner">${sky('a2', '#0A1512', '#1C2D27')}${stars(30)}
      <path d="M200 230 L-40 500 H440 Z" fill="#17261F"/><path d="M200 230 L70 500 H330 Z" fill="#E9E3D6"/>
      <path d="M200 236 C188 320 214 400 196 500" stroke="#5E8C68" stroke-width="12" fill="none" stroke-linecap="round" opacity=".75"/>
      ${[0, 1, 2, 3, 4, 5].map(i => { const t = i / 5, y = 248 + t * 220, w = 34 + t * 140; return `<circle cx="${200 + w / 6}" cy="${y - 16 - t * 34}" r="${10 + t * 30}" fill="url(#a2h)"/><rect x="${200 + w / 6 - 1}" y="${y - 14 - t * 30}" width="${1.5 + t * 3}" height="${8 + t * 26}" fill="#F1EADB"/><circle cx="${200 + w / 6}" cy="${y - 16 - t * 30}" r="${1 + t * 2.5}" fill="#F6DDA6"/><circle cx="${200 - w / 5}" cy="${y - 6 - t * 10}" r="${2 + t * 6}" fill="#E3B3B6"/><ellipse cx="${200 - w / 2 - 6}" cy="${y}" rx="${4 + t * 12}" ry="${2 + t * 5}" fill="#3A4C43"/><ellipse cx="${200 + w / 2 + 6}" cy="${y}" rx="${4 + t * 12}" ry="${2 + t * 5}" fill="#3A4C43"/>`; }).join('')}
      <circle cx="200" cy="110" r="54" fill="none" stroke="#D9C08E" stroke-width="1"/><line x1="200" y1="0" x2="200" y2="56" stroke="#D9C08E"/>
      ${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2, x = 200 + Math.cos(a) * 54, y = 110 + Math.sin(a) * 54; return `<circle cx="${x}" cy="${y}" r="16" fill="url(#a2h)"/><circle cx="${x}" cy="${y}" r="2.6" fill="#F6DDA6"/>`; }).join('')}</svg>`,

    arch: () => `<svg viewBox="0 0 400 500" role="img" aria-label="A floral wedding arch at dusk framing a pearl moon">${sky('a3', '#140F14', '#2A2027')}${stars(30)}
      <defs><radialGradient id="a3p"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#E5DCDC"/><stop offset="1" stop-color="#9F98A6"/></radialGradient></defs>
      <circle cx="200" cy="230" r="110" fill="url(#a3h)"/><circle cx="200" cy="230" r="46" fill="url(#a3p)"/>
      <rect y="400" width="400" height="100" fill="#1A1418"/>
      <path d="M90 400 V210 a110 110 0 0 1 220 0 V400" fill="none" stroke="#3B2F36" stroke-width="16"/>
      ${Array.from({ length: 26 }, (_, i) => { const a = Math.PI + i / 25 * Math.PI, x = 200 + Math.cos(a) * 110, y = 210 + Math.sin(a) * 110; return `<circle cx="${x}" cy="${y}" r="${9 + (i % 3) * 4}" fill="${['#F1EADB', '#E3B3B6', '#5E8C68', '#F4D9DA'][i % 4]}"/>`; }).join('')}
      ${[[90, 250], [90, 310], [310, 260], [310, 330], [90, 370], [310, 380]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${12 - i}" fill="${['#F1EADB', '#E3B3B6', '#5E8C68'][i % 3]}"/>`).join('')}
      ${[130, 165, 235, 270].map(x => candle(x, 420, 40, 'a3h')).join('')}</svg>`,

    meadow: () => `<svg viewBox="0 0 400 500" role="img" aria-label="An open-air supper in a moonlit meadow with glowing lights in the grass">${sky('a4', '#070E0C', '#183028')}${stars(60)}
      <circle cx="290" cy="130" r="70" fill="url(#a4h)"/><circle cx="290" cy="130" r="30" fill="#EFE9DE"/>
      <path d="M0 300 C90 260 170 280 240 250 S360 240 400 260 V500 H0Z" fill="#14281F"/>
      <path d="M0 360 C110 330 220 350 400 320 V500 H0Z" fill="#0F2019"/>
      ${[[40, 330, 1], [80, 336, .8], [118, 328, 1.15], [350, 306, 1], [380, 312, .8]].map(([x, y, k]) => pine(x, y, k, '#0A1612')).join('')}
      <path d="M0 420 C120 400 260 410 400 400 V500 H0Z" fill="#0A1612"/>
      ${glints(16, 250, 440, 'a4h')}
      <rect x="170" y="420" width="110" height="7" rx="2" fill="#EDE8DD"/><path d="M180 427v34M270 427v34" stroke="#CFC7B6" stroke-width="3"/>
      ${[190, 215, 240, 262].map(x => `<circle cx="${x}" cy="410" r="18" fill="url(#a4h)"/><circle cx="${x}" cy="412" r="3" fill="#F6DDA6"/>`).join('')}</svg>`,

    mehendi: () => `<svg viewBox="0 0 400 500" role="img" aria-label="A canopy of hanging flower strands over floor cushions and lanterns">${sky('a5', '#160F12', '#2B1D20', '#F5B860')}
      <rect width="400" height="16" fill="#3A2A22"/>
      ${Array.from({ length: 17 }, (_, i) => { const x = 12 + i * 23.5, len = 7 + (i * 7) % 6; return Array.from({ length: len }, (_, j) => `<circle cx="${x}" cy="${24 + j * 15}" r="${6 - j * .25}" fill="${j % 3 === 2 ? '#F1EADB' : (i + j) % 2 ? '#F2A93B' : '#F5C451'}"/>`).join(''); }).join('')}
      <circle cx="200" cy="330" r="160" fill="url(#a5h)"/>
      <path d="M0 380 H400 V500 H0Z" fill="#1F1416"/>
      <rect x="40" y="380" width="320" height="16" rx="8" fill="#6B2E3A"/>
      ${[[60, '#8C3A4C'], [120, '#2F5E4E'], [180, '#B07A2E'], [240, '#6B2E3A'], [300, '#2F5E4E']].map(([x, c]) => `<rect x="${x}" y="398" width="54" height="30" rx="12" fill="${c}"/><rect x="${x + 6}" y="404" width="42" height="4" rx="2" fill="#F5C451" opacity=".6"/>`).join('')}
      ${[70, 200, 330].map(x => `<circle cx="${x}" cy="452" r="34" fill="url(#a5h)"/><path d="M${x - 10} 470 h20 l-3 -26 h-14z" fill="#B07A2E"/><circle cx="${x}" cy="452" r="5" fill="#F6DDA6"/>`).join('')}
      <path d="M200 160 v120" stroke="#B07A2E" stroke-width="1.5"/><rect x="160" y="280" width="80" height="8" rx="3" fill="#B07A2E"/><path d="M160 160 v120 M240 160 v120" stroke="#B07A2E" stroke-width="1.5"/></svg>`,

    brunch: () => `<svg viewBox="0 0 400 500" role="img" aria-label="A sunlit garden brunch under a white tent with balloons">${sky('a6', '#F4E6CF', '#C9D8C2', '#FFF4D6')}
      <circle cx="320" cy="90" r="110" fill="url(#a6h)"/><circle cx="320" cy="90" r="34" fill="#FFF6E2"/>
      <path d="M0 300 C120 270 260 290 400 270 V500 H0Z" fill="#9DB79A"/>
      ${[[40, 300, 1.2], [80, 304, .9], [360, 284, 1.1]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-3" y="-16" width="6" height="18" fill="#5F7A5F"/><circle cy="-40" r="28" fill="#6E8F6C"/><circle cx="10" cy="-46" r="17" fill="#86A584"/></g>`).join('')}
      <path d="M80 220 L200 150 L320 220 Z" fill="#FBF8F2"/><path d="M80 220 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0 q20 14 40 0" fill="#FBF8F2" stroke="#E7DFD2"/>
      <path d="M92 228 V400 M308 228 V400" stroke="#E7DFD2" stroke-width="5"/>
      <path d="M0 400 H400 V500 H0Z" fill="#B8CDB2"/>
      <rect x="110" y="330" width="180" height="12" rx="4" fill="#FBF8F2"/><path d="M120 342v56M280 342v56" stroke="#E7DFD2" stroke-width="4"/>
      ${[[130, '#E9A6AE'], [150, '#F4C873'], [170, '#9DB79A'], [190, '#E9A6AE'], [210, '#F6E3B4'], [230, '#C97E8A'], [250, '#F4C873'], [270, '#9DB79A']].map(([x, c], i) => `<circle cx="${x}" cy="${324 - (i % 2) * 4}" r="${7 + (i % 3)}" fill="${c}"/>`).join('')}
      ${[[60, 160, '#F2D3D6'], [86, 140, '#FBF8F2'], [340, 170, '#E9C9A0'], [318, 150, '#F2D3D6']].map(([x, y, c]) => `<path d="M${x} ${y + 22} q-6 40 6 80" stroke="#CDBFAE" fill="none"/><ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="${c}"/><ellipse cx="${x - 6}" cy="${y - 7}" rx="4" ry="6" fill="#fff" opacity=".7"/>`).join('')}</svg>`,

    board: () => `<svg viewBox="0 0 400 500" role="img" aria-label="An elegant dinner room with chandeliers, arched windows and round tables">${sky('a7', '#0E1B17', '#13241E')}
      ${[70, 200, 330].map(x => `<path d="M${x - 40} 300 V140 a40 40 0 0 1 80 0 V300Z" fill="#0A1310" stroke="#2E4A3E" stroke-width="3"/><path d="M${x} 100 V300 M${x - 40} 200 H${x + 40}" stroke="#2E4A3E" stroke-width="2"/><circle cx="${x + 14}" cy="140" r="1.2" fill="#F1EADB"/><circle cx="${x - 18}" cy="170" r="1" fill="#F1EADB"/>`).join('')}
      ${[110, 290].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="60" stroke="#D9C08E"/><circle cx="${x}" cy="80" r="70" fill="url(#a7h)"/><path d="M${x - 34} 70 q34 30 68 0" stroke="#D9C08E" fill="none" stroke-width="2"/>${[-30, -15, 0, 15, 30].map(d => `<path d="M${x + d} ${76 + Math.abs(d) * -.2} v10" stroke="#F6DDA6" stroke-width="2"/><circle cx="${x + d}" cy="${74 - Math.abs(d) * .2}" r="2.6" fill="#F6DDA6"/>`).join('')}`).join('')}
      <path d="M0 320 H400 V500 H0Z" fill="#1A2C25"/>
      ${[[90, 370, 1], [310, 370, 1], [200, 440, 1.3]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-30" r="44" fill="url(#a7h)"/><ellipse rx="60" ry="16" fill="#EDE8DD"/><path d="M-60 0 v26 a60 16 0 0 0 120 0 v-26" fill="#DDD5C6"/><circle cx="-8" cy="-6" r="7" fill="#5E8C68"/><circle cx="4" cy="-8" r="5" fill="#E3B3B6"/><rect x="18" y="-24" width="3" height="18" fill="#F1EADB"/><ellipse cx="19.5" cy="-27" rx="2" ry="4" fill="#F6DDA6"/><rect x="-28" y="-20" width="3" height="14" fill="#F1EADB"/><ellipse cx="-26.5" cy="-23" rx="2" ry="4" fill="#F6DDA6"/></g>`).join('')}</svg>`,

    rooftop: () => `<svg viewBox="0 0 400 500" role="img" aria-label="A rooftop birthday at twilight with a city skyline and a candlelit cake">${sky('a8', '#0B1220', '#3A2A36', '#F2C9A8')}${stars(36, 160)}
      ${[[0, 250, 50], [46, 210, 40], [84, 270, 36], [118, 190, 44], [160, 240, 30], [188, 170, 40], [226, 230, 46], [270, 200, 34], [302, 260, 40], [340, 180, 60]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${330 - y}" fill="#151D2B"/>${Array.from({ length: Math.floor((330 - y) / 18) }, (_, r) => Array.from({ length: Math.floor(w / 12) }, (_, c) => rnd() < .45 ? `<rect x="${x + 4 + c * 12}" y="${y + 8 + r * 18}" width="5" height="7" fill="#F2D29B" opacity="${(.4 + rnd() * .5).toFixed(2)}"/>` : '').join('')).join('')}`).join('')}
      <path d="M0 330 H400 V500 H0Z" fill="#1C1A22"/><path d="M0 330 H400" stroke="#4A4250" stroke-width="3"/>
      <path d="M0 60 Q200 130 400 50" stroke="#4A4250" fill="none"/>
      ${[40, 100, 160, 220, 280, 340].map(x => { const y = 60 + Math.sin(x / 400 * Math.PI) * 36 - (x > 200 ? (x - 200) * .02 : 0); return `<circle cx="${x}" cy="${y + 8}" r="26" fill="url(#a8h)"/><circle cx="${x}" cy="${y + 8}" r="5" fill="#F6DDA6"/>`; }).join('')}
      <rect x="120" y="400" width="160" height="10" rx="3" fill="#EDE8DD"/><path d="M134 410v60M266 410v60" stroke="#CFC7B6" stroke-width="3"/>
      <circle cx="200" cy="350" r="70" fill="url(#a8h)"/>
      <rect x="170" y="364" width="60" height="36" rx="4" fill="#F4E9E6"/><rect x="178" y="338" width="44" height="28" rx="4" fill="#F7DADB"/>
      <path d="M170 380 q7 6 15 0 q7 6 15 0 q7 6 15 0 q7 6 15 0" stroke="#E3B3B6" fill="none" stroke-width="2"/>
      ${[188, 200, 212].map(x => `<rect x="${x - 1}" y="324" width="2" height="14" fill="#F1EADB"/><ellipse cx="${x}" cy="320" rx="2" ry="4" fill="#F6DDA6"/>`).join('')}</svg>`
  };

  window.JeetScenes = S;
})();
