/* SVG helpers and species drawings. A drawing is shown only for a species that has no photo. */
let UID = 0;
/* unique ids for SVG gradients and clip paths */
export const uid = () => 'k' + (++UID);
export const svg = (inner, label) => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || 'Lajikuva'}">${inner}</svg>`;

export const rnd = (seed) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

export function spruce(x, y, h, c) {
  return `<polygon fill="${c}" points="${x},${y - h} ${x - h * .17},${y - h * .62} ${x - h * .09},${y - h * .62} ${x - h * .27},${y - h * .3} ${x - h * .14},${y - h * .3} ${x - h * .34},${y} ${x + h * .34},${y} ${x + h * .14},${y - h * .3} ${x + h * .27},${y - h * .3} ${x + h * .09},${y - h * .62} ${x + h * .17},${y - h * .62}"/>`;
}

export function bg(t) {
  const g = uid();
  const C = {
    sky: ['#b9dbf2', '#eef6ea'],
    water: ['#b9dbf2', '#e8f2ef'],
    forest: ['#c4e0f0', '#eff5e2'],
    snow: ['#c3d6ea', '#eef3f9'],
    meadow: ['#eaf4dc', '#c3dd9c'],
    moss: ['#dbe9c9', '#a7c47f'],
    bloom: ['#e6f3ec', '#c8e3cc'],
    dusk: ['#f3cfa6', '#a9bfd8'],
  }[t];
  let s = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${g})"/>`;
  if (t === 'sky' || t === 'dusk') {
    s += `<path d="M0,232 Q100,200 200,226 T400,212 V300 H0Z" fill="#9fc290" opacity=".55"/>`;
    [20, 52, 330, 362, 388].forEach((x, i) => s += spruce(x, 236, 60 + i * 7, '#7fa58a'));
  }
  if (t === 'forest') {
    [0, 30, 62, 95, 300, 332, 365, 398, 140, 250].forEach((x, i) => s += spruce(x, 250, 70 + (i * 13) % 40, i % 2 ? '#86ad93' : '#9cbfa6'));
    s += `<path d="M0,250 Q200,238 400,252 V300 H0Z" fill="#9db96f"/><path d="M0,272 Q200,262 400,276 V300 H0Z" fill="#88a85c"/>`;
  }
  if (t === 'snow') {
    [10, 44, 80, 300, 340, 380].forEach((x, i) => s += spruce(x, 246, 80 + (i * 17) % 40, '#9fb3c8'));
    s += `<path d="M0,244 Q200,228 400,246 V300 H0Z" fill="#fbfdff"/><path d="M0,270 Q150,260 400,274" stroke="#dbe6f2" stroke-width="3" fill="none"/>`;
  }
  if (t === 'water') {
    [0, 26, 50, 78, 104, 300, 330, 356, 382].forEach((x, i) => s += spruce(x, 196, 34 + (i * 7) % 18, '#5f8a72'));
    s += `<rect y="195" width="400" height="105" fill="#5d93b8"/><rect y="195" width="400" height="6" fill="#86b6d4"/>`;
  }
  if (t === 'meadow' || t === 'bloom') {
    const r = rnd(t.length * 7);
    for (let i = 0; i < 14; i++)
      s += `<circle cx="${r() * 400}" cy="${r() * 300}" r="${10 + r() * 26}" fill="${['#ffffff', '#f7e7a8', '#e9c6e8', '#cfe9b6'][i % 4]}" opacity=".35"/>`;
  }
  if (t === 'moss') {
    s += `<path d="M0,240 Q200,226 400,244 V300 H0Z" fill="#6f8f45"/>`;
    const r = rnd(5);
    for (let i = 0; i < 40; i++)
      s += `<circle cx="${r() * 400}" cy="${246 + r() * 54}" r="${3 + r() * 6}" fill="${i % 2 ? '#5e7e3a' : '#86a556'}"/>`;
  }
  return s;
}

export function bird(p) {
  const o = Object.assign({
    back: '#7a7a6a',
    belly: '#e8e4d8',
    beak: '#3a3a3a',
    beakT: 'cone',
    legs: '#7b6a5a',
    eye: '#111',
    tailL: 1,
    size: 1,
    pose: 'perch',
    bg: 'sky',
  }, p);
  const breast = o.breast || o.belly, head = o.head || o.back, wing = o.wing || o.back, tail = o.tail || wing, L = o.tailL;
  const cb = uid(), ch = uid(), cw = uid(), cu = uid();
  const BODY = `<ellipse cx="205" cy="165" rx="80" ry="54" transform="rotate(30 205 165)"/>`, HEAD = `<circle cx="140" cy="112" r="44"/>`, WING = `<path d="M168,136 C218,112 288,140 306,214 C268,222 206,202 168,136Z"/>`;
  let s = bg(o.bg);
  if (o.pose === 'perch')
    s += `<path d="M10,248 Q200,236 392,252" stroke="#6b4f36" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M300,246 Q330,226 356,222" stroke="#6b4f36" stroke-width="6" stroke-linecap="round" fill="none"/>`;
  else
    s += `<rect x="20" y="0" width="120" height="300" fill="#7b6650"/><path d="M40,0 V300 M75,0 C70,90 82,180 74,300 M112,0 V300" stroke="#5e4c3b" stroke-width="5" fill="none" opacity=".6"/><path d="M52,60 h18 M90,140 h22 M48,220 h20" stroke="#4d3e30" stroke-width="4"/>`;
  const tr = o.pose === 'cling' ? `rotate(50 200 160) translate(10 -5)` : `translate(200 175) scale(${o.size}) translate(-200 -175)`;
  s += `<defs><clipPath id="${cb}">${BODY}</clipPath><clipPath id="${ch}">${HEAD}</clipPath><clipPath id="${cw}">${WING}</clipPath><clipPath id="${cu}">${BODY}${HEAD}</clipPath></defs><g transform="${tr}">`;
  s += `<polygon points="246,176 ${246 + 92 * L},${232 + 50 * L} ${232 + 86 * L},${246 + 54 * L} 228,198" fill="${tail}"/>`;
  if (o.tailGloss)
    s += `<polygon points="250,182 ${246 + 80 * L},${236 + 44 * L} ${240 + 78 * L},${242 + 46 * L} 238,192" fill="${o.tailGloss}" opacity=".7"/>`;
  s += `<path d="M200,212 L196,244 M222,214 L222,244 M188,246 h16 M214,246 h16" stroke="${o.legs}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<g fill="${o.back}">${BODY}</g>`;
  s += `<g clip-path="url(#${cb})"><ellipse cx="160" cy="200" rx="70" ry="62" fill="${breast}"/><ellipse cx="222" cy="234" rx="64" ry="36" fill="${o.belly}"/>`;
  if (o.vent)
    s += `<ellipse cx="258" cy="222" rx="24" ry="14" fill="${o.vent}" transform="rotate(30 258 222)"/>`;
  if (o.streaks)
    [[140, 170], [160, 186], [180, 200], [150, 205], [172, 220], [195, 222], [130, 190]].forEach(([x, y]) => s += `<path d="M${x},${y} l6,12" stroke="${o.streaks}" stroke-width="4" stroke-linecap="round"/>`);
  if (o.spots)
    [
      [132, 162], [148, 174], [164, 188], [136, 186], [152, 200], [170, 210], [188, 206], [184, 226], [204, 232], [142, 210], [200, 214], [218, 226]
    ].forEach(([x, y]) => s += `<path d="M${x - 5},${y - 4} L${x + 5},${y - 4} L${x},${y + 6}Z" fill="${o.spots}"/>`);
  if (o.stripe)
    s += `<path d="M128,150 Q160,205 212,240" stroke="${o.stripe}" stroke-width="17" fill="none" stroke-linecap="round"/>`;
  s += `</g>`;
  if (o.rump)
    s += `<ellipse cx="262" cy="190" rx="20" ry="13" fill="${o.rump}" transform="rotate(30 262 190)"/>`;
  s += `<g fill="${wing}">${WING}</g><g clip-path="url(#${cw})">`;
  if (o.wingpatch)
    s += `<ellipse cx="212" cy="152" rx="26" ry="13" fill="${o.wingpatch}" transform="rotate(32 212 152)"/>`;
  if (o.barred)
    [198, 206, 214, 222, 230].forEach(x => s += `<path d="M${x},140 l-8,22" stroke="#1d1d2a" stroke-width="3"/>`);
  if (o.wingbar)
    s += `<path d="M200,140 C218,158 232,178 240,200" stroke="${o.wingbar}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  if (o.wingbar2)
    s += `<path d="M176,138 C188,148 198,158 204,170" stroke="${o.wingbar2}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M246,178 L304,212 M258,170 L304,200 M268,160 L302,186" stroke="rgba(0,0,0,.22)" stroke-width="3"/>`;
  if (o.wingEdge)
    s += `<path d="M236,186 C262,196 286,204 306,212" stroke="${o.wingEdge}" stroke-width="7" fill="none"/>`;
  s += `</g><g fill="${head}">${HEAD}</g><g clip-path="url(#${ch})">`;
  if (o.crown)
    s += `<ellipse cx="148" cy="74" rx="58" ry="34" fill="${o.crown}"/>`;
  if (o.crownStreak)
    s += `<path d="M120,86 l30,-6 M126,96 l34,-4" stroke="${o.crownStreak}" stroke-width="4"/>`;
  if (o.capFace)
    s += `<ellipse cx="104" cy="114" rx="20" ry="22" fill="${o.crown}"/>`;
  if (o.nape)
    s += `<circle cx="180" cy="98" r="13" fill="${o.nape}"/>`;
  if (o.cheek)
    s += `<ellipse cx="152" cy="124" rx="${o.cheekBig ? 30 : 24}" ry="${o.cheekBig ? 20 : 17}" fill="${o.cheek}"/>`;
  if (o.mask)
    s += `<path d="M98,104 L184,110" stroke="${o.mask}" stroke-width="7" stroke-linecap="round"/>`;
  if (o.collar)
    s += `<path d="M184,110 C178,138 160,152 132,156" stroke="${o.collar}" stroke-width="7" fill="none"/>`;
  if (o.cheekLine)
    s += `<path d="M118,128 C135,146 165,145 182,118" stroke="${o.cheekLine}" stroke-width="5" fill="none"/>`;
  s += `</g>`;
  if (o.throat)
    s += `<g clip-path="url(#${cu})"><ellipse cx="${o.throatX || 124}" cy="150" rx="${o.throatW || 26}" ry="${o.throatH || 18}" fill="${o.throat}"/></g>`;
  if (o.mous)
    s += `<path d="M106,124 Q112,140 126,146" stroke="${o.mous}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (o.eyering)
    s += `<circle cx="122" cy="105" r="9" fill="none" stroke="${o.eyering}" stroke-width="3.5"/>`;
  s += `<circle cx="122" cy="105" r="6.5" fill="${o.eye}"/>` + (o.pupil ? `<circle cx="122" cy="105" r="3.2" fill="#111"/>` : '') + `<circle cx="120" cy="103" r="2" fill="#fff"/>`;
  const B = {
    cone: '103,100 72,113 103,126',
    thin: '101,106 66,112 101,118',
    heavy: '104,97 56,116 104,129',
    chisel: '102,103 54,112 102,121',
  }[o.beakT];
  s += `<polygon points="${B}" fill="${o.beak}"/>`;
  if (o.beakTip)
    s += `<polygon points="80,108 ${o.beakT === 'thin' ? '66,112' : '72,113'} 80,117" fill="${o.beakTip}"/>`;
  s += `</g>`;
  return s;
}

