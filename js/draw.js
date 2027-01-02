/* SVG helpers and species drawings. A drawing is shown only for a species that has no photo. */
let UID = 0;
/* unique ids for SVG gradients and clip paths */
const uid = () => 'k' + (++UID);
const svg = (inner, label) => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || 'Lajikuva'}">${inner}</svg>`;

const rnd = (seed) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

function spruce(x, y, h, c) {
  return `<polygon fill="${c}" points="${x},${y - h} ${x - h * .17},${y - h * .62} ${x - h * .09},${y - h * .62} ${x - h * .27},${y - h * .3} ${x - h * .14},${y - h * .3} ${x - h * .34},${y} ${x + h * .34},${y} ${x + h * .14},${y - h * .3} ${x + h * .27},${y - h * .3} ${x + h * .09},${y - h * .62} ${x + h * .17},${y - h * .62}"/>`;
}

function bg(t) {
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

function bird(p) {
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
  const bodyTransform = o.pose === 'cling' ? `rotate(50 200 160) translate(10 -5)` : `translate(200 175) scale(${o.size}) translate(-200 -175)`;
  s += `<defs><clipPath id="${cb}">${BODY}</clipPath><clipPath id="${ch}">${HEAD}</clipPath><clipPath id="${cw}">${WING}</clipPath><clipPath id="${cu}">${BODY}${HEAD}</clipPath></defs><g transform="${bodyTransform}">`;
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

function water(p) {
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
  let hx, hy, hr = 28, hry;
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

function quad(p) {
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
  /* groundY: the line the animal stands on */
  const groundY = 262, cy = groundY - o.legLen - o.ry * .55, cx = 225, legC = o.legC || o.body, lw = Math.max(11, o.ry * .33), head = o.head || o.body;
  const cb = uid();
  let s = bg(o.bg);
  s += `<g transform="translate(200 ${groundY}) scale(${o.scale}) translate(-200 -${groundY})">`;
  s += `<ellipse cx="${cx - 10}" cy="${groundY + 2}" rx="${o.rx * 1.2}" ry="7" fill="rgba(0,0,0,.18)"/>`;
  const xs = [cx - o.rx * .62, cx - o.rx * .36, cx + o.rx * .44, cx + o.rx * .68];
  const leg = (x, f) => {
    const top = cy + o.ry * .2, mid = top + (groundY - top) * .45;
    return `<g ${f ? 'opacity=".72"' : ''}><rect x="${x - lw / 2}" y="${top}" width="${lw}" height="${mid - top + 4}" rx="${lw / 2}" fill="${o.body}"/><rect x="${x - lw / 2 + 1}" y="${mid}" width="${lw - 2}" height="${groundY - mid}" rx="${lw / 3}" fill="${legC}"/></g>`;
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

const leaf = (x, y, l, w, a, c, rib) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0,0 Q${l * .45},${-w} ${l},0 Q${l * .45},${w} 0,0Z" fill="${c}"/>${rib !== false ? `<path d="M2,0 L${l * .92},0" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>` : ''}</g>`;
const stem = (d, c, w) => `<path d="${d}" stroke="${c || '#4f7f3a'}" stroke-width="${w || 4}" fill="none" stroke-linecap="round"/>`;

function flower(x, y, n, pr, pw, col, ctr, cr, rot) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = 360 / n * i + (rot || 0);
    s += `<ellipse cx="${x}" cy="${y - pr}" rx="${pw}" ry="${pr}" fill="${col}" transform="rotate(${a} ${x} ${y})" stroke="rgba(0,0,0,.08)"/>`;
  }
  return s + `<circle cx="${x}" cy="${y}" r="${cr}" fill="${ctr}"/>`;
}

const FW = 'M204,142 C230,90 300,48 352,58 C366,90 352,128 320,150 C285,165 240,168 206,160 Z', HW = 'M206,160 C250,160 300,170 310,205 C312,240 280,262 245,255 C222,248 210,215 206,175 Z';

function fly(base, fore, hind, extra, bgT) {
  const cf = uid(), chh = uid();
  const half = `<defs><clipPath id="${cf}"><path d="${FW}"/></clipPath><clipPath id="${chh}"><path d="${HW}"/></clipPath></defs>` +
    `<path d="${HW}" fill="${base[1] || base[0]}"/><g clip-path="url(#${chh})">${hind}</g><path d="${FW}" fill="${base[0]}"/><g clip-path="url(#${cf})">${fore}</g>${extra || ''}`;
  let s = bg(bgT || 'bloom');
  s += `<g>${half}</g><g transform="translate(400 0) scale(-1 1)">${half.replace(new RegExp(cf, 'g'), cf + 'm').replace(new RegExp(chh, 'g'), chh + 'm')}</g>`;
  s += `<path d="M196,112 Q180,70 166,52 M204,112 Q220,70 234,52" stroke="#222" stroke-width="2.5" fill="none"/><circle cx="166" cy="52" r="4" fill="#222"/><circle cx="234" cy="52" r="4" fill="#222"/>`;
  s += `<ellipse cx="200" cy="175" rx="8" ry="52" fill="#2b2420"/><circle cx="200" cy="118" r="10" fill="#2b2420"/>`;
  return s;
}

const rim = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const dots = (pts, c, r) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

function beetle(o) {
  let s = bg('bloom');
  const ce = uid();
  s += `<g stroke="#1a1a1a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M150,130 l-30,-14 l-12,-18 M250,130 l30,-14 l12,-18 M140,170 l-40,4 l-16,16 M260,170 l40,4 l16,16 M150,215 l-30,22 l-6,22 M250,215 l30,22 l6,22"/><path d="M188,70 l-14,-24 M212,70 l14,-24" stroke-width="3"/></g>`;
  s += `<ellipse cx="200" cy="78" rx="${o.headW || 22}" ry="16" fill="#151515"/>` + (o.headDots ? `<circle cx="190" cy="74" r="4" fill="#fff"/><circle cx="210" cy="74" r="4" fill="#fff"/>` : '');
  s += `<ellipse cx="200" cy="104" rx="${o.proW || 46}" ry="24" fill="${o.pro}"/>` + (o.proMarks || '');
  s += `<defs><clipPath id="${ce}"><path d="${o.ely}"/></clipPath></defs><path d="${o.ely}" fill="${o.col}"/><g clip-path="url(#${ce})">${o.marks || ''}</g><path d="M200,120 L200,250" stroke="rgba(0,0,0,.45)" stroke-width="2.5"/>`;
  s += `<ellipse cx="${200 - o.hl}" cy="150" rx="14" ry="26" fill="#fff" opacity=".28" transform="rotate(20 ${200 - o.hl} 150)"/>`;
  return s;
}