export function owl() {
  let s = bg('dusk');
  s += `<path d="M10,262 Q200,248 392,264" stroke="#5b4430" stroke-width="15" stroke-linecap="round" fill="none"/>`;
  s += `<ellipse cx="200" cy="180" rx="82" ry="92" fill="#8a6a45"/><ellipse cx="200" cy="200" rx="56" ry="70" fill="#c49a62"/>`;
  [[180, 160], [205, 175], [225, 155], [190, 200], [215, 215], [175, 230], [230, 195], [200, 245]].forEach(([x, y]) => s += `<path d="M${x},${y} l2,16" stroke="#3e2c1a" stroke-width="5" stroke-linecap="round"/>`);
  s += `<path d="M118,170 C112,220 130,260 165,268 L150,200Z M282,170 C288,220 270,260 235,268 L250,200Z" fill="#6c5034"/>`;
  s += `<polygon points="150,70 138,22 172,58" fill="#6c5034"/><polygon points="250,70 262,22 228,58" fill="#6c5034"/>`;
  s += `<ellipse cx="200" cy="96" rx="66" ry="56" fill="#8a6a45"/><ellipse cx="174" cy="98" rx="30" ry="28" fill="#c9a576"/><ellipse cx="226" cy="98" rx="30" ry="28" fill="#c9a576"/>`;
  s += `<path d="M140,96 Q200,150 260,96" stroke="#3e2c1a" stroke-width="4" fill="none"/>`;
  s += `<circle cx="176" cy="94" r="16" fill="#f08a1c"/><circle cx="224" cy="94" r="16" fill="#f08a1c"/><circle cx="176" cy="94" r="8" fill="#111"/><circle cx="224" cy="94" r="8" fill="#111"/><circle cx="173" cy="91" r="2.5" fill="#fff"/><circle cx="221" cy="91" r="2.5" fill="#fff"/>`;
  s += `<path d="M193,108 L207,108 L200,128Z" fill="#2b2118"/>`;
  s += `<path d="M175,262 l-6,10 M185,262 l0,12 M195,262 l6,10 M215,262 l-6,10 M225,262 l0,12 M235,262 l6,10" stroke="#3a2a1a" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}

export function water(p) {
  const o = Object.assign({
    body: '#ccc',
    back: null,
    breast: null,
    neck: null,
    head: '#555',
    beak: '#333',
    neckT: 'short',
    eye: '#111',
    tail: '#333',
  }, p);
  const cb = uid();
  let s = bg('water');
  s += `<defs><clipPath id="${cb}"><ellipse cx="225" cy="200" rx="105" ry="38"/></clipPath></defs>`;
  s += `<polygon points="310,186 ${o.tailUp ? '356,168' : '352,180'} 340,204" fill="${o.tail}"/>`;
  if (o.curl)
    s += `<path d="M318,178 q8,-14 -2,-16" stroke="#111" stroke-width="4" fill="none"/>`;
  s += `<ellipse cx="225" cy="200" rx="105" ry="38" fill="${o.body}"/><g clip-path="url(#${cb})">`;
  if (o.back)
    s += `<ellipse cx="248" cy="170" rx="104" ry="26" fill="${o.back}"/>`;
  if (o.breast)
    s += `<ellipse cx="136" cy="196" rx="44" ry="34" fill="${o.breast}"/>`;
  if (o.checker) {
    for (let y = 170; y < 192; y += 8)
      for (let x = 190; x < 320; x += 11)
        s += `<rect x="${x + ((y / 8) % 2) * 5}" y="${y}" width="4" height="4" fill="#fff"/>`;
  }
  if (o.bars)
    [200, 226, 252, 278].forEach(x => s += `<path d="M${x},172 l22,14" stroke="#fff" stroke-width="5"/>`);
  if (o.speculum)
    s += `<path d="M262,182 L300,184" stroke="${o.speculum}" stroke-width="7"/><path d="M260,188 L302,190" stroke="#fff" stroke-width="2"/>`;
  s += `</g>`;
  let hx, hy, hr = 28, hry = 24;
  const nc = o.neck || o.head;
  if (o.neckT === 'long') {
    s += `<path d="M152,192 C108,168 168,98 130,64" stroke="${nc}" stroke-width="24" fill="none" stroke-linecap="round"/>`;
    hx = 118;
    hy = 60;
    hr = 27;
    hry = 18;
  }
  else if (o.neckT === 'mid') {
    s += `<path d="M152,192 C142,165 142,140 140,122" stroke="${nc}" stroke-width="32" fill="none" stroke-linecap="round"/>`;
    hx = 130;
    hy = 116;
    hry = 21;
  }
  else {
    s += `<path d="M156,190 L140,140" stroke="${nc}" stroke-width="36" stroke-linecap="round"/>`;
    hx = 132;
    hy = 128;
    hry = o.tallHead ? 30 : 24;
  }
  if (o.throat)
    s += `<path d="M136,170 L134,134" stroke="${o.throat}" stroke-width="12" stroke-linecap="round"/>`;
  if (o.neckStripes)
    s += `<path d="M146,128 v26 M152,130 v26 M158,134 v24" stroke="#fff" stroke-width="2"/>`;
  if (o.collar)
    s += `<path d="M142,162 Q156,170 168,160" stroke="${o.collar}" stroke-width="6" fill="none"/>`;
  s += `<ellipse cx="${hx}" cy="${hy}" rx="${hr}" ry="${hry}" fill="${o.head}" ${o.neckT === 'long' ? `transform="rotate(-8 ${hx} ${hy})"` : ''}/>`;
  if (o.cheekSpot)
    s += `<circle cx="${hx - 14}" cy="${hy + 10}" r="8" fill="#fff"/>`;
  const bx = hx - hr + 4, by = hy + (o.neckT === 'long' ? 4 : 2);
  s += `<polygon points="${bx},${by - 8} ${bx - (o.beakL || 32)},${by + 4} ${bx},${by + 9}" fill="${o.beak}"/>`;
  if (o.beakBase)
    s += `<polygon points="${bx + 8},${by - 9} ${bx - 14},${by - 1} ${bx - 12},${by + 6} ${bx + 8},${by + 9}" fill="${o.beakBase}"/>`;
  s += `<circle cx="${hx - 8}" cy="${hy - 5}" r="5" fill="${o.eye}"/><circle cx="${hx - 8}" cy="${hy - 5}" r="2" fill="#111"/>`;
  s += `<rect y="214" width="400" height="86" fill="#4f86ab" opacity=".85"/><path d="M110,222 h60 M200,230 h80 M300,222 h50 M40,250 h70 M240,262 h90" stroke="#a7cde3" stroke-width="3" stroke-linecap="round"/>`;
  return s;
}

export function quad(p) {
  const o = Object.assign({
    body: '#8a6',
    legLen: 60,
    rx: 90,
    ry: 38,
    hr: 26,
    ear: 'point',
    snout: 'mid',
    tail: 'bushy',
    scale: 1,
    bg: 'forest',
    drop: 0,
  }, p);
  const G = 262, cy = G - o.legLen - o.ry * .55, cx = 225, legC = o.legC || o.body, lw = Math.max(11, o.ry * .33), head = o.head || o.body;
  const cb = uid();
  let s = bg(o.bg);
  s += `<g transform="translate(200 ${G}) scale(${o.scale}) translate(-200 -${G})">`;
  s += `<ellipse cx="${cx - 10}" cy="${G + 2}" rx="${o.rx * 1.2}" ry="7" fill="rgba(0,0,0,.18)"/>`;
  const xs = [cx - o.rx * .62, cx - o.rx * .36, cx + o.rx * .44, cx + o.rx * .68];
  const leg = (x, f) => {
    const top = cy + o.ry * .2, mid = top + (G - top) * .45;
    return `<g ${f ? 'opacity=".72"' : ''}><rect x="${x - lw / 2}" y="${top}" width="${lw}" height="${mid - top + 4}" rx="${lw / 2}" fill="${o.body}"/><rect x="${x - lw / 2 + 1}" y="${mid}" width="${lw - 2}" height="${G - mid}" rx="${lw / 3}" fill="${legC}"/></g>`;
  };
  s += leg(xs[1], 1) + leg(xs[3], 1);
  const tx = cx + o.rx * .9, ty = cy - o.ry * .25, tc = o.tailC || o.body;
  if (o.tail === 'bushy' || o.tail === 'down') {
    const a = o.tail === 'down' ? 62 : 36, cs = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), ex = tx + 40 * cs, ey = ty + 40 * sn;
    s += `<ellipse cx="${ex}" cy="${ey}" rx="50" ry="15" fill="${tc}" transform="rotate(${a} ${ex} ${ey})"/>`;
    if (o.tailTip)
      s += `<ellipse cx="${ex + 38 * cs}" cy="${ey + 38 * sn}" rx="13" ry="11" fill="${o.tailTip}" transform="rotate(${a} ${ex + 38 * cs} ${ey + 38 * sn})"/>`;
  }
  if (o.tail === 'stub')
    s += `<ellipse cx="${tx + 4}" cy="${ty + 2}" rx="11" ry="8" fill="${tc}"/>`;
  if (o.tail === 'short') {
    s += `<ellipse cx="${tx + 14}" cy="${ty + 8}" rx="20" ry="8" fill="${tc}" transform="rotate(30 ${tx + 14} ${ty + 8})"/><ellipse cx="${tx + 28}" cy="${ty + 16}" rx="7" ry="6.5" fill="${o.tailTip || tc}"/>`;
  }
  if (o.tail === 'curl')
    s += `<path d="M${tx - 6},${ty + 14} C${tx + 64},${ty + 20} ${tx + 72},${ty - 84} ${tx + 22},${ty - 112} C${tx - 10},${ty - 128} ${tx - 34},${ty - 102} ${tx - 12},${ty - 92} C${tx + 18},${ty - 86} ${tx + 24},${ty - 40} ${tx - 14},${ty - 6} Z" fill="${tc}"/>`;
  if (o.hump)
    s += `<ellipse cx="${cx - o.rx * .45}" cy="${cy - o.ry * .6}" rx="${o.rx * .38}" ry="${o.ry * .55 * o.hump}" fill="${o.body}"/>`;
  s += `<defs><clipPath id="${cb}"><ellipse cx="${cx}" cy="${cy}" rx="${o.rx}" ry="${o.ry}"/></clipPath></defs><ellipse cx="${cx}" cy="${cy}" rx="${o.rx}" ry="${o.ry}" fill="${o.body}"/>`;
  s += `<g clip-path="url(#${cb})">`;
  if (o.belly)
    s += `<ellipse cx="${cx}" cy="${cy + o.ry * .85}" rx="${o.rx * .85}" ry="${o.ry * .45}" fill="${o.belly}"/>`;
  if (o.spots) {
    const r = rnd(11);
    for (let i = 0; i < 26; i++)
      s += `<ellipse cx="${cx - o.rx + r() * o.rx * 2}" cy="${cy - o.ry + r() * o.ry * 1.6}" rx="${3 + r() * 3}" ry="${2.5 + r() * 2}" fill="${o.spots}"/>`;
  }
  if (o.saddle)
    s += `<ellipse cx="${cx + 10}" cy="${cy - o.ry * .7}" rx="${o.rx * .8}" ry="${o.ry * .5}" fill="${o.saddle}"/>`;
  s += `</g>`;
  s += leg(xs[0], 0) + leg(xs[2], 0);
  const hx = cx - o.rx - o.hr * .15, hy = cy - o.ry * .9 - o.hr * .3 + o.drop, hr = o.hr;
  s += `<polygon points="${cx - o.rx * .5},${cy - o.ry * .9} ${hx + hr * .6},${hy - hr * .55} ${hx + hr * .2},${hy + hr * .85} ${cx - o.rx * .88},${cy + o.ry * .45}" fill="${o.neck || o.body}"/>`;
  if (o.chest)
    s += `<ellipse cx="${cx - o.rx * .86}" cy="${cy + o.ry * .05}" rx="${hr * .75}" ry="${o.ry * .7}" fill="${o.chest}"/>`;
  if (o.mane)
    s += `<path d="M${hx + hr * .2},${hy + hr * .8} q-6,22 6,${o.ry * .9} q10,-8 18,-${o.ry * .6}Z" fill="${o.mane}"/>`;
  const e1 = [hx + hr * .05, hy - hr * .72], e2 = [hx + hr * .55, hy - hr * .6], ec = o.earC || head;
  const ear = ([x, y], k) => {
    if (o.ear === 'round')
      return `<circle cx="${x}" cy="${y - hr * .12}" r="${hr * .3}" fill="${ec}" ${k ? 'opacity=".8"' : ''}/>`;
    if (o.ear === 'long')
      return `<g ${k ? 'opacity=".85"' : ''} transform="rotate(${k ? 24 : 12} ${x} ${y})"><ellipse cx="${x}" cy="${y - hr * .9}" rx="${hr * .24}" ry="${hr * 1}" fill="${ec}"/>${o.earTip ? `<ellipse cx="${x}" cy="${y - hr * 1.72}" rx="${hr * .2}" ry="${hr * .26}" fill="${o.earTip}"/>` : ''}</g>`;
    const w = hr * (o.ear === 'big' ? .75 : .62), h = hr * (o.ear === 'big' ? 1.05 : .9);
    return `<g ${k ? 'opacity=".85"' : ''}><path d="M${x - w / 2},${y} L${x + w * .1},${y - h} L${x + w / 2},${y}Z" fill="${ec}"/><path d="M${x - w / 4},${y} L${x + w * .08},${y - h * .65} L${x + w / 4},${y}Z" fill="${o.earIn || 'rgba(0,0,0,.25)'}"/>${o.ear === 'tuft' ? `<path d="M${x + w * .1},${y - h} l2,-14" stroke="#1a1410" stroke-width="3" stroke-linecap="round"/>` : ''}</g>`;
  };
  s += ear(e2, 1) + ear(e1, 0);
  if (o.antler === 'palm') {
    const a = (x, y, m) => `<path transform="translate(${x} ${y}) scale(${m} 1)" d="M0,0 C8,-10 30,-14 52,-8 L62,-22 L58,-6 L74,-20 L70,-2 L84,-12 L78,6 C60,18 30,12 0,0Z" fill="#d6c39d" stroke="#a8936c" stroke-width="2"/>`;
    s += a(hx + hr * .25, hy - hr * .7, 1) + a(hx - hr * .05, hy - hr * .75, -1);
  }
  if (o.antler === 'branch') {
    const x = hx + hr * .3, y = hy - hr * .75;
    s += `<g stroke="#cdbb98" stroke-width="5" fill="none" stroke-linecap="round"><path d="M${x},${y} C${x + 20},${y - 40} ${x + 5},${y - 80} ${x + 30},${y - 110}"/><path d="M${x + 10},${y - 50} l26,-14 M${x + 12},${y - 80} l22,-6 M${x + 28},${y - 108} l12,4 M${x + 4},${y - 20} l-24,-10 l-6,8"/><path d="M${x - 14},${y} C${x - 2},${y - 36} ${x - 22},${y - 72} ${x - 6},${y - 104}" opacity=".7"/><path d="M${x - 10},${y - 48} l-20,-12 M${x - 12},${y - 78} l-18,-4" opacity=".7"/></g>`;
  }
  s += `<ellipse cx="${hx}" cy="${hy}" rx="${hr * 1.05}" ry="${hr * .9}" fill="${head}"/>`;
  const sn = { long: [.95, .75, .36], mid: [.85, .55, .4], short: [.7, .32, .42], moose: [1, .95, .52] }[o.snout];
  const sx = hx - hr * sn[0], sy = hy + hr * .25 + (o.snout === 'moose' ? hr * .15 : 0), srx = hr * sn[1], sry = hr * sn[2];
  s += `<ellipse cx="${sx}" cy="${sy}" rx="${srx}" ry="${sry}" fill="${o.snoutC || head}"/>`;
  if (o.muzzle)
    s += `<ellipse cx="${sx + srx * .15}" cy="${sy + sry * .55}" rx="${srx * .95}" ry="${sry * .6}" fill="${o.muzzle}"/>`;
  if (o.ruff)
    s += `<path d="M${hx + hr * .2},${hy + hr * .1} l${hr * .75},${hr * .35} l-${hr * .6},${hr * .5}Z" fill="${o.ruff}"/><path d="M${hx + hr * .5},${hy + hr * .45} l${hr * .3},${hr * .2}" stroke="#222" stroke-width="2.5"/>`;
  if (o.stripes) {
    s += `<path d="M${sx - srx * .5},${sy - sry * .3} C${hx - hr * .3},${hy - hr * .4} ${hx + hr * .2},${hy - hr * .3} ${hx + hr * .85},${hy - hr * .1}" stroke="#141414" stroke-width="${hr * .34}" fill="none" stroke-linecap="round"/>`;
  }
  if (o.dewlap)
    s += `<path d="M${hx - hr * .1},${hy + hr * .8} q-4,26 8,30 q6,-14 4,-30Z" fill="${o.body}"/>`;
  s += `<circle cx="${sx - srx * .88}" cy="${sy - sry * .2}" r="${hr * .15}" fill="#151515"/>`;
  s += `<circle cx="${hx - hr * .32}" cy="${hy - hr * .18}" r="${hr * .13}" fill="#151515"/><circle cx="${hx - hr * .36}" cy="${hy - hr * .24}" r="${hr * .045}" fill="#fff"/>`;
  if (o.whisk)
    s += `<path d="M${sx - srx * .5},${sy} l-18,-4 M${sx - srx * .5},${sy + 3} l-18,4" stroke="#333" stroke-width="1.2"/>`;
  s += `</g>`;
  return s;
}

export function hedgehog() {
  let s = bg('moss');
  const r = rnd(3);
  s += `<ellipse cx="210" cy="250" rx="120" ry="10" fill="rgba(0,0,0,.2)"/>`;
  s += `<path d="M100,250 C100,140 320,130 330,250Z" fill="#5a4636"/>`;
  for (let i = 0; i < 160; i++) {
    const a = Math.PI * (0.02 + r() * 0.96), rr = 60 + r() * 55, x = 215 + Math.cos(a) * rr * 1.05, y = 250 - Math.sin(a) * rr * .95;
    const l = 14 + r() * 8;
    s += `<path d="M${x},${y} l${Math.cos(a) * l},${-Math.sin(a) * l}" stroke="${i % 3 ? '#3a2c22' : '#d8c7ad'}" stroke-width="3" stroke-linecap="round"/>`;
  }
  s += `<path d="M108,250 C104,212 120,196 140,196 C150,206 156,226 160,250Z" fill="#b49a7c"/>`;
  s += `<path d="M112,212 C92,214 70,226 62,234 C76,240 100,242 120,240Z" fill="#c8b092"/><circle cx="62" cy="233" r="6" fill="#151515"/><circle cx="104" cy="218" r="5" fill="#151515"/><circle cx="103" cy="216" r="1.6" fill="#fff"/><ellipse cx="124" cy="202" rx="7" ry="6" fill="#9c8164"/>`;
  s += `<path d="M130,250 v6 M150,250 v6 M290,250 v6" stroke="#4a3a2c" stroke-width="6" stroke-linecap="round"/>`;
  return s;
}

export function seal() {
  let s = bg('water');
  s += `<path d="M60,240 C80,190 160,176 230,184 C300,190 360,210 370,250 L60,256Z" fill="#8c8a84"/><path d="M60,256 L370,250 L370,300 L50,300Z" fill="#6f6d68"/>`;
  s += `<path d="M100,196 C130,140 260,140 320,172 C350,186 360,196 352,206 C330,214 300,206 280,206 C220,212 140,214 100,206Z" fill="#5c5f63"/>`;
  const r = rnd(9);
  for (let i = 0; i < 22; i++) {
    const x = 150 + r() * 170, y = 160 + r() * 40;
    s += `<ellipse cx="${x}" cy="${y}" rx="${6 + r() * 4}" ry="${4 + r() * 3}" fill="none" stroke="#c9ccd0" stroke-width="2"/>`;
  }
  s += `<path d="M352,206 l26,-14 l-4,18 l8,10 l-28,-4Z" fill="#4a4d50"/><path d="M190,206 l-14,16 l30,-6Z" fill="#4a4d50"/>`;
  s += `<ellipse cx="110" cy="182" rx="36" ry="30" fill="#5c5f63"/><ellipse cx="82" cy="190" rx="16" ry="12" fill="#6c6f73"/>`;
  s += `<circle cx="106" cy="174" r="7" fill="#111"/><circle cx="104" cy="172" r="2" fill="#fff"/><circle cx="72" cy="186" r="3.5" fill="#111"/>`;
  s += `<path d="M78,194 l-26,-4 M78,197 l-26,4 M80,199 l-22,10" stroke="#ddd" stroke-width="1.3"/>`;
  return s;
}

export const leaf = (x, y, l, w, a, c, rib) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,0 Q${l * .45},${-w} ${l},0 Q${l * .45},${w} 0,0Z" fill="${c}"/>${rib !== false ? `<path d="M2,0 L${l * .92},0" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>` : ''}</g>`;
export const stem = (d, c, w) => `<path d="${d}" stroke="${c || '#4f7f3a'}" stroke-width="${w || 4}" fill="none" stroke-linecap="round"/>`;

export function flower(x, y, n, pr, pw, col, ctr, cr, rot) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = 360 / n * i + (rot || 0);
    s += `<ellipse cx="${x}" cy="${y - pr}" rx="${pw}" ry="${pr}" fill="${col}" transform="rotate(${a} ${x} ${y})" stroke="rgba(0,0,0,.08)"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${cr}" fill="${ctr}"/>`;
}

export function lilyOfTheValley() {
  let s = bg('meadow');
  s += leaf(190, 280, 215, 42, -98, '#3f7d3a') + leaf(205, 280, 200, 36, -76, '#4b8c42');
  s += stem('M196,280 Q178,170 236,108', '#5c8f45', 4);
  const P = t => [(1 - t) ** 2 * 196 + 2 * (1 - t) * t * 178 + t * t * 236, (1 - t) ** 2 * 280 + 2 * (1 - t) * t * 170 + t * t * 108];
  [.45, .55, .64, .73, .82, .9, .98].forEach((t, i) => {
    const [x, y] = P(t), dx = i % 2 ? 14 : 12, bx = x + dx, by = y + 18;
    s += stem(`M${x},${y} q${dx * .6},-2 ${dx},14`, '#6a9a50', 2);
    s += `<path d="M${bx - 9},${by} C${bx - 10},${by + 12} ${bx - 12},${by + 16} ${bx - 13},${by + 19} q4,-3 6,1 q3,-4 7,0 q4,-4 7,0 q3,-4 6,-1 C${bx + 12},${by + 16} ${bx + 10},${by + 12} ${bx + 9},${by} Q${bx},${by - 7} ${bx - 9},${by}Z" fill="#fff" stroke="#d9e3d0" stroke-width="1.2"/>`;
  });
  return s;
}

export function hepatica() {
  let s = bg('moss');
  const lv = (x, y, sc, a) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sc})"><path d="M0,0 C-30,-10 -44,-40 -22,-52 C-14,-62 -2,-60 0,-50 C2,-60 14,-62 22,-52 C44,-40 30,-10 0,0Z" fill="#3e6a34"/><path d="M0,0 C-30,-10 -44,-40 -22,-52 C-14,-40 -8,-20 0,0Z" fill="#6b3d5a" opacity=".35"/></g>`;
  s += lv(110, 262, 1.3, -30) + lv(300, 266, 1.2, 28) + lv(210, 272, 1.1, 4);
  [[150, 130, 1], [250, 110, 1.1], [205, 175, .9]].forEach(([x, y, k]) => {
    s += stem(`M${x},${y} Q${x + 5},${(y + 262) / 2} ${x - 8},262`, '#7a5a4a', 3);
    s += flower(x, y, 7, 22 * k, 11 * k, '#5a5fd8', '#f4f4ff', 7 * k, 10);
    for (let i = 0; i < 10; i++) {
      const a = i * 36 * Math.PI / 180;
      s += `<circle cx="${x + Math.cos(a) * 7 * k}" cy="${y + Math.sin(a) * 7 * k}" r="2" fill="#fff"/>`;
    }
  });
  return s;
}

export function woodAnemone() {
  let s = bg('moss');
  const whorl = (x, y) => {
    let r = '';
    [-150, -90, -30].forEach(a => {
      r += `<g transform="translate(${x} ${y}) rotate(${a + 180})">${[-22, 0, 22].map(b => `<path d="M0,0 L${46 * Math.cos(b * Math.PI / 180)},${46 * Math.sin(b * Math.PI / 180)} l-6,-6 l10,0 l-6,-8 l8,2Z" fill="#4e8a3e" stroke="#4e8a3e" stroke-width="7" stroke-linejoin="round"/>`).join('')}</g>`;
    });
    return r;
  };
  [[140, 110], [262, 130]].forEach(([x, y]) => {
    s += stem(`M${x},${y} Q${x - 6},${y + 80} ${x + 4},270`, '#7d5b4a', 3) + whorl(x - 2, y + 80);
    s += flower(x, y, 6, 26, 13, '#ffffff', '#f2cf2a', 8, 0);
    for (let i = 0; i < 12; i++) {
      const a = i * 30 * Math.PI / 180;
      s += `<circle cx="${x + Math.cos(a) * 9}" cy="${y + Math.sin(a) * 9}" r="2.2" fill="#e8b81a"/>`;
    }
  });
  return s;
}

export function dandelion() {
  let s = bg('meadow');
  const tooth = (x, y, a, l) => {
    let d = `M0,0 `;
    for (let i = 1; i <= 6; i++) {
      const px = l * i / 6;
      d += `L${px - l / 12},${-16 + i * 1.5} L${px},-4 `;
    }
    d += `L${l},0 `;
    for (let i = 6; i >= 1; i--) {
      const px = l * i / 6;
      d += `L${px},4 L${px - l / 12},${16 - i * 1.5} `;
    }
    return `<path transform="translate(${x} ${y}) rotate(${a})" d="${d}Z" fill="#4c8b39"/>`;
  };
  [-170, -150, -120, -60, -30, -8].forEach((a, i) => s += tooth(200, 276, a, 120 + (i % 2) * 20));
  s += stem('M200,276 Q186,190 160,110', '#7e9e50', 6) + stem('M206,276 Q240,200 292,96', '#9aae62', 4);
  for (let r = 36; r > 8; r -= 7)
    for (let i = 0; i < 30; i++) {
      const a = i * 12 + r * 5;
      s += `<ellipse cx="160" cy="${110 - r / 2}" rx="3.4" ry="${r / 2}" fill="${r > 25 ? '#f6c614' : '#f9d534'}" transform="rotate(${a} 160 110)"/>`;
    }
  s += `<circle cx="160" cy="110" r="7" fill="#f0b400"/>`;
  for (let i = 0; i < 46; i++) {
    const a = i * 7.8 * Math.PI / 180;
    s += `<path d="M292,96 l${Math.cos(a) * 36},${Math.sin(a) * 36}" stroke="#fff" stroke-width="1.2"/><circle cx="${292 + Math.cos(a) * 37}" cy="${96 + Math.sin(a) * 37}" r="3" fill="#fff" opacity=".9"/>`;
  }
  s += `<circle cx="292" cy="96" r="5" fill="#b49a6a"/>`;
  return s;
}

export function oxeyeDaisy() {
  let s = bg('meadow');
  [[120, 120, 1], [240, 90, 1.1], [300, 170, .85]].forEach(([x, y, k]) => {
    s += stem(`M${x},${y} Q${x + 10},${(y + 290) / 2} ${x - 4},300`, '#4f7f3a', 4);
    s += leaf(x + 4, y + 110, 40, 8, -30, '#4f7f3a', false);
    s += flower(x, y, 22, 30 * k, 5.5 * k, '#ffffff', '#f2c21a', 16 * k, 0);
  });
  return s;
}

export function harebell() {
  let s = bg('meadow');
  const bell = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x - 12},${y} C${x - 14},${y + 14} ${x - 18},${y + 26} ${x - 20},${y + 32} L${x - 12},${y + 28} L${x - 6},${y + 34} L${x},${y + 29} L${x + 6},${y + 34} L${x + 12},${y + 28} L${x + 20},${y + 32} C${x + 18},${y + 26} ${x + 14},${y + 14} ${x + 12},${y} Q${x},${y - 8} ${x - 12},${y}Z" fill="#6f6fd4"/><path d="M${x - 4},${y + 2} C${x - 6},${y + 14} ${x - 8},${y + 22} ${x - 9},${y + 28}" stroke="#9c9cf0" stroke-width="2" fill="none"/></g>`;
  s += stem('M150,290 C140,200 170,120 210,90', '#5f8a3e', 3) + stem('M240,290 C250,210 230,160 270,120', '#5f8a3e', 3) + stem('M180,200 Q160,170 120,150', '#5f8a3e', 2.5);
  s += leaf(150, 250, 46, 4, -70, '#5f8a3e', false) + leaf(244, 240, 40, 4, -110, '#5f8a3e', false);
  s += stem('M210,90 q14,0 16,14', '#5f8a3e', 2.5) + bell(226, 104, -10) + stem('M270,120 q12,2 12,16', '#5f8a3e', 2.5) + bell(282, 136, -8) + stem('M120,150 q-8,4 -6,16', '#5f8a3e', 2.5) + bell(114, 166, 10);
  return s;
}

export function heather() {
  let s = bg('moss');
  const r = rnd(21);
  [[110, -8], [160, -2], [210, 6], [260, -4], [300, 10]].forEach(([x, a]) => {
    s += `<g transform="rotate(${a} ${x} 280)">` + stem(`M${x},280 L${x},90`, '#6a4f3a', 4);
    for (let y = 100; y < 250; y += 9) {
      s += `<path d="M${x},${y} l-7,5 M${x},${y + 4} l7,5" stroke="#5f7d3e" stroke-width="3" stroke-linecap="round"/>`;
    }
    for (let y = 92; y < 190; y += 7) {
      s += `<circle cx="${x - 6 - r() * 3}" cy="${y}" r="5" fill="#c66bb8"/><circle cx="${x + 6 + r() * 3}" cy="${y + 3}" r="5" fill="#d47ec8"/>`;
    }
    s += `</g>`;
  });
  return s;
}

export function bilberry() {
  let s = bg('moss');
  const r = rnd(8);
  s += stem('M150,290 L160,200 L140,130 M160,200 L210,150 L250,90 M210,150 L270,170 M160,240 L100,200', '#4f8a3a', 5);
  [
    [140, 130, -120], [150, 170, -160], [230, 120, -60], [250, 90, -80], [200, 160, -140], [270, 170, -10], [110, 205, -170], [180, 190, -30]
  ].forEach(([x, y, a]) => s += leaf(x, y, 32, 13, a, '#5ea142'));
  [[176, 214], [196, 222], [236, 190], [120, 226], [268, 198], [220, 104]].forEach(([x, y]) => {
    s += stem(`M${x},${y - 16} l0,10`, '#4f8a3a', 2);
    s += `<circle cx="${x}" cy="${y}" r="13" fill="#2a3a6e"/><circle cx="${x}" cy="${y}" r="13" fill="#9fb0d8" opacity=".35"/><circle cx="${x}" cy="${y - 1}" r="4" fill="#1a244a"/><path d="M${x - 3},${y - 2} l6,2 M${x + 3},${y - 3} l-5,4" stroke="#7d8cb8" stroke-width="1.2"/>`;
  });
  return s;
}

export function lingonberry() {
  let s = bg('moss');
  s += stem('M120,290 C130,230 150,190 200,170 M280,290 C270,230 250,200 210,175', '#6a5a3a', 4);
  [
    [130, 240, -150], [140, 210, -30], [160, 190, -160], [270, 240, -20], [262, 212, -150], [240, 196, -30], [180, 178, -110], [230, 180, -60]
  ].forEach(([x, y, a]) => s += `<g>${leaf(x, y, 38, 17, a, '#2f6b30')}</g>`);
  const B = [[188, 150], [206, 142], [222, 152], [196, 166], [214, 168], [204, 126], [228, 134], [182, 134]];
  B.forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="12" fill="#c8102e"/><circle cx="${x - 4}" cy="${y - 4}" r="3.5" fill="#fff" opacity=".55"/><circle cx="${x + 3}" cy="${y + 6}" r="1.5" fill="#6d0718"/>`);
  return s;
}

export function wildStrawberry() {
  let s = bg('meadow');
  const tri = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${[-40, 0, 40].map(b => `<g transform="rotate(${b})"><path d="M0,0 C-20,-10 -20,-46 0,-56 C20,-46 20,-10 0,0Z" fill="#4c8b39"/><path d="M0,-4 L0,-50" stroke="#3a6e2b" stroke-width="1.5"/>${[-1, 1].map(m => [14, 26, 38].map(t => `<path d="M0,-${t} l${m * 12},-6" stroke="#3a6e2b" stroke-width="1"/>`).join('')).join('')}</g>`).join('')}</g>`;
  s += stem('M160,290 L150,190', '#5f8a3e', 3) + tri(150, 190, -20) + stem('M250,290 L270,170', '#5f8a3e', 3) + tri(270, 170, 15);
  s += stem('M200,290 C210,200 230,150 250,120', '#7a8f4a', 2.5) + stem('M250,120 q10,6 12,26', '#7a8f4a', 2) + stem('M235,150 q-10,10 -10,30', '#7a8f4a', 2);
  s += `<path d="M262,146 C246,150 244,176 262,196 C280,176 278,150 262,146Z" fill="#d7262e"/><path d="M252,148 l10,-6 l10,6 l-4,4 l-6,-3 l-6,3Z" fill="#4c8b39"/>`;
  [[256, 160], [266, 158], [260, 170], [270, 172], [254, 178], [264, 184]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="1.6" fill="#f6dc6a"/>`);
  s += flower(225, 186, 5, 12, 10, '#ffffff', '#f2c21a', 6, 0) + flower(250, 118, 5, 10, 8, '#ffffff', '#f2c21a', 5, 20);
  return s;
}

export function fireweed() {
  let s = bg('meadow');
  s += stem('M200,300 L200,40', '#7a4a5a', 5);
  for (let y = 280; y > 150; y -= 20)
    s += leaf(200, y, 70, 9, (y / 20) % 2 ? -20 : -160, '#4c7f3a');
  for (let y = 150, i = 0; y > 40; y -= 13, i++) {
    const sd = i % 2 ? 1 : -1, x = 200 + sd * 16, k = 1 - (150 - y) / 150;
    if (y > 70) {
      s += stem(`M200,${y + 6} L${x},${y}`, '#a04a7a', 2);
      for (let j = 0; j < 4; j++) {
        const a = j * 90 + 45;
        s += `<ellipse cx="${x}" cy="${y - 10 * k}" rx="${7 * k}" ry="${10 * k}" fill="#d14a9a" transform="rotate(${a} ${x} ${y})"/>`;
      }
      s += `<circle cx="${x}" cy="${y}" r="3" fill="#f2d0e4"/>`;
    }
    else
      s += `<ellipse cx="${200 + sd * 6}" cy="${y}" rx="4" ry="8" fill="#9a3a6a"/>`;
  }
  return s;
}

export function silverBirch() {
  let s = bg('forest');
  s += `<path d="M184,300 L190,30 L214,30 L222,300Z" fill="#f6f5f0"/>`;
  [[60, 10], [90, 14], [120, 8], [150, 12], [180, 10], [210, 16], [240, 9]].forEach(([y, w]) => s += `<path d="M${193 + (y % 30) / 3},${y} q${w / 2},-3 ${w},0" stroke="#222" stroke-width="3" fill="none"/>`);
  s += `<path d="M184,300 L188,232 Q200,242 214,230 L222,300Z" fill="#3a3632"/><path d="M190,240 l8,20 M206,236 l-4,26 M196,270 l12,10" stroke="#f6f5f0" stroke-width="2"/>`;
  const r = rnd(4);
  [[200, 60, 120, 170], [200, 90, 300, 190], [205, 50, 80, 120], [200, 40, 320, 110]].forEach(([x, y, ex, ey]) => {
    s += stem(`M${x},${y} Q${(x + ex) / 2},${y - 20} ${ex},${ey}`, '#4a3c30', 2.5);
    for (let i = 0; i < 16; i++) {
      const t = i / 16, px = (1 - t) ** 2 * x + 2 * (1 - t) * t * (x + ex) / 2 + t * t * ex, py = (1 - t) ** 2 * y + 2 * (1 - t) * t * (y - 20) + t * t * ey;
      s += `<path d="M${px},${py} l${-4 + r() * 8},${8 + r() * 6} l-5,6 l10,0Z" fill="${r() > .5 ? '#7fb24a' : '#9cc75c'}"/>`;
    }
  });
  return s;
}

export function spruceTree() {
  let s = bg('forest');
  s += `<rect x="192" y="240" width="16" height="50" fill="#5b4030"/>`;
  for (let i = 0; i < 7; i++) {
    const y = 40 + i * 30, w = 26 + i * 20;
    s += `<path d="M200,${y - 10} L${200 - w},${y + 38} Q200,${y + 28} ${200 + w},${y + 38}Z" fill="${i % 2 ? '#24563a' : '#2d6444'}"/>`;
  }
  [[150, 170], [250, 200], [230, 120]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="20" fill="#8a5a36"/><path d="M${x - 6},${y - 10} h12 M${x - 7},${y} h14 M${x - 6},${y + 10} h12" stroke="#5e3c22" stroke-width="2"/>`);
  return s;
}

export function scotsPine() {
  let s = bg('forest');
  s += `<path d="M190,300 L194,70 L208,70 L214,300Z" fill="#d17a3e"/><path d="M188,300 L190,210 L214,210 L216,300Z" fill="#6e5546"/><path d="M194,226 l4,16 M206,220 l-2,30 M196,262 l14,6" stroke="#4a3a30" stroke-width="3"/>`;
  s += stem('M200,90 Q150,80 110,60', '#9a5a30', 6) + stem('M202,80 Q260,70 300,48', '#9a5a30', 6) + stem('M200,110 Q240,110 280,100', '#9a5a30', 5);
  [[110, 56, 50], [180, 40, 46], [250, 36, 52], [300, 50, 40], [280, 96, 40], [140, 80, 36]].forEach(([x, y, w]) => s += `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .42}" fill="#3c6a3a"/><ellipse cx="${x - 6}" cy="${y - 4}" rx="${w * .7}" ry="${w * .25}" fill="#4f8048"/>`);
  return s;
}

export function flyAgaric() {
  let s = bg('moss');
  const m = (x, y, k) => {
    let r = `<path d="M${x - 14 * k},${y} C${x - 16 * k},${y + 60 * k} ${x - 22 * k},${y + 90 * k} ${x - 30 * k},${y + 100 * k} Q${x},${y + 110 * k} ${x + 30 * k},${y + 100 * k} C${x + 22 * k},${y + 90 * k} ${x + 16 * k},${y + 60 * k} ${x + 14 * k},${y}Z" fill="#f4f1e8"/><path d="M${x - 18 * k},${y + 26 * k} Q${x},${y + 40 * k} ${x + 18 * k},${y + 26 * k} L${x + 16 * k},${y + 20 * k} Q${x},${y + 30 * k} ${x - 16 * k},${y + 20 * k}Z" fill="#e2ddcf"/>`;
    r += `<path d="M${x - 70 * k},${y + 4 * k} C${x - 66 * k},${y - 60 * k} ${x + 66 * k},${y - 60 * k} ${x + 70 * k},${y + 4 * k} Q${x},${y + 14 * k} ${x - 70 * k},${y + 4 * k}Z" fill="#d42a1e"/><path d="M${x - 60 * k},${y - 20 * k} C${x - 40 * k},${y - 44 * k} ${x - 10 * k},${y - 48 * k} ${x + 10 * k},${y - 46 * k}" stroke="#ef5a3a" stroke-width="${6 * k}" fill="none" stroke-linecap="round"/>`;
    [[-40, -14], [-14, -32], [16, -30], [42, -12], [-24, -4], [6, -12], [30, 0], [-50, 0], [54, 2]].forEach(([dx, dy]) => r += `<ellipse cx="${x + dx * k}" cy="${y + dy * k}" rx="${5 * k}" ry="${4 * k}" fill="#fbf7ec"/>`);
    return r;
  };
  s += m(270, 170, .75) + m(160, 140, 1.05);
  return s;
}

export function chanterelle() {
  let s = bg('moss');
  const c = (x, y, k) => `<path d="M${x - 10 * k},${y + 70 * k} C${x - 12 * k},${y + 40 * k} ${x - 50 * k},${y + 16 * k} ${x - 52 * k},${y} q12,-10 26,-4 q14,-10 26,-2 q14,-8 26,0 q14,-6 26,4 C${x + 50 * k},${y + 16 * k} ${x + 12 * k},${y + 40 * k} ${x + 10 * k},${y + 70 * k}Z" fill="#f2a71e"/>${[-30, -15, 0, 15, 30].map(d => `<path d="M${x + d * k * .3},${y + 60 * k} Q${x + d * k * .8},${y + 30 * k} ${x + d * k * 1.4},${y + 8 * k}" stroke="#d98a0c" stroke-width="${2 * k}" fill="none"/>`).join('')}<ellipse cx="${x}" cy="${y}" rx="${48 * k}" ry="${8 * k}" fill="#f7bc3a"/>`;
  s += c(140, 170, 1) + c(250, 150, 1.2) + c(320, 200, .7);
  return s;
}

export const FW = 'M204,142 C230,90 300,48 352,58 C366,90 352,128 320,150 C285,165 240,168 206,160 Z', HW = 'M206,160 C250,160 300,170 310,205 C312,240 280,262 245,255 C222,248 210,215 206,175 Z';

export function fly(base, fore, hind, extra, bgT) {
  const cf = uid(), chh = uid();
  const half = `<defs><clipPath id="${cf}"><path d="${FW}"/></clipPath><clipPath id="${chh}"><path d="${HW}"/></clipPath></defs>` +
    `<path d="${HW}" fill="${base[1] || base[0]}"/><g clip-path="url(#${chh})">${hind}</g><path d="${FW}" fill="${base[0]}"/><g clip-path="url(#${cf})">${fore}</g>${extra || ''}`;
  let s = bg(bgT || 'bloom');
  s += `<g>${half}</g><g transform="translate(400 0) scale(-1 1)">${half.replace(new RegExp(cf, 'g'), cf + 'm').replace(new RegExp(chh, 'g'), chh + 'm')}</g>`;
  s += `<path d="M196,112 Q180,70 166,52 M204,112 Q220,70 234,52" stroke="#222" stroke-width="2.5" fill="none"/><circle cx="166" cy="52" r="4" fill="#222"/><circle cx="234" cy="52" r="4" fill="#222"/>`;
  s += `<ellipse cx="200" cy="175" rx="8" ry="52" fill="#2b2420"/><circle cx="200" cy="118" r="10" fill="#2b2420"/>`;
  return s;
}

export const rim = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
export const dots = (pts, c, r) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

export function smallTortoiseshell() {
  const f = `<ellipse cx="214" cy="160" rx="32" ry="26" fill="#3a2a20"/><rect x="232" y="72" width="22" height="34" fill="#1f1a17" transform="rotate(-20 243 89)"/><rect x="270" y="58" width="20" height="30" fill="#1f1a17" transform="rotate(-20 280 73)"/><rect x="306" y="50" width="20" height="28" fill="#1f1a17" transform="rotate(-15 316 64)"/><circle cx="262" cy="80" r="9" fill="#f2d14a"/><circle cx="296" cy="66" r="8" fill="#f2d14a"/><circle cx="342" cy="66" r="6" fill="#fff"/><circle cx="252" cy="128" r="8" fill="#1f1a17"/><circle cx="282" cy="122" r="7" fill="#1f1a17"/>` + rim(FW, '#2b1d16', 16) + dots([[350, 96], [340, 120], [322, 140], [296, 155]], '#3d7fd6', 3.5);
  const h = `<ellipse cx="228" cy="192" rx="42" ry="48" fill="#3a2a20"/>` + rim(HW, '#2b1d16', 18) + dots([[306, 212], [298, 236], [278, 252], [252, 256], [230, 248]], '#3d7fd6', 3.5);
  return fly(['#e2591e', '#e2591e'], f, h);
}

export function brimstone() {
  const v = `<path d="M206,150 L340,70 M206,155 L330,120 M210,158 L300,150" stroke="#d7c41e" stroke-width="1.5" fill="none"/>`;
  return fly(['#f4e640', '#efe24a'], v + `<circle cx="282" cy="112" r="5" fill="#e88a1a"/>`, `<path d="M208,170 L300,220 M210,175 L260,250" stroke="#d7c41e" stroke-width="1.5"/><circle cx="262" cy="206" r="5" fill="#e88a1a"/>`);
}

export function peacockButterfly() {
  const f = rim(FW, '#5a3a2e', 10) + `<ellipse cx="316" cy="86" rx="28" ry="24" fill="#f1d773"/><ellipse cx="316" cy="86" rx="20" ry="16" fill="#2a1a1a"/><circle cx="310" cy="82" r="5" fill="#7fb7ef"/><circle cx="324" cy="90" r="4" fill="#7fb7ef"/><circle cx="318" cy="76" r="3" fill="#fff"/><ellipse cx="290" cy="74" rx="8" ry="5" fill="#2a1a1a"/>`;
  const h = rim(HW, '#5a3a2e', 14) + `<ellipse cx="270" cy="216" rx="28" ry="26" fill="#9aa0a6"/><ellipse cx="270" cy="216" rx="22" ry="20" fill="#1a1414"/>` + dots([[262, 210], [278, 220], [268, 226]], '#5fa0e8', 4);
  return fly(['#a8261f', '#9c241f'], f, h);
}

export function redAdmiral() {
  const f = `<path d="M244,86 Q276,118 302,154" stroke="#e03a22" stroke-width="20" fill="none"/>` + dots([[326, 70], [342, 88], [312, 92], [338, 108]], '#fff', 5);
  const h = rim(HW, '#e03a22', 26) + dots([[292, 220], [278, 240], [258, 246]], '#1c1a1a', 3) + `<circle cx="236" cy="244" r="6" fill="#3d6fd6"/>`;
  return fly(['#1d1b1b', '#1d1b1b'], f, h);
}

export function swallowtail() {
  const f = `<ellipse cx="214" cy="152" rx="28" ry="20" fill="#2a2420"/><path d="M228,98 l14,26 M262,74 l12,30 M296,60 l8,26" stroke="#2a2420" stroke-width="10"/>` + rim(FW, '#2a2420', 22) + dots([[352, 74], [350, 100], [338, 124], [318, 142], [290, 154]], '#f2d34f', 4);
  const h = `<path d="M210,170 L300,200 M210,180 L270,250" stroke="#2a2420" stroke-width="4"/>` + rim(HW, '#2a2420', 28) + dots([[300, 214], [290, 236], [268, 250]], '#4a7fd6', 5) + dots([[304, 202], [296, 226], [276, 246], [250, 256]], '#f2d34f', 3) + `<circle cx="226" cy="242" r="10" fill="#d8361f"/><circle cx="226" cy="242" r="4" fill="#3a5fb8"/>`;
  return fly(['#f2d34f', '#f2d34f'], f, h, `<path d="M282,252 Q296,270 300,288 Q290,282 278,258Z" fill="#2a2420"/>`);
}

export function beetle(o) {
  let s = bg('bloom');
  const ce = uid();
  s += `<g stroke="#1a1a1a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M150,130 l-30,-14 l-12,-18 M250,130 l30,-14 l12,-18 M140,170 l-40,4 l-16,16 M260,170 l40,4 l16,16 M150,215 l-30,22 l-6,22 M250,215 l30,22 l6,22"/><path d="M188,70 l-14,-24 M212,70 l14,-24" stroke-width="3"/></g>`;
  s += `<ellipse cx="200" cy="78" rx="${o.headW || 22}" ry="16" fill="#151515"/>` + (o.headDots ? `<circle cx="190" cy="74" r="4" fill="#fff"/><circle cx="210" cy="74" r="4" fill="#fff"/>` : '');
  s += `<ellipse cx="200" cy="104" rx="${o.proW || 46}" ry="24" fill="${o.pro}"/>` + (o.proMarks || '');
  s += `<defs><clipPath id="${ce}"><path d="${o.ely}"/></clipPath></defs><path d="${o.ely}" fill="${o.col}"/><g clip-path="url(#${ce})">${o.marks || ''}</g><path d="M200,120 L200,250" stroke="rgba(0,0,0,.45)" stroke-width="2.5"/>`;
  s += `<ellipse cx="${200 - o.hl}" cy="150" rx="14" ry="26" fill="#fff" opacity=".28" transform="rotate(20 ${200 - o.hl} 150)"/>`;
  return s;
}

export function ladybird() {
  return beetle({
    pro: '#151515', proMarks: '<ellipse cx="166" cy="100" rx="9" ry="10" fill="#fff"/><ellipse cx="234" cy="100" rx="9" ry="10" fill="#fff"/>', col: '#d6231e', ely: 'M200,118 C120,112 112,170 130,210 C150,250 250,250 270,210 C288,170 280,112 200,118Z', headDots: 1, hl: 42,
    marks: dots([[200, 124], [164, 150], [236, 150], [150, 196], [250, 196], [176, 228], [224, 228]], '#151515', 13)
  });
}

export function roseChafer() {
  const g = uid();
  return beetle({
    pro: '#1f8a46', proW: 40, col: `url(#${g})`, hl: 38, ely: 'M200,120 C140,118 136,150 140,200 C144,240 170,256 200,256 C230,256 256,240 260,200 C264,150 260,118 200,120Z',
    marks: `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4cc46a"/><stop offset=".5" stop-color="#1f8a46"/><stop offset="1" stop-color="#0f5a3a"/></linearGradient></defs><rect x="0" y="0" width="400" height="300" fill="url(#${g})"/>` + [[170, 190], [232, 200], [180, 226], [222, 232], [162, 214], [240, 176]].map(([x, y]) => `<path d="M${x},${y} l8,-3 l2,6 l-7,2Z" fill="#f4f4f0"/>`).join('')
  });
}

export function bumblebee() {
  let s = bg('bloom');
  s += `<ellipse cx="140" cy="140" rx="70" ry="28" fill="#dfe8ee" opacity=".7" transform="rotate(-25 140 140)" stroke="#9fb0bc"/><ellipse cx="260" cy="140" rx="70" ry="28" fill="#dfe8ee" opacity=".7" transform="rotate(25 260 140)" stroke="#9fb0bc"/>`;
  s += `<g stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M175,140 l-34,26 M225,140 l34,26 M178,172 l-40,30 M222,172 l40,30 M182,205 l-30,40 M218,205 l30,40"/></g>`;
  s += `<ellipse cx="200" cy="200" rx="52" ry="66" fill="#141414" stroke="#141414" stroke-width="6" stroke-dasharray="2 3"/>`;
  s += `<path d="M152,170 Q200,160 248,170 L250,192 Q200,182 150,192Z" fill="#f2c21a"/><path d="M160,236 Q200,250 240,236 Q236,262 200,266 Q164,262 160,236Z" fill="#f6f2e2"/><path d="M166,226 Q200,236 234,226 L238,238 Q200,250 162,238Z" fill="#e8b860"/>`;
  s += `<circle cx="200" cy="124" r="36" fill="#141414" stroke="#141414" stroke-width="6" stroke-dasharray="2 3"/><path d="M166,112 Q200,96 234,112 L232,128 Q200,114 168,128Z" fill="#f2c21a"/>`;
  s += `<ellipse cx="200" cy="82" rx="22" ry="17" fill="#141414"/><path d="M190,70 q-12,-24 -26,-30 M210,70 q12,-24 26,-30" stroke="#111" stroke-width="3" fill="none"/>`;
  return s;
}

export function honeyBee() {
  let s = bg('bloom');
  s += `<g stroke="#5a6a74" stroke-width="1.2"><ellipse cx="146" cy="132" rx="66" ry="22" fill="#eef4f8" opacity=".75" transform="rotate(-28 146 132)"/><ellipse cx="254" cy="132" rx="66" ry="22" fill="#eef4f8" opacity=".75" transform="rotate(28 254 132)"/><ellipse cx="160" cy="160" rx="44" ry="15" fill="#eef4f8" opacity=".75" transform="rotate(-10 160 160)"/><ellipse cx="240" cy="160" rx="44" ry="15" fill="#eef4f8" opacity=".75" transform="rotate(10 240 160)"/></g>`;
  s += `<g stroke="#2a1d12" stroke-width="4" stroke-linecap="round"><path d="M182,140 l-30,20 M218,140 l30,20 M184,160 l-36,30 M216,160 l36,30 M186,178 l-24,46 M214,178 l24,46"/></g>`;
  s += `<ellipse cx="200" cy="212" rx="32" ry="56" fill="#c8862b"/>`;
  [184, 204, 224, 244].forEach(y => s += `<path d="M170,${y} Q200,${y + 8} 230,${y}" stroke="#3a2715" stroke-width="9" fill="none"/>`);
  s += `<ellipse cx="200" cy="146" rx="28" ry="26" fill="#8a6136" stroke="#b78a52" stroke-width="5" stroke-dasharray="2 3"/><ellipse cx="200" cy="108" rx="20" ry="16" fill="#3a2715"/><ellipse cx="186" cy="104" rx="6" ry="10" fill="#1a120a"/><ellipse cx="214" cy="104" rx="6" ry="10" fill="#1a120a"/><path d="M192,94 q-10,-20 -22,-26 M208,94 q10,-20 22,-26" stroke="#2a1d12" stroke-width="3" fill="none"/>`;
  return s;
}

export function dragonfly() {
  let s = bg('bloom');
  const w = (x, y, rx, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="16" fill="#e2a94a" opacity=".45" stroke="#8a5a20" stroke-width="1.2" transform="rotate(${a} ${x} ${y})"/><path d="M${x - rx},${y} L${x + rx},${y}" stroke="#8a5a20" stroke-width="1" transform="rotate(${a} ${x} ${y})"/>`;
  s += w(118, 96, 90, -6) + w(282, 96, 90, 6) + w(122, 132, 84, 8) + w(278, 132, 84, -8);
  s += `<rect x="193" y="138" width="14" height="148" rx="7" fill="#7a4a24"/>`;
  for (let y = 150; y < 280; y += 16)
    s += `<circle cx="196" cy="${y}" r="2.5" fill="#7fc0e8"/><circle cx="204" cy="${y}" r="2.5" fill="#f2d14a"/>`;
  s += `<ellipse cx="200" cy="112" rx="18" ry="30" fill="#7a4a24"/><path d="M190,96 l6,30 M210,96 l-6,30" stroke="#f2d14a" stroke-width="4"/>`;
  s += `<circle cx="186" cy="74" r="16" fill="#5a86b0"/><circle cx="214" cy="74" r="16" fill="#5a86b0"/><circle cx="182" cy="70" r="4" fill="#fff" opacity=".6"/><circle cx="210" cy="70" r="4" fill="#fff" opacity=".6"/>`;
  return s;
}

export function woodAnt() {
  let s = bg('moss');
  s += `<g stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"><path d="M160,160 l-20,40 l-14,30 M175,162 l4,44 l-6,28 M188,160 l26,38 l18,30 M164,150 l-30,-30 l-20,10 M180,150 l2,-30 M190,150 l28,-24"/><path d="M96,132 l-14,-34 l-26,-6 M106,128 l-2,-38 l-22,-14"/></g>`;
  s += `<ellipse cx="108" cy="146" rx="28" ry="24" fill="#3a1e14"/><ellipse cx="104" cy="152" rx="20" ry="14" fill="#a8452a"/><circle cx="96" cy="140" r="5" fill="#111"/><path d="M82,158 l-12,4 M84,164 l-10,8" stroke="#2a1a12" stroke-width="3"/>`;
  s += `<ellipse cx="172" cy="152" rx="34" ry="16" fill="#b04e2c"/><ellipse cx="180" cy="144" rx="14" ry="7" fill="#3a1e14"/><ellipse cx="214" cy="152" rx="8" ry="12" fill="#a8452a"/>`;
  s += `<ellipse cx="266" cy="160" rx="54" ry="38" fill="#1d1715"/><ellipse cx="250" cy="146" rx="22" ry="9" fill="#fff" opacity=".18"/>`;
  return s;
}
