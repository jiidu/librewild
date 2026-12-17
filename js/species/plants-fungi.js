/* Plants and fungi. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */
/* Uses: bg, bilberry, chanterelle, dandelion, fireweed, flower, flyAgaric, harebell, heather, hepatica, leaf, lilyOfTheValley, lingonberry, oxeyeDaisy, rnd, scotsPine, silverBirch, spruceTree, stem, wildStrawberry, woodAnemone (draw.js) */

const PLANTS_FUNGI = [
  {
    id: 'lily-of-the-valley',
    latin: 'Convallaria majalis',
    kind: 'flower',
    name: { fi: 'Kielo', sv: 'Liljekonvalj', en: 'Lily of the valley' },
    fact: {
      fi: 'Suomen kansalliskukka. Valkoiset kellot riippuvat varressa. Kasvi on myrkyllinen.',
      sv: 'Finlands nationalblomma. Vita klockor hänger från stjälken. Växten är giftig.',
      en: 'Finland\'s national flower. White bells hang from the stem. The plant is poisonous.',
    },
    photo: {
      file: 'images/lily-of-the-valley.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Convallaria majalis inflorescence - Keila.jpg',
    },
    draw: function lilyOfTheValley() {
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
    },
  },
  {
    id: 'liverleaf',
    latin: 'Hepatica nobilis',
    kind: 'flower',
    name: { fi: 'Sinivuokko', sv: 'Blåsippa', en: 'Liverleaf' },
    fact: {
      fi: 'Kukkii aikaisin keväällä. Lehdet ovat kolmeliuskaiset.',
      sv: 'Blommar tidigt på våren. Bladen är treflikiga.',
      en: 'Flowers early in spring. The leaves are three-lobed.',
    },
    photo: {
      file: 'images/liverleaf.webp',
      credit: 'Archenzo (Wikimedia Commons), CC BY-SA 3.0',
      source: 'File:Hepatica nobilis plant.JPG',
    },
    draw: function hepatica() {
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
    },
  },
  {
    id: 'wood-anemone',
    latin: 'Anemone nemorosa',
    kind: 'flower',
    name: { fi: 'Valkovuokko', sv: 'Vitsippa', en: 'Wood anemone' },
    fact: {
      fi: 'Valkoiset kukat peittävät lehtojen pohjan keväällä. Varren lehdet ovat syvään liuskottuneet.',
      sv: 'Vita blommor täcker lundarna på våren. Stjälkbladen är djupt flikiga.',
      en: 'White flowers carpet groves in spring. The stem leaves are deeply divided.',
    },
    photo: {
      file: 'images/wood-anemone.webp',
      credit: 'W. Bulach, CC BY-SA 4.0',
      source: 'File:.00 2814 Blüte des Buschwindröschen (Anemone nemorosa).jpg',
    },
    draw: function woodAnemone() {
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
    },
  },
  {
    id: 'dandelion',
    latin: 'Taraxacum officinale',
    kind: 'flower',
    name: { fi: 'Voikukka', sv: 'Maskros', en: 'Dandelion' },
    fact: {
      fi: 'Keltainen kukka, jonka lehdet ovat hampaiset. Kukasta kehittyy valkoinen siemenpallo.',
      sv: 'En gul blomma med tandade blad. Blomman blir till en vit fröboll.',
      en: 'A yellow flower with toothed leaves. The flower turns into a white seed head.',
    },
    photo: {
      file: 'images/dandelion.webp',
      credit: 'Maksim (Wikimedia Commons), CC BY-SA 3.0',
      source: 'File:Maskros 2.jpg',
    },
    draw: function dandelion() {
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
    },
  },
  {
    id: 'oxeye-daisy',
    latin: 'Leucanthemum vulgare',
    kind: 'flower',
    name: { fi: 'Päivänkakkara', sv: 'Prästkrage', en: 'Oxeye daisy' },
    fact: {
      fi: 'Valkoiset reunakukat ja keltainen keskusta. Tuttu niittyjen ja pientareiden kasvi.',
      sv: 'Vita strålblommor och gul mitt. En välkänd växt på ängar och vägkanter.',
      en: 'White ray florets and a yellow centre. A familiar plant of meadows and roadsides.',
    },
    photo: {
      file: 'images/oxeye-daisy.webp',
      credit: 'Victor M. Vicente Selvas, Public domain',
      source: 'File:Leucanthemum vulgare15.06.07.JPG',
    },
    draw: function oxeyeDaisy() {
      let s = bg('meadow');
      [[120, 120, 1], [240, 90, 1.1], [300, 170, .85]].forEach(([x, y, k]) => {
        s += stem(`M${x},${y} Q${x + 10},${(y + 290) / 2} ${x - 4},300`, '#4f7f3a', 4);
        s += leaf(x + 4, y + 110, 40, 8, -30, '#4f7f3a', false);
        s += flower(x, y, 22, 30 * k, 5.5 * k, '#ffffff', '#f2c21a', 16 * k, 0);
      });
      return s;
    },
  },
  {
    id: 'harebell',
    latin: 'Campanula rotundifolia',
    kind: 'flower',
    name: { fi: 'Kissankello', sv: 'Liten blåklocka', en: 'Harebell' },
    fact: {
      fi: 'Sinivioletit kellot nuokkuvat ohuissa varsissa.',
      sv: 'Blåvioletta klockor nickar på tunna stjälkar.',
      en: 'Blue-violet bells nod on thin stems.',
    },
    photo: {
      file: 'images/harebell.webp',
      credit: 'Tigerente (Wikimedia Commons), CC BY-SA 3.0',
      source: 'File:Campanula rotondifolia.jpg',
    },
    draw: function harebell() {
      let s = bg('meadow');
      const bell = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x - 12},${y} C${x - 14},${y + 14} ${x - 18},${y + 26} ${x - 20},${y + 32} L${x - 12},${y + 28} L${x - 6},${y + 34} L${x},${y + 29} L${x + 6},${y + 34} L${x + 12},${y + 28} L${x + 20},${y + 32} C${x + 18},${y + 26} ${x + 14},${y + 14} ${x + 12},${y} Q${x},${y - 8} ${x - 12},${y}Z" fill="#6f6fd4"/><path d="M${x - 4},${y + 2} C${x - 6},${y + 14} ${x - 8},${y + 22} ${x - 9},${y + 28}" stroke="#9c9cf0" stroke-width="2" fill="none"/></g>`;
      s += stem('M150,290 C140,200 170,120 210,90', '#5f8a3e', 3) + stem('M240,290 C250,210 230,160 270,120', '#5f8a3e', 3) + stem('M180,200 Q160,170 120,150', '#5f8a3e', 2.5);
      s += leaf(150, 250, 46, 4, -70, '#5f8a3e', false) + leaf(244, 240, 40, 4, -110, '#5f8a3e', false);
      s += stem('M210,90 q14,0 16,14', '#5f8a3e', 2.5) + bell(226, 104, -10) + stem('M270,120 q12,2 12,16', '#5f8a3e', 2.5) + bell(282, 136, -8) + stem('M120,150 q-8,4 -6,16', '#5f8a3e', 2.5) + bell(114, 166, 10);
      return s;
    },
  },
  {
    id: 'heather',
    latin: 'Calluna vulgaris',
    kind: 'flower',
    name: { fi: 'Kanerva', sv: 'Ljung', en: 'Heather' },
    fact: {
      fi: 'Varpu, jonka pienet vaaleanpunaiset kukat kukkivat loppukesällä.',
      sv: 'Ett ris vars små rosa blommor slår ut på sensommaren.',
      en: 'A dwarf shrub whose small pink flowers bloom in late summer.',
    },
    photo: {
      file: 'images/heather.webp',
      credit: 'Aqwis, CC BY-SA 3.0',
      source: 'File:CallunaVulgaris.jpg',
    },
    draw: function heather() {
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
    },
  },
  {
    id: 'bilberry',
    latin: 'Vaccinium myrtillus',
    kind: 'berry',
    name: { fi: 'Mustikka', sv: 'Blåbär', en: 'Bilberry' },
    fact: {
      fi: 'Varpu, jonka varret ovat vihreät ja kulmikkaat. Marjat ovat sinimustia ja sisältä sinisiä.',
      sv: 'Ett ris med gröna, kantiga stjälkar. Bären är blåsvarta och blå inuti.',
      en: 'A dwarf shrub with green, angular stems. The berries are blue-black and blue inside.',
    },
    photo: {
      file: 'images/bilberry.webp',
      credit: 'Татьяна Прозорова, CC0',
      source: 'File:Vaccinium myrtillus 30999834.jpg',
    },
    draw: function bilberry() {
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
    },
  },
  {
    id: 'lingonberry',
    latin: 'Vaccinium vitis-idaea',
    kind: 'berry',
    name: { fi: 'Puolukka', sv: 'Lingon', en: 'Lingonberry' },
    fact: {
      fi: 'Ikivihreät, kiiltävät ja nahkeat lehdet. Punaiset marjat kasvavat terttuina.',
      sv: 'Vintergröna, glansiga och läderartade blad. Röda bär växer i klasar.',
      en: 'Evergreen, glossy, leathery leaves. Red berries grow in clusters.',
    },
    photo: {
      file: 'images/lingonberry.webp',
      credit: 'Jonas Bergsten, Public domain',
      source: 'File:Vaccinium vitis-idaea 20060824 003.jpg',
    },
    draw: function lingonberry() {
      let s = bg('moss');
      s += stem('M120,290 C130,230 150,190 200,170 M280,290 C270,230 250,200 210,175', '#6a5a3a', 4);
      [
        [130, 240, -150], [140, 210, -30], [160, 190, -160], [270, 240, -20], [262, 212, -150], [240, 196, -30], [180, 178, -110], [230, 180, -60]
      ].forEach(([x, y, a]) => s += `<g>${leaf(x, y, 38, 17, a, '#2f6b30')}</g>`);
      const B = [[188, 150], [206, 142], [222, 152], [196, 166], [214, 168], [204, 126], [228, 134], [182, 134]];
      B.forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="12" fill="#c8102e"/><circle cx="${x - 4}" cy="${y - 4}" r="3.5" fill="#fff" opacity=".55"/><circle cx="${x + 3}" cy="${y + 6}" r="1.5" fill="#6d0718"/>`);
      return s;
    },
  },
  {
    id: 'wild-strawberry',
    latin: 'Fragaria vesca',
    kind: 'berry',
    name: { fi: 'Metsämansikka', sv: 'Smultron', en: 'Wild strawberry' },
    fact: {
      fi: 'Lehdet ovat kolmisormiset ja kukat valkoiset. Pienet punaiset marjat ovat makeita.',
      sv: 'Tredelade blad och vita blommor. De små röda bären är söta.',
      en: 'Three-part leaves and white flowers. The small red berries are sweet.',
    },
    photo: {
      file: 'images/wild-strawberry.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Fragaria vesca LC0389.jpg',
    },
    draw: function wildStrawberry() {
      let s = bg('meadow');
      const tri = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${[-40, 0, 40].map(b => `<g transform="rotate(${b})"><path d="M0,0 C-20,-10 -20,-46 0,-56 C20,-46 20,-10 0,0Z" fill="#4c8b39"/><path d="M0,-4 L0,-50" stroke="#3a6e2b" stroke-width="1.5"/>${[-1, 1].map(m => [14, 26, 38].map(t => `<path d="M0,-${t} l${m * 12},-6" stroke="#3a6e2b" stroke-width="1"/>`).join('')).join('')}</g>`).join('')}</g>`;
      s += stem('M160,290 L150,190', '#5f8a3e', 3) + tri(150, 190, -20) + stem('M250,290 L270,170', '#5f8a3e', 3) + tri(270, 170, 15);
      s += stem('M200,290 C210,200 230,150 250,120', '#7a8f4a', 2.5) + stem('M250,120 q10,6 12,26', '#7a8f4a', 2) + stem('M235,150 q-10,10 -10,30', '#7a8f4a', 2);
      s += `<path d="M262,146 C246,150 244,176 262,196 C280,176 278,150 262,146Z" fill="#d7262e"/><path d="M252,148 l10,-6 l10,6 l-4,4 l-6,-3 l-6,3Z" fill="#4c8b39"/>`;
      [[256, 160], [266, 158], [260, 170], [270, 172], [254, 178], [264, 184]].forEach(([x, y]) => s += `<circle cx="${x}" cy="${y}" r="1.6" fill="#f6dc6a"/>`);
      s += flower(225, 186, 5, 12, 10, '#ffffff', '#f2c21a', 6, 0) + flower(250, 118, 5, 10, 8, '#ffffff', '#f2c21a', 5, 20);
      return s;
    },
  },
  {
    id: 'fireweed',
    latin: 'Chamaenerion angustifolium',
    kind: 'flower',
    name: { fi: 'Maitohorsma', sv: 'Mjölkört', en: 'Fireweed' },
    fact: {
      fi: 'Korkea, purppuranpunainen tähkä. Valtaa nopeasti hakkuuaukeat.',
      sv: 'Ett högt purpurrosa ax. Tar snabbt över hyggen.',
      en: 'A tall purple-pink spike. Quickly takes over clearings.',
    },
    photo: {
      file: 'images/fireweed.webp',
      credit: 'Marius Vassnes, CC BY-SA 4.0',
      source: 'File:C⁠hamaenerion angustifolium.jpg',
    },
    draw: function fireweed() {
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
    },
  },
  {
    id: 'silver-birch',
    latin: 'Betula pendula',
    kind: 'tree',
    name: { fi: 'Rauduskoivu', sv: 'Vårtbjörk', en: 'Silver birch' },
    fact: {
      fi: 'Valkoinen tuohi ja mustat kuviot. Tyvellä on tumma ja rosoinen kaarna.',
      sv: 'Vit näver med svarta mönster. Vid stammens bas är barken mörk och skrovlig.',
      en: 'White bark with black markings. The base of the trunk has dark, rough bark.',
    },
    photo: {
      file: 'images/silver-birch.webp',
      credit: 'Percita (Flickr), CC BY-SA 2.0',
      source: 'File:Betula pendula Finland.jpg',
    },
    draw: function silverBirch() {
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
    },
  },
  {
    id: 'norway-spruce',
    latin: 'Picea abies',
    kind: 'tree',
    name: { fi: 'Kuusi', sv: 'Gran', en: 'Norway spruce' },
    fact: {
      fi: 'Kartiomainen havupuu. Pitkät kävyt riippuvat alaspäin.',
      sv: 'Ett kägelformat barrträd. Långa kottar hänger nedåt.',
      en: 'A cone-shaped conifer. Long cones hang downwards.',
    },
    photo: {
      file: 'images/norway-spruce.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0 ee',
      source: 'File:Kuusk Keila-Paldiski rdt ääres.jpg',
    },
    draw: function spruceTree() {
      let s = bg('forest');
      s += `<rect x="192" y="240" width="16" height="50" fill="#5b4030"/>`;
      for (let i = 0; i < 7; i++) {
        const y = 40 + i * 30, w = 26 + i * 20;
        s += `<path d="M200,${y - 10} L${200 - w},${y + 38} Q200,${y + 28} ${200 + w},${y + 38}Z" fill="${i % 2 ? '#24563a' : '#2d6444'}"/>`;
      }
      [[150, 170], [250, 200], [230, 120]].forEach(([x, y]) => s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="20" fill="#8a5a36"/><path d="M${x - 6},${y - 10} h12 M${x - 7},${y} h14 M${x - 6},${y + 10} h12" stroke="#5e3c22" stroke-width="2"/>`);
      return s;
    },
  },
  {
    id: 'scots-pine',
    latin: 'Pinus sylvestris',
    kind: 'tree',
    name: { fi: 'Mänty', sv: 'Tall', en: 'Scots pine' },
    fact: {
      fi: 'Rungon yläosa on oranssinpunainen ja latvus usein laakea.',
      sv: 'Stammens övre del är orangeröd och kronan ofta flat.',
      en: 'The upper trunk is orange-red and the crown is often flat.',
    },
    photo: {
      file: 'images/scots-pine.webp',
      credit: 'Bruce (Flickr), CC BY-SA 2.0',
      source: 'File:Pinus sylvestris Glenmuick.jpg',
    },
    draw: function scotsPine() {
      let s = bg('forest');
      s += `<path d="M190,300 L194,70 L208,70 L214,300Z" fill="#d17a3e"/><path d="M188,300 L190,210 L214,210 L216,300Z" fill="#6e5546"/><path d="M194,226 l4,16 M206,220 l-2,30 M196,262 l14,6" stroke="#4a3a30" stroke-width="3"/>`;
      s += stem('M200,90 Q150,80 110,60', '#9a5a30', 6) + stem('M202,80 Q260,70 300,48', '#9a5a30', 6) + stem('M200,110 Q240,110 280,100', '#9a5a30', 5);
      [[110, 56, 50], [180, 40, 46], [250, 36, 52], [300, 50, 40], [280, 96, 40], [140, 80, 36]].forEach(([x, y, w]) => s += `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * .42}" fill="#3c6a3a"/><ellipse cx="${x - 6}" cy="${y - 4}" rx="${w * .7}" ry="${w * .25}" fill="#4f8048"/>`);
      return s;
    },
  },
  {
    id: 'fly-agaric',
    latin: 'Amanita muscaria',
    kind: 'fungus',
    name: { fi: 'Punakärpässieni', sv: 'Röd flugsvamp', en: 'Fly agaric' },
    fact: {
      fi: 'Punainen lakki ja valkoiset täplät. Myrkyllinen!',
      sv: 'Röd hatt med vita prickar. Giftig!',
      en: 'Red cap with white spots. Poisonous!',
    },
    photo: {
      file: 'images/fly-agaric.webp',
      credit: 'Onderwijsgek, CC BY-SA 3.0 nl',
      source: 'File:Amanita muscaria 3 vliegenzwammen op rij.jpg',
    },
    draw: function flyAgaric() {
      let s = bg('moss');
      const m = (x, y, k) => {
        let r = `<path d="M${x - 14 * k},${y} C${x - 16 * k},${y + 60 * k} ${x - 22 * k},${y + 90 * k} ${x - 30 * k},${y + 100 * k} Q${x},${y + 110 * k} ${x + 30 * k},${y + 100 * k} C${x + 22 * k},${y + 90 * k} ${x + 16 * k},${y + 60 * k} ${x + 14 * k},${y}Z" fill="#f4f1e8"/><path d="M${x - 18 * k},${y + 26 * k} Q${x},${y + 40 * k} ${x + 18 * k},${y + 26 * k} L${x + 16 * k},${y + 20 * k} Q${x},${y + 30 * k} ${x - 16 * k},${y + 20 * k}Z" fill="#e2ddcf"/>`;
        r += `<path d="M${x - 70 * k},${y + 4 * k} C${x - 66 * k},${y - 60 * k} ${x + 66 * k},${y - 60 * k} ${x + 70 * k},${y + 4 * k} Q${x},${y + 14 * k} ${x - 70 * k},${y + 4 * k}Z" fill="#d42a1e"/><path d="M${x - 60 * k},${y - 20 * k} C${x - 40 * k},${y - 44 * k} ${x - 10 * k},${y - 48 * k} ${x + 10 * k},${y - 46 * k}" stroke="#ef5a3a" stroke-width="${6 * k}" fill="none" stroke-linecap="round"/>`;
        [[-40, -14], [-14, -32], [16, -30], [42, -12], [-24, -4], [6, -12], [30, 0], [-50, 0], [54, 2]].forEach(([dx, dy]) => r += `<ellipse cx="${x + dx * k}" cy="${y + dy * k}" rx="${5 * k}" ry="${4 * k}" fill="#fbf7ec"/>`);
        return r;
      };
      s += m(270, 170, .75) + m(160, 140, 1.05);
      return s;
    },
  },
  {
    id: 'chanterelle',
    latin: 'Cantharellus cibarius',
    kind: 'fungus',
    name: { fi: 'Kantarelli', sv: 'Kantarell', en: 'Chanterelle' },
    fact: {
      fi: 'Munankeltainen suppilomainen sieni, jonka alapinnalla on matalat harjut. Arvostettu ruokasieni.',
      sv: 'En äggul, trattformad svamp med låga åsar på undersidan. En uppskattad matsvamp.',
      en: 'An egg-yellow, funnel-shaped mushroom with shallow ridges underneath. A prized edible mushroom.',
    },
    photo: {
      file: 'images/chanterelle.webp',
      credit: 'Strobilomyces (Wikimedia Commons), CC BY-SA 3.0',
      source: 'File:Chanterelle Cantharellus cibarius.jpg',
    },
    draw: function chanterelle() {
      let s = bg('moss');
      const c = (x, y, k) => `<path d="M${x - 10 * k},${y + 70 * k} C${x - 12 * k},${y + 40 * k} ${x - 50 * k},${y + 16 * k} ${x - 52 * k},${y} q12,-10 26,-4 q14,-10 26,-2 q14,-8 26,0 q14,-6 26,4 C${x + 50 * k},${y + 16 * k} ${x + 12 * k},${y + 40 * k} ${x + 10 * k},${y + 70 * k}Z" fill="#f2a71e"/>${[-30, -15, 0, 15, 30].map(d => `<path d="M${x + d * k * .3},${y + 60 * k} Q${x + d * k * .8},${y + 30 * k} ${x + d * k * 1.4},${y + 8 * k}" stroke="#d98a0c" stroke-width="${2 * k}" fill="none"/>`).join('')}<ellipse cx="${x}" cy="${y}" rx="${48 * k}" ry="${8 * k}" fill="#f7bc3a"/>`;
      s += c(140, 170, 1) + c(250, 150, 1.2) + c(320, 200, .7);
      return s;
    },
  },
  {
    id: 'marsh-marigold',
    latin: 'Caltha palustris',
    kind: 'flower',
    name: { fi: 'Rentukka', sv: 'Kabbleka', en: 'Marsh marigold' },
    fact: {
      fi: 'Kostean paikan kevätkukka, jolla on kiiltävät keltaiset kukat ja pyöreät, kiiltävät lehdet.',
      sv: 'En vårblomma på fuktiga platser, med blanka gula blommor och runda, glänsande blad.',
      en: 'A spring flower of wet places, with glossy yellow flowers and round, shiny leaves.',
    },
    photo: {
      file: 'images/marsh-marigold.webp',
      credit: 'Jasper33, public domain',
      source: 'File:Caltha palustris plant.JPG',
    },
  },
  {
    id: 'cloudberry',
    latin: 'Rubus chamaemorus',
    kind: 'berry',
    name: { fi: 'Hilla', sv: 'Hjortron', en: 'Cloudberry' },
    fact: {
      fi: 'Suon marja. Valkoinen kukka, ja marja on kypsänä oranssi ja pehmeä. Tunnetaan myös nimellä lakka.',
      sv: 'Ett bär som växer på myren. Vit blomma, och bäret är orange och mjukt när det är moget.',
      en: 'A bog berry. It has a white flower, and the berry turns orange and soft when ripe.',
    },
    photo: {
      file: 'images/cloudberry.webp',
      credit: 'Moravice, CC BY-SA 4.0',
      source: 'File:Rubus chamaemorus, from Tromsø, August 2020.jpeg',
    },
  },
  {
    id: 'rowan',
    latin: 'Sorbus aucuparia',
    kind: 'tree',
    name: { fi: 'Pihlaja', sv: 'Rönn', en: 'Rowan' },
    fact: {
      fi: 'Puu, jolla on parilehdykkäiset lehdet ja syksyllä kirkkaanpunaiset marjatertut. Marjat ovat lintujen talviruokaa.',
      sv: 'Ett träd med parbladiga, fjäderlika blad och klarröda bärklasar på hösten. Bären är vinterföda för fåglar.',
      en: 'A tree with feathery, divided leaves and bright red clusters of berries in autumn. The berries feed birds in winter.',
    },
    photo: {
      file: 'images/rowan.webp',
      credit: 'Eeno11, CC BY-SA 3.0',
      source: 'File:Rowan tree 20081002b.jpg',
    },
  },
  {
    id: 'common-juniper',
    latin: 'Juniperus communis',
    kind: 'tree',
    name: { fi: 'Kataja', sv: 'En', en: 'Common juniper' },
    fact: {
      fi: 'Pistävä havupensas, jonka marjat ovat ensin vihreitä ja kypsyvät sinimustiksi kahdessa vuodessa.',
      sv: 'En stickig barrbuske vars bär först är gröna och mognar till blåsvarta på två år.',
      en: 'A prickly evergreen shrub whose berries start green and ripen to blue-black over two years.',
    },
    photo: {
      file: 'images/common-juniper.webp',
      credit: 'Rasbak at Dutch Wikipedia, CC BY-SA 3.0',
      source: 'File:Jeneverbes.jpg',
    },
  },
  {
    id: 'bird-cherry',
    latin: 'Prunus padus',
    kind: 'tree',
    name: { fi: 'Tuomi', sv: 'Hägg', en: 'Bird cherry' },
    fact: {
      fi: 'Puu, joka kukkii alkukesällä valkoisin, voimakkaasti tuoksuvin kukkaterttuin. Marjat ovat mustia.',
      sv: 'Ett träd som blommar i försommaren med vita, starkt doftande blomklasar. Bären är svarta.',
      en: 'A tree that blooms in early summer with white, strongly scented flower clusters. Its berries are black.',
    },
    photo: {
      file: 'images/bird-cherry.webp',
      credit: 'Rasbak, CC BY-SA 3.0',
      source: 'File:Vogelkers bloesem.jpg',
    },
  },
  {
    id: 'red-clover',
    latin: 'Trifolium pratense',
    kind: 'flower',
    name: { fi: 'Puna-apila', sv: 'Rödklöver', en: 'Red clover' },
    fact: {
      fi: 'Niittykasvi, jolla on pallomainen punavioletti kukinto ja kolmisormiset lehdet. Kimalaisten suosikki.',
      sv: 'En ängsväxt med klotformig rödviolett blomställning och tredelade blad. Humlornas favorit.',
      en: 'A meadow plant with a round, reddish-purple flower head and three-part leaves. A favourite of bumblebees.',
    },
    photo: {
      file: 'images/red-clover.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Trifolium pratense - Keila2.jpg',
    },
  },
  {
    id: 'hares-tail-cottongrass',
    latin: 'Eriophorum vaginatum',
    kind: 'flower',
    name: { fi: 'Tupasvilla', sv: 'Tuvull', en: 'Hare\'s-tail cottongrass' },
    fact: {
      fi: 'Suon tupaskasvi. Keväällä sen varren päässä on yksi valkoinen, pumpulimainen villatupsu.',
      sv: 'En tuvbildande myrväxt. På våren har stjälken en enda vit, bomullslik tofs i toppen.',
      en: 'A tussock plant of bogs. In spring each stem carries a single white, cotton-like tuft.',
    },
    photo: {
      file: 'images/hares-tail-cottongrass.webp',
      credit: 'Elke Freese, CC BY-SA 3.0',
      source: 'File:Wollgras Eriophorum vaginatum.jpg',
    },
  },
  {
    id: 'wood-cranesbill',
    latin: 'Geranium sylvaticum',
    kind: 'flower',
    name: { fi: 'Metsäkurjenpolvi', sv: 'Midsommarblomster', en: 'Wood cranesbill' },
    fact: {
      fi: 'Alkukesän sinivioletti kukka metsissä ja tienvarsilla. Lehdet ovat syvään liuskoittuneet.',
      sv: 'En blåviolett försommarblomma i skogar och vid vägkanter. Bladen är djupt flikiga.',
      en: 'A blue-violet early summer flower of woods and roadsides. The leaves are deeply lobed.',
    },
    photo: {
      file: 'images/wood-cranesbill.webp',
      credit: 'Philipp Weigell, CC BY 3.0',
      source: 'File:Geranium sylvaticum (1).JPG',
    },
  },
  {
    id: 'twinflower',
    latin: 'Linnaea borealis',
    kind: 'flower',
    name: { fi: 'Vanamo', sv: 'Linnea', en: 'Twinflower' },
    fact: {
      fi: 'Pieni varpu, jonka varressa riippuu kaksi vaaleanpunaista, tuoksuvaa kelloa. Kasvaa sammalikossa.',
      sv: 'En liten ört där två ljusrosa, doftande klockor hänger från stjälken. Växer i mossan.',
      en: 'A small creeping plant with two pale pink, scented bells hanging from each stem. It grows in moss.',
    },
    photo: {
      file: 'images/twinflower.webp',
      credit: 'Statskog SF, CC BY-SA 2.0',
      source: 'File:Linnaea borealis, Altevatn, Bardu, Troms, Norway 1.jpg',
    },
  },
  {
    id: 'porcini',
    latin: 'Boletus edulis',
    kind: 'fungus',
    name: { fi: 'Herkkutatti', sv: 'Karljohanssvamp', en: 'Porcini' },
    fact: {
      fi: 'Arvostettu ruokasieni. Ruskea lakki, paksu vaalea jalka ja lakin alla pillit, ei heltoja.',
      sv: 'En uppskattad matsvamp. Brun hatt, tjock ljus fot och rör under hatten, inte skivor.',
      en: 'A prized edible mushroom. A brown cap, a thick pale stem and tubes, not gills, under the cap.',
    },
    photo: {
      file: 'images/porcini.webp',
      credit: 'ReddishClover, CC BY-SA 4.0',
      source: 'File:Boletus edulis IT.jpg',
    },
  },
  {
    id: 'funnel-chanterelle',
    latin: 'Craterellus tubaeformis',
    kind: 'fungus',
    name: { fi: 'Suppilovahvero', sv: 'Trattkantarell', en: 'Funnel chanterelle' },
    fact: {
      fi: 'Syksyn ruokasieni. Lakki on ruskea ja suppilomainen, jalka keltainen ja ontto.',
      sv: 'En matsvamp på hösten. Hatten är brun och trattformad, foten gul och ihålig.',
      en: 'An autumn edible mushroom. The cap is brown and funnel-shaped, and the stem is yellow and hollow.',
    },
    photo: {
      file: 'images/funnel-chanterelle.webp',
      credit: 'Miika Silfverberg from Vantaa, Finland, CC BY-SA 2.0',
      source: 'File:Craterellus tubaeformis 1345904803 69350246bb o.jpg',
    },
  },
  {
    id: 'false-morel',
    latin: 'Gyromitra esculenta',
    kind: 'fungus',
    name: { fi: 'Korvasieni', sv: 'Stenmurkla', en: 'False morel' },
    fact: {
      fi: 'Kevään sieni, jonka ruskea lakki on aivomaisen poimuinen. Raakana erittäin myrkyllinen.',
      sv: 'En vårsvamp med brun, hjärnliknande veckad hatt. Mycket giftig i rått tillstånd.',
      en: 'A spring mushroom with a brown, brain-like wrinkled cap. Highly poisonous when raw.',
    },
    photo: {
      file: 'images/false-morel.webp',
      credit: 'Toffel (uploader), CC BY-SA 3.0',
      source: 'File:Frühjahrslorchel.JPG',
    },
  },
  {
    id: 'orange-birch-bolete',
    latin: 'Leccinum versipelle',
    kind: 'fungus',
    name: { fi: 'Koivunpunikkitatti', sv: 'Tegelsopp', en: 'Orange birch bolete' },
    fact: {
      fi: 'Kasvaa koivujen alla. Lakki on oranssi, ja vaalealla jalalla on mustia suomuja.',
      sv: 'Växer under björkar. Hatten är orange, och den ljusa foten har svarta fjäll.',
      en: 'It grows under birches. The cap is orange, and the pale stem is covered in black scales.',
    },
    photo: {
      file: 'images/orange-birch-bolete.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Leccinum versipelle LC0366.jpg',
    },
  },
  {
    id: 'tinder-fungus',
    latin: 'Fomes fomentarius',
    kind: 'fungus',
    name: { fi: 'Taulakääpä', sv: 'Fnöskticka', en: 'Tinder fungus' },
    fact: {
      fi: 'Kavionmuotoinen, harmaa kääpä koivun rungolla. Sitä käytettiin ennen tulentekoon.',
      sv: 'En hovformad, grå ticka på björkstammar. Den användes förr för att göra upp eld.',
      en: 'A grey, hoof-shaped bracket fungus on birch trunks. It was once used to start fires.',
    },
    photo: {
      file: 'images/tinder-fungus.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Fomes fomentarius 2010 G2.jpg',
    },
  },
  {
    id: 'destroying-angel',
    latin: 'Amanita virosa',
    kind: 'fungus',
    name: { fi: 'Valkokärpässieni', sv: 'Vit flugsvamp', en: 'Destroying angel' },
    fact: {
      fi: 'Kokonaan valkoinen sieni, jonka jalassa on rengas ja tyvessä tuppi. Tappavan myrkyllinen.',
      sv: 'En helt vit svamp med ring på foten och strumpa vid basen. Dödligt giftig.',
      en: 'An all-white mushroom with a ring on the stem and a sac at the base. Deadly poisonous.',
    },
    photo: {
      file: 'images/destroying-angel.webp',
      credit: 'Ben DeRoy, public domain',
      source: 'File:Destroying Angel 02.jpg',
    },
  },
  {
    id: 'white-water-lily',
    latin: 'Nymphaea alba',
    kind: 'flower',
    name: { fi: 'Valkolumme', sv: 'Vit näckros', en: 'European white water lily' },
    fact: {
      fi: 'Vesikasvi, jonka isot, pyöreät lehdet kelluvat veden pinnalla. Kukat ovat valkoiset ja keskellä keltaiset.',
      sv: 'En vattenväxt med stora, runda flytblad. Blommorna är vita med gul mitt.',
      en: 'A water plant with large, round leaves floating on the surface. The flowers are white with a yellow centre.',
    },
    photo: {
      file: 'images/white-water-lily.webp',
      credit: 'Jacek Halicki, CC BY-SA 4.0',
      source: 'File:2016 Kwiat grzybieni białych 2.jpg',
    },
  },
  {
    id: 'marsh-labrador-tea',
    latin: 'Rhododendron tomentosum',
    kind: 'flower',
    name: { fi: 'Suopursu', sv: 'Skvattram', en: 'Marsh Labrador tea' },
    fact: {
      fi: 'Suon varpu, jolla on valkoiset kukkasarjat ja kapeat, alta ruskeakarvaiset lehdet. Tuoksuu voimakkaasti ja on myrkyllinen.',
      sv: 'En ris på myrar med vita blomklasar och smala blad som är rostfärgat håriga undertill. Doftar starkt och är giftig.',
      en: 'A bog shrub with white flower clusters and narrow leaves that are rusty-haired underneath. It smells strong and is poisonous.',
    },
    photo: {
      file: 'images/marsh-labrador-tea.webp',
      credit: 'Dcoetzee (uploader), CC BY-SA 3.0',
      source: 'File:Rhododendron-palustre.JPG',
    },
  },
  {
    id: 'cranberry',
    latin: 'Vaccinium oxycoccos',
    kind: 'berry',
    name: { fi: 'Karpalo', sv: 'Tranbär', en: 'Cranberry' },
    fact: {
      fi: 'Suon rahkasammaleella rönsyilevä varpu. Isot punaiset marjat ovat happamia ja kypsyvät syksyllä.',
      sv: 'Ett ris som kryper över vitmossan på myrar. De stora röda bären är sura och mognar på hösten.',
      en: 'A shrub that creeps over the moss of bogs. Its large red berries are sour and ripen in autumn.',
    },
    photo: {
      file: 'images/cranberry.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:VacciniumOxycoccos.jpg',
    },
  },
  {
    id: 'chickweed-wintergreen',
    latin: 'Lysimachia europaea',
    kind: 'flower',
    name: { fi: 'Metsätähti', sv: 'Skogsstjärna', en: 'Chickweed-wintergreen' },
    fact: {
      fi: 'Pieni metsäkasvi, jonka valkoisessa, tähtimäisessä kukassa on yleensä seitsemän terälehteä. Lehdet ovat kiehkurana.',
      sv: 'En liten skogsväxt med en vit, stjärnformad blomma som oftast har sju kronblad. Bladen sitter i krans.',
      en: 'A small woodland plant with a white, star-shaped flower that usually has seven petals. Its leaves grow in a whorl.',
    },
    photo: {
      file: 'images/chickweed-wintergreen.webp',
      credit: 'Jörg Hempel, CC BY-SA 2.0 de',
      source: 'File:Trientalis europaea LC0160.jpg',
    },
  },
  {
    id: 'coltsfoot',
    latin: 'Tussilago farfara',
    kind: 'flower',
    name: { fi: 'Leskenlehti', sv: 'Hästhov', en: 'Coltsfoot' },
    fact: {
      fi: 'Yksi kevään ensimmäisistä kukista. Keltaiset kukat nousevat suomuisilla varsilla ennen kuin isot lehdet kasvavat.',
      sv: 'En av vårens första blommor. De gula blommorna kommer på fjälliga stjälkar innan de stora bladen växer fram.',
      en: 'One of the first flowers of spring. The yellow flowers rise on scaly stems before the big leaves appear.',
    },
    photo: {
      file: 'images/coltsfoot.webp',
      credit: 'Andreas Trepte, CC BY-SA 2.5',
      source: 'File:Coltsfoot.jpg',
    },
  },
  {
    id: 'crowberry',
    latin: 'Empetrum nigrum',
    kind: 'berry',
    name: { fi: 'Variksenmarja', sv: 'Kråkbär', en: 'Crowberry' },
    fact: {
      fi: 'Matala, havumainen varpu kankailla, soilla ja tuntureilla. Marjat ovat kiiltävän mustia.',
      sv: 'Ett lågt ris med barrliknande blad på hedar, myrar och fjäll. Bären är blanksvarta.',
      en: 'A low shrub with needle-like leaves on heaths, bogs and fells. The berries are shiny black.',
    },
    photo: {
      file: 'images/crowberry.webp',
      credit: 'Maseltov, CC BY-SA 3.0 de',
      source: 'File:Empetrum nigrum by Maseltov 2.jpg',
    },
  },
  {
    id: 'ostrich-fern',
    latin: 'Matteuccia struthiopteris',
    name: { fi: 'Kotkansiipi', sv: 'Strutbräken', en: 'Ostrich fern' },
    fact: {
      fi: 'Iso saniainen, jonka lehdet kasvavat suppilon muotoon kuin sulkaviuhka. Viihtyy kosteissa lehdoissa.',
      sv: 'En stor ormbunke vars blad växer i en tratt som en fjäderkvast. Trivs i fuktiga lundar.',
      en: 'A large fern whose fronds grow in a funnel like a feather duster. It likes moist woodland.',
    },
    photo: {
      file: 'images/ostrich-fern.webp',
      credit: 'The Cosmonaut, CC BY-SA 2.5 ca',
      source: 'File:Matteuccia struthiopteris fiddleheads.jpg',
    },
  },
  {
    id: 'reindeer-lichen',
    latin: 'Cladonia rangiferina',
    name: { fi: 'Harmaaporonjäkälä', sv: 'Grå renlav', en: 'Reindeer lichen' },
    fact: {
      fi: 'Harmaa, pensasmainen jäkälä kuivilla kankailla. Porojen tärkeää talviravintoa. Jäkälä on sienen ja levän yhteiselämää.',
      sv: 'En grå, buskig lav på torra hedar. Viktig vinterföda för renar. En lav är ett samliv mellan en svamp och en alg.',
      en: 'A grey, bushy lichen of dry heaths. Important winter food for reindeer. A lichen is a partnership of a fungus and an alga.',
    },
    photo: {
      file: 'images/reindeer-lichen.webp',
      credit: 'Jason Hollinger, CC BY-SA 3.0',
      source: 'File:Cladonia rangiferina 205412.jpg',
    },
  },
  {
    id: 'norway-maple',
    latin: 'Acer platanoides',
    kind: 'tree',
    name: { fi: 'Vaahtera', sv: 'Skogslönn', en: 'Norway maple' },
    fact: {
      fi: 'Lehtipuu, jonka lehdet ovat isot ja kärkiliuskaiset. Siemenet ovat siivellisiä ja pyörivät pudotessaan. Syksyllä lehdet hehkuvat keltaisina ja punaisina.',
      sv: 'Ett lövträd med stora, spetsflikiga blad. Fröna har vingar och snurrar när de faller. På hösten lyser bladen gula och röda.',
      en: 'A broadleaf tree with large leaves with pointed lobes. The winged seeds spin as they fall. In autumn the leaves glow yellow and red.',
    },
    photo: {
      file: 'images/norway-maple.webp',
      credit: 'Martin Bobka, CC BY-SA 2.5',
      source: 'File:Spitz-Ahorn(mbo).jpg',
    },
  },
  {
    id: 'sheep-polypore',
    latin: 'Albatrellus ovinus',
    kind: 'fungus',
    name: { fi: 'Lampaankääpä', sv: 'Fårticka', en: 'Sheep polypore' },
    fact: {
      fi: 'Vaalea maassa kasvava kääpä kuusikoissa. Lakin alla on pieniä huokosia. Ruokasieni.',
      sv: 'En ljus markticka i granskog. Under hatten finns små porer. En matsvamp.',
      en: 'A pale polypore that grows on the ground in spruce forests. It has small pores under the cap. Edible.',
    },
    photo: {
      file: 'images/sheep-polypore.webp',
      credit: 'Bernypisa, CC BY-SA 3.0',
      source: 'File:Albatrellus-ovinus.jpg',
    },
  },
  {
    id: 'black-trumpet',
    latin: 'Craterellus cornucopioides',
    kind: 'fungus',
    name: { fi: 'Mustatorvisieni', sv: 'Svart trumpetsvamp', en: 'Black trumpet' },
    fact: {
      fi: 'Musta tai tummanharmaa, torvimainen ja ontto sieni lehtimetsissä. Hyvä ruokasieni, mutta vaikea huomata.',
      sv: 'En svart eller mörkgrå, trumpetformad och ihålig svamp i lövskog. En god matsvamp men svår att upptäcka.',
      en: 'A black or dark grey, trumpet-shaped, hollow mushroom of broadleaf woods. A good edible, but hard to spot.',
    },
    photo: {
      file: 'images/black-trumpet.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:Craterellus cornucopioides JPG1.jpg',
    },
  },
  {
    id: 'rufous-milkcap',
    latin: 'Lactarius rufus',
    kind: 'fungus',
    name: { fi: 'Kangasrousku', sv: 'Pepparriska', en: 'Rufous milkcap' },
    fact: {
      fi: 'Punaruskea rousku kangasmetsissä. Rikottuna siitä tihkuu valkoista maitiaisnestettä. Raakana polttavan kitkerä.',
      sv: 'En rödbrun riska i tallskog. Den avger vit mjölksaft när den bryts. Brännande skarp i rått tillstånd.',
      en: 'A reddish-brown milkcap of pine heaths. It oozes white milk when broken. Burning hot when raw.',
    },
    photo: {
      file: 'images/rufous-milkcap.webp',
      credit: 'Zonda Grattus (Luridiformis), CC BY 3.0',
      source: 'File:Lact.ruf.jpg',
    },
  },
  {
    id: 'hedgehog-mushroom',
    latin: 'Hydnum repandum',
    kind: 'fungus',
    name: { fi: 'Vaaleaorakas', sv: 'Blek taggsvamp', en: 'Hedgehog mushroom' },
    fact: {
      fi: 'Vaalean oranssi ruokasieni, jonka lakin alla on heltojen sijaan pieniä piikkejä.',
      sv: 'En ljust orange matsvamp som har små taggar i stället för skivor under hatten.',
      en: 'A pale orange edible mushroom with small spines instead of gills under the cap.',
    },
    photo: {
      file: 'images/hedgehog-mushroom.webp',
      credit: 'D J Kelly, public domain',
      source: 'File:Hedgehog fungi2.jpg',
    },
  },
  {
    id: 'downy-birch',
    latin: 'Betula pubescens',
    kind: 'tree',
    name: { fi: 'Hieskoivu', sv: 'Glasbjörk', en: 'Downy birch' },
    fact: {
      fi: 'Rauduskoivun näköinen, mutta oksat eivät riipu, ja nuoret versot ovat nukkaisia. Viihtyy kosteilla mailla ja soilla.',
      sv: 'Liknar vårtbjörken, men grenarna hänger inte, och unga skott är luddiga. Trivs på fuktig mark och myrar.',
      en: 'Looks like the silver birch, but its branches do not droop and young shoots are downy. It likes damp ground and bogs.',
    },
    photo: {
      file: 'images/downy-birch.webp',
      credit: 'Willow, CC BY 2.5',
      source: 'File:Betula pubescens - Burgwald 002.jpg',
    },
  },
  {
    id: 'dwarf-birch',
    latin: 'Betula nana',
    kind: 'tree',
    name: { fi: 'Vaivaiskoivu', sv: 'Dvärgbjörk', en: 'Dwarf birch' },
    fact: {
      fi: 'Matala, pensasmainen koivu soilla ja tuntureilla. Lehdet ovat pienet, pyöreät ja nyhälaitaiset. Ruskaaikaan punainen.',
      sv: 'En låg, buskformig björk på myrar och fjäll. Bladen är små, runda och naggade. Röd under höstfärgerna.',
      en: 'A low, shrubby birch of bogs and fells. Its leaves are small, round and scalloped. It turns red in autumn.',
    },
    photo: {
      file: 'images/dwarf-birch.webp',
      credit: 'Jojoo64, CC BY-SA 4.0',
      source: 'File:Abisko nationalpark Betula nana 1.jpg',
    },
  },
  {
    id: 'grey-alder',
    latin: 'Alnus incana',
    kind: 'tree',
    name: { fi: 'Harmaaleppä', sv: 'Gråal', en: 'Grey alder' },
    fact: {
      fi: 'Yleinen lehtipuu, jolla on sileä harmaa runko ja suippokärkiset lehdet. Pienet kävyt jäävät talveksi oksille.',
      sv: 'Ett vanligt lövträd med slät grå stam och spetsiga blad. De små kottarna sitter kvar på grenarna över vintern.',
      en: 'A common broadleaf tree with a smooth grey trunk and pointed leaves. Small cones stay on the branches over winter.',
    },
    photo: {
      file: 'images/grey-alder.webp',
      credit: 'Quadell, CC BY-SA 3.0',
      source: 'File:Alnus incana rugosa leaves.jpg',
    },
  },
  {
    id: 'black-alder',
    latin: 'Alnus glutinosa',
    kind: 'tree',
    name: { fi: 'Tervaleppä', sv: 'Klibbal', en: 'Black alder' },
    fact: {
      fi: 'Rantojen leppä, jonka runko on tumma ja rosoinen. Lehtien kärki on pyöreä tai lovinen, ja nuoret lehdet ovat tahmeita.',
      sv: 'En al vid stränder med mörk, skrovlig stam. Bladens spets är rund eller urnupen, och unga blad är klibbiga.',
      en: 'An alder of shores with a dark, rough trunk. The leaf tips are round or notched, and young leaves are sticky.',
    },
    photo: {
      file: 'images/black-alder.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20120904Alnus glutinosa01.jpg',
    },
  },
  {
    id: 'aspen',
    latin: 'Populus tremula',
    kind: 'tree',
    name: { fi: 'Haapa', sv: 'Asp', en: 'Eurasian aspen' },
    fact: {
      fi: 'Lehtipuu, jonka pyöreät lehdet värisevät pienessäkin tuulessa. Runko on nuorena vihertävän harmaa. Ruskaaikaan punainen tai keltainen.',
      sv: 'Ett lövträd vars runda blad darrar i minsta vind. Stammen är grönaktigt grå när trädet är ungt. Röd eller gul på hösten.',
      en: 'A broadleaf tree whose round leaves tremble in the slightest breeze. Young trunks are greenish grey. Red or yellow in autumn.',
    },
    photo: {
      file: 'images/aspen.webp',
      credit: 'Šarūnas Šimkus, CC BY-SA 3.0',
      source: 'File:PopulusTremula001.JPG',
    },
  },
  {
    id: 'goat-willow',
    latin: 'Salix caprea',
    kind: 'tree',
    name: { fi: 'Raita', sv: 'Sälg', en: 'Goat willow' },
    fact: {
      fi: 'Paju, joka kukkii keväällä ennen lehtien puhkeamista. Pehmeät "pajunkissat" ovat mehiläisten tärkeää ensiruokaa.',
      sv: 'En vide som blommar på våren innan bladen slår ut. De mjuka "videkissarna" är viktig tidig föda för bin.',
      en: 'A willow that flowers in spring before its leaves open. Its soft catkins are an important early food for bees.',
    },
    photo: {
      file: 'images/goat-willow.webp',
      credit: 'Trougnouf (Benoit Brummer), CC BY 4.0',
      source: 'File:Waterwilg (DSC 2539).jpg',
    },
  },
  {
    id: 'pedunculate-oak',
    latin: 'Quercus robur',
    kind: 'tree',
    name: { fi: 'Tammi', sv: 'Ek', en: 'Pedunculate oak' },
    fact: {
      fi: 'Leveälatvainen jalopuu, jolla on pyöreäliuskaiset lehdet. Hedelmä on terho. Kasvaa luonnonvaraisena lounaisrannikolla.',
      sv: 'Ett ädellövträd med bred krona och rundflikiga blad. Frukten är ett ekollon. Växer vilt i sydvästra Finland.',
      en: 'A broad-crowned broadleaf tree with round-lobed leaves. Its fruit is the acorn. It grows wild on Finland\'s south-west coast.',
    },
    photo: {
      file: 'images/pedunculate-oak.webp',
      credit: 'Emőke Dénes, CC BY-SA 4.0',
      source: 'File:Fagales - Quercus robur - 4.jpg',
    },
  },
  {
    id: 'small-leaved-lime',
    latin: 'Tilia cordata',
    kind: 'tree',
    name: { fi: 'Metsälehmus', sv: 'Skogslind', en: 'Small-leaved lime' },
    fact: {
      fi: 'Jalopuu, jonka lehdet ovat sydämenmuotoiset. Tuoksuvat kukat riippuvat kielimäisen siiven alla.',
      sv: 'Ett ädellövträd med hjärtformade blad. De doftande blommorna hänger under en tunglik vinge.',
      en: 'A broadleaf tree with heart-shaped leaves. Its scented flowers hang beneath a tongue-like wing.',
    },
    photo: {
      file: 'images/small-leaved-lime.webp',
      credit: 'JoJan (uploader), CC BY-SA 3.0',
      source: 'File:Tilia-cordata2.JPG',
    },
  },
  {
    id: 'european-beech',
    latin: 'Fagus sylvatica',
    kind: 'tree',
    name: { fi: 'Pyökki', sv: 'Bok', en: 'European beech' },
    fact: {
      fi: 'Jalopuu, jolla on sileä harmaa runko ja kiiltävät, soikeat lehdet. Muodostaa Etelä-Ruotsissa tummia pyökkimetsiä.',
      sv: 'Ett ädellövträd med slät grå stam och blanka, ovala blad. Bildar mörka bokskogar i södra Sverige.',
      en: 'A broadleaf tree with a smooth grey trunk and glossy oval leaves. It forms dark beech forests in southern Sweden.',
    },
    photo: {
      file: 'images/european-beech.webp',
      credit: 'GooseCanada, CC BY-SA 4.0',
      source: 'File:Fagus-sylvatica-cansiglio-forest-italy.jpg',
    },
  },
  {
    id: 'common-hazel',
    latin: 'Corylus avellana',
    kind: 'tree',
    name: { fi: 'Pähkinäpensas', sv: 'Hassel', en: 'Common hazel' },
    fact: {
      fi: 'Pensas, jonka keltaiset norkot roikkuvat jo varhain keväällä. Syksyllä siinä kasvaa syötäviä pähkinöitä.',
      sv: 'En buske vars gula hängen hänger redan tidigt på våren. På hösten får den ätliga nötter.',
      en: 'A shrub whose yellow catkins hang early in spring. In autumn it bears edible nuts.',
    },
    photo: {
      file: 'images/common-hazel.webp',
      credit: 'Lemmikkipuu (uploader), CC BY-SA 3.0',
      source: 'File:Corylus avellana.jpg',
    },
  },
  {
    id: 'european-ash',
    latin: 'Fraxinus excelsior',
    kind: 'tree',
    name: { fi: 'Saarni', sv: 'Ask', en: 'European ash' },
    fact: {
      fi: 'Jalopuu, jolla on parilehdykkäiset lehdet ja mustat silmut. Siemenet riippuvat tertuissa.',
      sv: 'Ett ädellövträd med parbladiga blad och svarta knoppar. Fröna hänger i klasar.',
      en: 'A broadleaf tree with divided leaves and black buds. Its seeds hang in bunches.',
    },
    photo: {
      file: 'images/european-ash.webp',
      credit: 'MPF, CC BY 2.5',
      source: 'File:Fraxinus excelsior.jpg',
    },
  },
  {
    id: 'wild-garlic',
    latin: 'Allium ursinum',
    kind: 'flower',
    name: { fi: 'Karhunlaukka', sv: 'Ramslök', en: 'Wild garlic' },
    fact: {
      fi: 'Lehtojen kevätkasvi, jolla on leveät lehdet ja valkoiset tähtikukat. Tuoksuu voimakkaasti valkosipulilta.',
      sv: 'En vårväxt i lundar med breda blad och vita stjärnblommor. Doftar starkt av vitlök.',
      en: 'A spring plant of woodland with broad leaves and white star-shaped flowers. It smells strongly of garlic.',
    },
    photo: {
      file: 'images/wild-garlic.webp',
      credit: 'Rodolph, CC BY-SA 3.0',
      source: 'File:Photo of Allium Ursinum, wild garlic, north-west Hampshire, UK, May 2014.jpg',
    },
  },
  {
    id: 'cowslip',
    latin: 'Primula veris',
    kind: 'flower',
    name: { fi: 'Kevätesikko', sv: 'Gullviva', en: 'Cowslip' },
    fact: {
      fi: 'Kevään keltainen kukka, jonka kellomaiset kukat riippuvat nipussa varren päässä.',
      sv: 'En gul vårblomma med klockformade blommor som hänger i en klase i toppen av stjälken.',
      en: 'A yellow spring flower whose bell-shaped flowers hang in a cluster at the top of the stem.',
    },
    photo: {
      file: 'images/cowslip.webp',
      credit: 'Picture taken by BerndH, CC BY-SA 3.0',
      source: 'File:Primula veris 230405.jpg',
    },
  },
  {
    id: 'moss-campion',
    latin: 'Silene acaulis',
    kind: 'flower',
    name: { fi: 'Tunturikohokki', sv: 'Fjällglim', en: 'Moss campion' },
    fact: {
      fi: 'Tunturikasvi, joka kasvaa tiiviinä, sammalmaisena mättäänä. Mätästä peittävät pienet vaaleanpunaiset kukat.',
      sv: 'En fjällväxt som bildar en tät, mossliknande tuva. Tuvan täcks av små rosa blommor.',
      en: 'A mountain plant that grows as a dense, moss-like cushion covered with small pink flowers.',
    },
    photo: {
      file: 'images/moss-campion.webp',
      credit: 'Hermanhi, CC BY-SA 3.0',
      source: 'File:Silene acaulis - Fjellsmelle.jpg',
    },
  },
  {
    id: 'mountain-avens',
    latin: 'Dryas octopetala',
    kind: 'flower',
    name: { fi: 'Lapinvuokko', sv: 'Fjällsippa', en: 'Mountain avens' },
    fact: {
      fi: 'Tunturien valkoinen kukka, jossa on yleensä kahdeksan terälehteä. Lehdet ovat pienet ja nyhälaitaiset, alta valkoiset.',
      sv: 'En vit fjällblomma som oftast har åtta kronblad. Bladen är små och naggade, vita undertill.',
      en: 'A white mountain flower that usually has eight petals. Its leaves are small and scalloped, white underneath.',
    },
    photo: {
      file: 'images/mountain-avens.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Dryas octopetala LC0327.jpg',
    },
  },
  {
    id: 'sugar-maple',
    latin: 'Acer saccharum',
    kind: 'tree',
    name: { fi: 'Sokerivaahtera', sv: 'Sockerlönn', en: 'Sugar maple' },
    fact: {
      fi: 'Vaahtera, jonka lehdet hehkuvat syksyllä oransseina ja punaisina. Mahlasta keitetään vaahterasiirappia.',
      sv: 'En lönn vars blad lyser orange och röda på hösten. Av sav kokas lönnsirap.',
      en: 'A maple whose leaves glow orange and red in autumn. Its sap is boiled into maple syrup.',
    },
    photo: {
      file: 'images/sugar-maple.webp',
      credit: 'Superior National Forest, CC BY 2.0',
      source: 'File:Acer saccharum 1-jgreenlee (5098070608).jpg',
    },
  },
  {
    id: 'coast-redwood',
    latin: 'Sequoia sempervirens',
    kind: 'tree',
    name: { fi: 'Punapuu', sv: 'Amerikansk sekvoja', en: 'Coast redwood' },
    fact: {
      fi: 'Maailman korkein puu, jopa yli 110 metriä. Paksu kuori on punaruskea. Kasvaa Kalifornian sumuisella rannikolla.',
      sv: 'Världens högsta träd, över 110 meter. Den tjocka barken är rödbrun. Växer på Kaliforniens dimmiga kust.',
      en: 'The tallest tree in the world, over 110 metres. Its thick bark is reddish brown. It grows on the foggy California coast.',
    },
    photo: {
      file: 'images/coast-redwood.webp',
      credit: 'Allie_Caulfield, CC BY 2.0',
      source: 'File:Sequoia sempervirens Big Basin Redwoods State Park 4.jpg',
    },
  },
  {
    id: 'quaking-aspen',
    latin: 'Populus tremuloides',
    kind: 'tree',
    name: { fi: 'Amerikanhaapa', sv: 'Amerikansk asp', en: 'Quaking aspen' },
    fact: {
      fi: 'Haapa, jonka valkoinen runko ja värisevät lehdet muistuttavat Suomen haapaa. Syksyllä lehdet ovat kultaiset.',
      sv: 'En asp vars vita stam och darrande löv påminner om den europeiska aspen. På hösten är bladen gyllene.',
      en: 'An aspen whose white trunk and trembling leaves look like the European aspen. Its leaves turn golden in autumn.',
    },
    photo: {
      file: 'images/quaking-aspen.webp',
      credit: 'Famartin, CC BY-SA 3.0',
      source: 'File:2013-10-06 15 04 21 Aspens during autumn along the Changing Canyon Nature Trail in Lamoille Canyon, Nevada.jpg',
    },
  },
  {
    id: 'saguaro',
    latin: 'Carnegiea gigantea',
    name: { fi: 'Jättikaktus', sv: 'Saguarokaktus', en: 'Saguaro' },
    fact: {
      fi: 'Jättimäinen kaktus, jolla on ylöspäin kaartuvat haarat. Kasvaa Sonoran autiomaassa.',
      sv: 'En jättelik kaktus med uppåtböjda armar. Växer i Sonoraöknen.',
      en: 'A giant cactus with upward-curving arms. It grows in the Sonoran Desert.',
    },
    photo: {
      file: 'images/saguaro.webp',
      credit: 'WClarke, CC BY-SA 3.0',
      source: 'File:Carnegiea gigantea in Saguaro National Park near Tucson, Arizona during November (58).jpg',
    },
  },
  {
    id: 'eastern-white-pine',
    latin: 'Pinus strobus',
    kind: 'tree',
    name: { fi: 'Strobusmänty', sv: 'Weymouthtall', en: 'Eastern white pine' },
    fact: {
      fi: 'Mänty, jonka pehmeät neulaset kasvavat viiden kimpuissa. Kävyt ovat pitkät ja kapeat.',
      sv: 'En tall vars mjuka barr sitter fem och fem. Kottarna är långa och smala.',
      en: 'A pine whose soft needles grow in bundles of five. Its cones are long and narrow.',
    },
    photo: {
      file: 'images/eastern-white-pine.webp',
      credit: 'US FWS, public domain',
      source: 'File:Pinus strobus trees.jpg',
    },
  },
  {
    id: 'black-eyed-susan',
    latin: 'Rudbeckia hirta',
    kind: 'flower',
    name: { fi: 'Kesäpäivänhattu', sv: 'Strävrudbeckia', en: 'Black-eyed Susan' },
    fact: {
      fi: 'Kukka, jolla on keltaiset terälehdet ja tummanruskea, kupera keskusta. Kasvaa niityillä.',
      sv: 'En blomma med gula kronblad och en mörkbrun, välvd mitt. Växer på ängar.',
      en: 'A flower with yellow petals and a dark brown, domed centre. It grows in meadows.',
    },
    photo: {
      file: 'images/black-eyed-susan.webp',
      credit: 'Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0',
      source: 'File:Rudbeckia hirta kz03.jpg',
    },
  },
  {
    id: 'california-poppy',
    latin: 'Eschscholzia californica',
    kind: 'flower',
    name: { fi: 'Kaliforniantuliunikko', sv: 'Sömntuta', en: 'California poppy' },
    fact: {
      fi: 'Kirkkaan oranssi unikko, jonka kukat sulkeutuvat illaksi. Kalifornian osavaltion kukka.',
      sv: 'En klart orange vallmo vars blommor sluter sig på kvällen. Kaliforniens delstatsblomma.',
      en: 'A bright orange poppy whose flowers close in the evening. The state flower of California.',
    },
    photo: {
      file: 'images/california-poppy.webp',
      credit: 'Kaldari, CC0',
      source: 'File:Kaldari Eschscholzia californica 01.jpg',
    },
  },
  {
    id: 'purple-coneflower',
    latin: 'Echinacea purpurea',
    kind: 'flower',
    name: { fi: 'Kaunopunahattu', sv: 'Röd solhatt', en: 'Purple coneflower' },
    fact: {
      fi: 'Kukka, jolla on roikkuvat purppuranpunaiset terälehdet ja piikikäs, oranssinruskea keskusta. Perhoset suosivat sitä.',
      sv: 'En blomma med hängande purpurröda kronblad och en taggig, orangebrun mitt. Omtyckt av fjärilar.',
      en: 'A flower with drooping purple petals and a spiky, orange-brown centre. Butterflies love it.',
    },
    photo: {
      file: 'images/purple-coneflower.webp',
      credit: 'Eric Hunt, CC BY-SA 4.0',
      source: 'File:Echinacea purpurea Grandview Prairie.jpg',
    },
  },
  {
    id: 'poison-ivy',
    latin: 'Toxicodendron radicans',
    name: { fi: 'Liaanimyrkkysumakki', sv: 'Klättersumak', en: 'Poison ivy' },
    fact: {
      fi: 'Kasvi, jonka lehti koostuu kolmesta lehdykästä. Kosketus aiheuttaa kutisevan ihottuman: "kolme lehteä, älä koske".',
      sv: 'En växt vars blad består av tre småblad. Beröring ger kliande utslag: "tre blad, rör inte".',
      en: 'A plant whose leaf has three leaflets. Touching it causes an itchy rash: "leaves of three, let it be".',
    },
    photo: {
      file: 'images/poison-ivy.webp',
      credit: 'Famartin, CC BY-SA 4.0',
      source: 'File:2014-10-29 13 43 39 Poison Ivy foliage during autumn leaf coloration in Ewing, New Jersey.JPG',
    },
  },
  {
    id: 'river-red-gum',
    latin: 'Eucalyptus camaldulensis',
    kind: 'tree',
    name: { fi: 'Punaeukalyptus', sv: 'Rödeukalyptus', en: 'River red gum' },
    unverified: ['sv'],
    fact: {
      fi: 'Iso eukalyptus jokien varsilta. Kuori irtoaa laikkuina, ja runko on valkoisen, harmaan ja punertavan kirjava.',
      sv: 'En stor eukalyptus längs floder. Barken lossnar i flagor, och stammen är brokigt vit, grå och rödaktig.',
      en: 'A large eucalyptus of riverbanks. Its bark peels in patches, leaving the trunk mottled white, grey and reddish.',
    },
    photo: {
      file: 'images/river-red-gum.webp',
      credit: 'Margaret Donald, CC BY-SA 2.0',
      source: 'File:Eucalyptus camaldulensis DSC 5750 (29086898504).jpg',
    },
  },
  {
    id: 'waratah',
    latin: 'Telopea speciosissima',
    kind: 'flower',
    name: { fi: 'Varataa', sv: 'Waratah', en: 'Waratah' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Pensas, jolla on suuret, kirkkaanpunaiset pallomaiset kukinnot. Uuden Etelä-Walesin osavaltion kukka.',
      sv: 'En buske med stora, klarröda klotformade blomställningar. Delstatsblomma i New South Wales.',
      en: 'A shrub with large, bright red, rounded flower heads. The floral emblem of New South Wales.',
    },
    photo: {
      file: 'images/waratah.webp',
      credit: 'Casliber, CC BY-SA 3.0',
      source: 'File:Telopea speciosissima Ingar Falls crop.jpg',
    },
  },
  {
    id: 'kangaroo-paw',
    latin: 'Anigozanthos manglesii',
    kind: 'flower',
    name: { fi: 'Kengurunkäpälä', sv: 'Känguruhtass', en: 'Kangaroo paw' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Kasvi, jonka karvaiset kukat ovat vihreät ja punaiset ja muistuttavat kengurun tassua.',
      sv: 'En växt vars håriga blommor är gröna och röda och liknar en kängurus tass.',
      en: 'A plant whose furry flowers are green and red and look like a kangaroo\'s paw.',
    },
    photo: {
      file: 'images/kangaroo-paw.webp',
      credit: 'Gnangarra, CC BY 2.5 au',
      source: 'File:Anigozanthos manglesii gnangarra-1007.jpg',
    },
  },
  {
    id: 'golden-wattle',
    latin: 'Acacia pycnantha',
    kind: 'tree',
    name: { fi: 'Kultaakaasia', sv: 'Guldakacia', en: 'Golden wattle' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Akaasia, jolla on pörröiset, kullankeltaiset kukkapallot. Australian kansalliskukka.',
      sv: 'En akacia med luddiga, guldgula blomkulor. Australiens nationalblomma.',
      en: 'An acacia with fluffy, golden yellow flower balls. Australia\'s national flower.',
    },
    photo: {
      file: 'images/golden-wattle.webp',
      credit: 'Melburnian, CC BY-SA 3.0',
      source: 'File:Acacia pycnantha Golden Wattle.jpg',
    },
  },
  {
    id: 'old-man-banksia',
    latin: 'Banksia serrata',
    kind: 'tree',
    name: { fi: 'Sahabanksia', sv: 'Sågbanksia', en: 'Old man banksia' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Kääkkyräinen puu, jonka kukinnot ovat isoja kermanvärisiä tähkiä. Kuivuneet kävyt jäävät oksille.',
      sv: 'Ett knotigt träd med stora gräddfärgade blomax. De torkade kottarna sitter kvar på grenarna.',
      en: 'A gnarled tree with large cream-coloured flower spikes. The dried cones stay on the branches.',
    },
    photo: {
      file: 'images/old-man-banksia.webp',
      credit: 'Margaret Donald, CC BY-SA 4.0',
      source: 'File:Banksiaserrata26533873268 e8c6348146 o.jpg',
    },
  },
  {
    id: 'grass-tree',
    latin: 'Xanthorrhoea',
    name: { fi: 'Heinäpuu', sv: 'Grästräd', en: 'Grass tree' },
    fact: {
      fi: 'Hitaasti kasvava kasvi, jonka mustan rungon päässä on tupsu ohuita lehtiä ja pitkä, keihäsmäinen kukinto.',
      sv: 'En långsamväxande växt med en tofs av smala blad på en svart stam och en lång, spjutlik blomställning.',
      en: 'A slow-growing plant with a tuft of thin leaves on a black trunk and a long, spear-like flower spike.',
    },
    photo: {
      file: 'images/grass-tree.webp',
      credit: 'Peripitus, CC BY-SA 3.0',
      source: 'File:Xanthorrhoea semiplana - Anstey Hill.JPG',
    },
  },
  {
    id: 'sturts-desert-pea',
    latin: 'Swainsona formosa',
    kind: 'flower',
    name: { fi: 'Aavikkoherne', sv: 'Ökenärt', en: 'Sturt\'s desert pea' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Aavikon kasvi, jonka punaisissa kukissa on kiiltävä musta keskus. Etelä-Australian osavaltion kukka.',
      sv: 'En ökenväxt med röda blommor som har en blank svart mitt. Delstatsblomma i South Australia.',
      en: 'A desert plant with red flowers that have a glossy black centre. The floral emblem of South Australia.',
    },
    photo: {
      file: 'images/sturts-desert-pea.webp',
      credit: 'Paul Balfe, CC BY 2.0',
      source: 'File:Sturt\'s Desert Pea (42637944350).jpg',
    },
  },
  {
    id: 'boab',
    latin: 'Adansonia gregorii',
    kind: 'tree',
    name: { fi: 'Australianapinanleipäpuu', sv: 'Australisk baobab', en: 'Boab' },
    unverified: ['fi'],
    fact: {
      fi: 'Puu, jolla on paksu, pullomainen runko, johon se varastoi vettä. Kasvaa Luoteis-Australiassa.',
      sv: 'Ett träd med tjock, flasklik stam där det lagrar vatten. Växer i nordvästra Australien.',
      en: 'A tree with a thick, bottle-shaped trunk in which it stores water. It grows in northwestern Australia.',
    },
    photo: {
      file: 'images/boab.webp',
      credit: 'Nachoman-au, CC BY-SA 3.0',
      source: 'File:Derby boab, Western Australia.jpg',
    },
  },
  {
    id: 'stinging-nettle',
    latin: 'Urtica dioica',
    kind: 'flower',
    name: { fi: 'Nokkonen', sv: 'Brännässla', en: 'Stinging nettle' },
    fact: {
      fi: 'Sahalaitaiset lehdet ja varret ovat polttavien karvojen peitossa. Nuoret lehdet ovat kypsennettyinä hyvää ruokaa.',
      sv: 'Sågtandade blad och stjälkar täckta av brännhår. De unga bladen är god mat när de kokas.',
      en: 'Its toothed leaves and stems are covered in stinging hairs. The young leaves are good food when cooked.',
    },
    photo: {
      file: 'images/stinging-nettle.webp',
      credit: 'Steffen Bauer, CC BY 4.0',
      source: 'File:Urtica dioica (stinging nettle), stinging nettle clump with toothed leaves in a garden (SaatPilot).jpg',
    },
  },
  {
    id: 'round-leaved-sundew',
    latin: 'Drosera rotundifolia',
    kind: 'flower',
    name: { fi: 'Pyöreälehtikihokki', sv: 'Rundsileshår', en: 'Round-leaved sundew' },
    fact: {
      fi: 'Soiden pieni lihansyöjäkasvi. Pyöreiden lehtien punaisissa karvoissa on tahmeita pisaroita, joihin hyönteiset tarttuvat.',
      sv: 'En liten köttätande växt på myrar. De runda bladens röda hår har klibbiga droppar som insekter fastnar i.',
      en: 'A small carnivorous plant of bogs. The red hairs on its round leaves carry sticky drops that trap insects.',
    },
    photo: {
      file: 'images/round-leaved-sundew.webp',
      credit: 'Alan Rockefeller, CC BY-SA 4.0',
      source: 'File:Drosera rotundifolia Ohio.jpg',
    },
  },
  {
    id: 'bogbean',
    latin: 'Menyanthes trifoliata',
    kind: 'flower',
    name: { fi: 'Raate', sv: 'Vattenklöver', en: 'Bogbean' },
    fact: {
      fi: 'Rantojen ja märkien soiden kasvi, jolla on kolmisormiset lehdet. Valkoisten kukkien terälehdet ovat ripsiset.',
      sv: 'En växt på stränder och blöta myrar, med tredelade blad. De vita blommornas kronblad är fransiga.',
      en: 'A plant of shores and wet bogs, with leaves in three parts. The petals of its white flowers are fringed.',
    },
    photo: {
      file: 'images/bogbean.webp',
      credit: 'Arnstein Rønning, CC BY 3.0',
      source: 'File:Menyanthes trifoliata Bukkeblad.JPG',
    },
  },
  {
    id: 'joshua-tree',
    latin: 'Yucca brevifolia',
    kind: 'tree',
    name: { fi: 'Joosuanjukka', sv: 'Joshuaträd', en: 'Joshua tree' },
    unverified: ['sv'],
    fact: {
      fi: 'Mojaven aavikon puumainen jukka, jonka haarojen päissä on teräväkärkisiä lehtiä. Yksi yöperhonen pölyttää sen.',
      sv: 'En trädlik palmlilja i Mojaveöknen med vassa blad i grenarnas spetsar. Pollineras av en nattfjäril.',
      en: 'A tree-like yucca of the Mojave Desert with sharp leaves at the ends of its branches. It is pollinated by a moth.',
    },
    photo: {
      file: 'images/joshua-tree.webp',
      credit: 'Bernard Gagnon, CC BY-SA 3.0',
      source: 'File:Joshua Tree 01.jpg',
    },
  },
  {
    id: 'flowering-dogwood',
    latin: 'Cornus florida',
    kind: 'tree',
    name: { fi: 'Lännenkukkakanukka', sv: 'Blomsterkornell', en: 'Flowering dogwood' },
    fact: {
      fi: 'Pieni puu, joka kukkii keväällä. Neljä isoa valkoista "terälehteä" ovat oikeasti suojuslehtiä pienten kukkien ympärillä.',
      sv: 'Ett litet träd som blommar på våren. De fyra stora vita "kronbladen" är egentligen högblad runt de små blommorna.',
      en: 'A small tree that blooms in spring. Its four large white "petals" are really bracts around the tiny flowers.',
    },
    photo: {
      file: 'images/flowering-dogwood.webp',
      credit: 'Eric Hunt, CC BY-SA 4.0',
      source: 'File:Cornus florida Arkansas.jpg',
    },
  },
  {
    id: 'venus-flytrap',
    latin: 'Dionaea muscipula',
    kind: 'flower',
    name: { fi: 'Kärpäsloukku', sv: 'Venus flugfälla', en: 'Venus flytrap' },
    fact: {
      fi: 'Lihansyöjäkasvi, jonka lehti napsahtaa kiinni, kun hyönteinen koskettaa tuntokarvoja. Kasvaa luonnossa vain Carolinan osavaltioissa.',
      sv: 'En köttätande växt vars blad slår igen när en insekt rör känselhåren. Växer vilt bara i North och South Carolina.',
      en: 'A carnivorous plant whose leaf snaps shut when an insect touches its trigger hairs. It grows wild only in the Carolinas.',
    },
    photo: {
      file: 'images/venus-flytrap.webp',
      credit: 'Noah Elhardt, CC BY-SA 2.5',
      source: 'File:Venus Flytrap showing trigger hairs.jpg',
    },
  },
  {
    id: 'crimson-bottlebrush',
    latin: 'Melaleuca citrina',
    kind: 'flower',
    name: { fi: 'Punalamppuharja', sv: 'Lampborste', en: 'Crimson bottlebrush' },
    unverified: ['fi'],
    fact: {
      fi: 'Pensas, jonka punaiset kukinnot näyttävät pulloharjalta. Lehdet tuoksuvat sitruunalta, ja linnut käyvät juomassa mettä.',
      sv: 'En buske vars röda blomställningar ser ut som en flaskborste. Bladen doftar citron, och fåglar dricker nektarn.',
      en: 'A shrub whose red flower spikes look like a bottle brush. The leaves smell of lemon, and birds come to drink the nectar.',
    },
    photo: {
      file: 'images/crimson-bottlebrush.webp',
      credit: 'Anna Anichkova, CC BY-SA 3.0',
      source: 'File:Callistemon citrinus 3589.jpg',
    },
  },
  {
    id: 'flannel-flower',
    latin: 'Actinotus helianthi',
    kind: 'flower',
    name: { fi: 'Flanellikukka', sv: 'Flanellblomma', en: 'Flannel flower' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Sydneyn seudun hiekkakivimaiden kukka. Valkoiset, vihreäkärkiset suojuslehdet tuntuvat pehmeältä flanellilta.',
      sv: 'En blomma på sandstensmarkerna kring Sydney. De vita högbladen med gröna spetsar känns som mjuk flanell.',
      en: 'A flower of the sandstone country around Sydney. Its white bracts with green tips feel like soft flannel.',
    },
    photo: {
      file: 'images/flannel-flower.webp',
      credit: 'Casliber, public domain',
      source: 'File:Flannel Flower Henry Head2 email.jpg',
    },
  },
  {
    id: 'wollemi-pine',
    latin: 'Wollemia nobilis',
    kind: 'tree',
    name: { fi: 'Wollemia', sv: 'Wollemitall', en: 'Wollemi pine' },
    fact: {
      fi: 'Havupuu, joka tunnettiin vain fossiileista, kunnes se löydettiin elävänä vuonna 1994. Luonnossa kasvaa alle sata aikuista puuta.',
      sv: 'Ett barrträd som bara var känt som fossil tills det hittades levande 1994. I naturen finns färre än hundra vuxna träd.',
      en: 'A conifer known only from fossils until it was found alive in 1994. Fewer than a hundred adult trees grow in the wild.',
    },
    photo: {
      file: 'images/wollemi-pine.webp',
      credit: 'AndyScott, CC BY-SA 4.0',
      source: 'File:Wakehurst Place woodland Wollemi pine.jpg',
    },
  },
  {
    id: 'sea-buckthorn',
    latin: 'Hippophae rhamnoides',
    kind: 'berry',
    name: { fi: 'Tyrni', sv: 'Havtorn', en: 'Sea buckthorn' },
    fact: {
      fi: 'Piikkinen rantapensas, jolla on kapeat hopeanharmaat lehdet ja oransseja, hyvin C-vitamiinipitoisia marjoja.',
      sv: 'En taggig strandbuske med smala silvergrå blad och orange bär som är mycket rika på C-vitamin.',
      en: 'A thorny seaside shrub with narrow silvery leaves and orange berries that are very rich in vitamin C.',
    },
    photo: {
      file: 'images/sea-buckthorn.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20140907Hippophae rhamnoides3.jpg',
    },
  },
  {
    id: 'yarrow',
    latin: 'Achillea millefolium',
    kind: 'flower',
    name: { fi: 'Siankärsämö', sv: 'Röllika', en: 'Yarrow' },
    fact: {
      fi: 'Niittykasvi, jolla on valkoisia tai punertavia kukkia tiheässä laakeassa tertussa ja hienojakoiset lehdet.',
      sv: 'En ängsväxt med vita eller rosa blommor i en tät, platt klase och fint flikiga blad.',
      en: 'A meadow plant with white or pinkish flowers in a dense flat cluster and finely divided leaves.',
    },
    photo: {
      file: 'images/yarrow.webp',
      credit: 'SAplants, CC BY-SA 4.0',
      source: 'File:Achillea millefolium (bright).jpg',
    },
  },
  {
    id: 'cornflower',
    latin: 'Centaurea cyanus',
    kind: 'flower',
    name: { fi: 'Ruiskaunokki', sv: 'Blåklint', en: 'Cornflower' },
    fact: {
      fi: 'Kirkkaansininen viljapeltojen kukka. Kasvi on harmaanvihreä ja sen lehdet ovat kapeat.',
      sv: 'En klarblå blomma i sädesfält. Växten är grågrön med smala blad.',
      en: 'A bright blue flower of grain fields. The plant is grey-green with narrow leaves.',
    },
    photo: {
      file: 'images/cornflower.webp',
      credit: 'Orikrin1998, CC BY 3.0',
      source: 'File:Centaurea cyanus flower 001.jpg',
    },
  },
  {
    id: 'purple-loosestrife',
    latin: 'Lythrum salicaria',
    kind: 'flower',
    name: { fi: 'Rantakukka', sv: 'Fackelblomster', en: 'Purple loosestrife' },
    fact: {
      fi: 'Kookas rantakasvi, jonka purppuranpunaiset kukat ovat pitkässä tähkässä. Haitallinen vieraslaji Pohjois-Amerikassa.',
      sv: 'En högväxt strandväxt med purpurröda blommor i ett långt ax. En skadlig främmande art i Nordamerika.',
      en: 'A tall waterside plant with purple flowers in a long spike. It is an invasive species in North America.',
    },
    photo: {
      file: 'images/purple-loosestrife.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0',
      source: 'File:Lythrum salicaria - harilik kukesaba.jpg',
    },
  },
  {
    id: 'foxglove',
    latin: 'Digitalis purpurea',
    kind: 'flower',
    name: { fi: 'Rohtosormustinkukka', sv: 'Fingerborgsblomma', en: 'Foxglove' },
    fact: {
      fi: 'Korkea kasvi, jonka purppuraiset, kellomaiset kukat riippuvat varren toisella puolella. Hyvin myrkyllinen.',
      sv: 'En hög växt med purpurfärgade, klocklika blommor som hänger på ena sidan av stjälken. Mycket giftig.',
      en: 'A tall plant with purple, bell-shaped flowers hanging on one side of the stem. It is very poisonous.',
    },
    photo: {
      file: 'images/foxglove.webp',
      credit: 'Tim Bekaert (Tbc), public domain',
      source: 'File:Digitalis purpurea.jpg',
    },
  },
  {
    id: 'raspberry',
    latin: 'Rubus idaeus',
    kind: 'berry',
    name: { fi: 'Vadelma', sv: 'Hallon', en: 'Raspberry' },
    fact: {
      fi: 'Piikkivartinen pensas, jonka punaiset marjat irtoavat kypsinä helposti. Viihtyy hakkuuaukeilla ja tienvarsilla.',
      sv: 'En buske med taggiga stjälkar vars röda bär lossnar lätt när de är mogna. Trivs på hyggen och längs vägar.',
      en: 'A prickly shrub whose red berries come off easily when ripe. It grows in forest clearings and along roads.',
    },
    photo: {
      file: 'images/raspberry.webp',
      credit: 'Kollányi Gábor, CC BY-SA 3.0',
      source: 'File:Fertődi kármin málna.JPG',
    },
  },
  {
    id: 'wood-sorrel',
    latin: 'Oxalis acetosella',
    kind: 'flower',
    name: { fi: 'Käenkaali', sv: 'Harsyra', en: 'Wood sorrel' },
    fact: {
      fi: 'Matala metsäkasvi, jolla on apilamaiset lehdet ja valkoiset, hennon punasuoniset kukat. Lehdet maistuvat happamilta.',
      sv: 'En låg skogsväxt med klöverlika blad och vita blommor med fina rödlila ådror. Bladen smakar syrligt.',
      en: 'A low forest plant with clover-like leaves and white flowers with fine pinkish veins. The leaves taste sour.',
    },
    photo: {
      file: 'images/wood-sorrel.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Oxalis acetosella LC0190.jpg',
    },
  },
  {
    id: 'shaggy-ink-cap',
    latin: 'Coprinus comatus',
    kind: 'fungus',
    name: { fi: 'Suomumustesieni', sv: 'Fjällig bläcksvamp', en: 'Shaggy ink cap' },
    fact: {
      fi: 'Korkea valkoinen sieni, jonka lakissa on rosoisia suomuja. Vanhetessaan se liukenee mustaksi musteeksi.',
      sv: 'En hög vit svamp med fransiga fjäll på hatten. När den åldras löses den upp till svart bläck.',
      en: 'A tall white mushroom with shaggy scales on its cap. As it ages it dissolves into black ink.',
    },
    photo: {
      file: 'images/shaggy-ink-cap.webp',
      credit: 'Bigredwine1, CC BY-SA 4.0',
      source: 'File:Coprinus comatus, the shaggy ink cap, lawyer\'s wig, or shaggy mane mushroom.jpg',
    },
  },
  {
    id: 'parasol-mushroom',
    latin: 'Macrolepiota procera',
    kind: 'fungus',
    name: { fi: 'Ukonsieni', sv: 'Stolt fjällskivling', en: 'Parasol mushroom' },
    fact: {
      fi: 'Kookas sieni, jonka laaja suomuinen lakki muistuttaa päivänvarjoa. Jalassa on ruskeaa kuviota ja irtonainen rengas.',
      sv: 'En stor svamp vars breda fjälliga hatt liknar ett parasoll. Foten har brunt mönster och en lös ring.',
      en: 'A large mushroom whose wide, scaly cap looks like a parasol. The stem has a brown pattern and a loose ring.',
    },
    photo: {
      file: 'images/parasol-mushroom.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Parasol-Macrolepiota-procera.jpg',
    },
  },
  {
    id: 'common-poppy',
    latin: 'Papaver rhoeas',
    kind: 'flower',
    name: { fi: 'Silkkiunikko', sv: 'Kornvallmo', en: 'Common poppy' },
    fact: {
      fi: 'Tulipunainen, ohutterälehtinen kukka, jonka keskusta on tumma. Kasvaa pelloilla ja joutomailla.',
      sv: 'En scharlakansröd blomma med tunna kronblad och mörkt centrum. Växer i åkrar och på ruderatmark.',
      en: 'A scarlet flower with thin petals and a dark centre. It grows in fields and on waste ground.',
    },
    photo: {
      file: 'images/common-poppy.webp',
      credit: 'Kieran Roy Powell, CC BY 4.0',
      source: 'File:Papaver rhoeas Lincolnshire 2026.jpg',
    },
  },
  {
    id: 'ladys-slipper-orchid',
    latin: 'Cypripedium calceolus',
    kind: 'flower',
    name: { fi: 'Lehtotikankontti', sv: 'Guckusko', en: 'Lady\'s slipper orchid' },
    fact: {
      fi: 'Pohjolan suurikukkaisin kämmekkä: keltainen tohvelimainen huuli ja punaruskeat terälehdet. Rauhoitettu.',
      sv: 'Nordens mest storblommiga orkidé: gul toffelformad läpp och rödbruna kronblad. Fridlyst.',
      en: 'The Nordic orchid with the largest flowers: a yellow, slipper-shaped lip and reddish-brown petals. It is protected.',
    },
    photo: {
      file: 'images/ladys-slipper-orchid.webp',
      credit: 'Avustfel, CC BY-SA 4.0',
      source: 'File:Cypripedium calceolus Башмачок настоящий.jpg',
    },
  },
  {
    id: 'giant-sequoia',
    latin: 'Sequoiadendron giganteum',
    kind: 'tree',
    name: { fi: 'Mammuttipetäjä', sv: 'Mammutträd', en: 'Giant sequoia' },
    fact: {
      fi: 'Tilavuudeltaan maailman suurin puu. Punaruskea kuori suojaa paloilta. Kasvaa luonnostaan vain Kalifornian Sierra Nevadassa.',
      sv: 'Världens största träd räknat i volym. Den rödbruna barken skyddar mot bränder. Växer vilt bara i Sierra Nevada i Kalifornien.',
      en: 'The largest tree in the world by volume. Its reddish bark protects it from fire. It grows wild only in the Sierra Nevada of California.',
    },
    photo: {
      file: 'images/giant-sequoia.webp',
      credit: 'Justin Vidamo, CC BY 2.0',
      source: 'File:In the Land of the Giants (7975508659).jpg',
    },
  },
  {
    id: 'common-sunflower',
    latin: 'Helianthus annuus',
    kind: 'flower',
    name: { fi: 'Auringonkukka', sv: 'Solros', en: 'Common sunflower' },
    fact: {
      fi: 'Korkea kasvi, jonka suuressa keltaisessa kukinnossa on tumma keskusta. Alkujaan Pohjois-Amerikasta.',
      sv: 'En hög växt vars stora gula blomkorg har mörkt centrum. Kommer ursprungligen från Nordamerika.',
      en: 'A tall plant with a large yellow flower head and a dark centre. It comes originally from North America.',
    },
    photo: {
      file: 'images/common-sunflower.webp',
      credit: 'U.S. National Park Service, public domain',
      source: 'File:A large, yellow sunflower in bloom. (9a606a64-25de-4265-82a8-f608642bf6d3).JPG',
    },
  },
  {
    id: 'great-white-trillium',
    latin: 'Trillium grandiflorum',
    kind: 'flower',
    name: { fi: 'Isokolmilehti', sv: 'Stort treblad', en: 'Great white trillium' },
    fact: {
      fi: 'Kevätmetsien kukka, jolla on kolme lehteä ja kolme suurta valkoista terälehteä. Ohion osavaltion luonnonkukka.',
      sv: 'En vårblomma i skogen med tre blad och tre stora vita kronblad. Ohios delstatsvildblomma.',
      en: 'A spring flower of the woods with three leaves and three large white petals. It is the state wildflower of Ohio.',
    },
    photo: {
      file: 'images/great-white-trillium.webp',
      credit: 'СССР, CC BY-SA 2.5 ca',
      source: 'File:Trillium grandiflorum at Backus Woods.jpg',
    },
  },
  {
    id: 'southern-magnolia',
    latin: 'Magnolia grandiflora',
    kind: 'tree',
    name: { fi: 'Kuningasmagnolia', sv: 'Kungsmagnolia', en: 'Southern magnolia' },
    fact: {
      fi: 'Etelävaltioiden ikivihreä puu, jolla on kiiltävät lehdet ja jopa 30 senttimetrin levyiset tuoksuvat valkoiset kukat.',
      sv: 'Ett städsegrönt träd i sydstaterna med glänsande blad och doftande vita blommor som kan bli 30 centimeter breda.',
      en: 'An evergreen tree of the southern states with glossy leaves and fragrant white flowers up to 30 centimetres wide.',
    },
    photo: {
      file: 'images/southern-magnolia.webp',
      credit: 'Josep Renalias (Lohen11), CC BY-SA 3.0',
      source: 'File:Magnòlia a Verbania.JPG',
    },
  },
  {
    id: 'elkhorn-fern',
    latin: 'Platycerium bifurcatum',
    name: { fi: 'Hirvensarvisaniainen', sv: 'Älghornsbräken', en: 'Elkhorn fern' },
    fact: {
      fi: 'Puiden rungoilla kasvava saniainen, jonka haarautuvat lehdet muistuttavat sarvia. Suosittu huonekasvi.',
      sv: 'En ormbunke som växer på trädstammar och vars grenade blad liknar horn. En populär krukväxt.',
      en: 'A fern that grows on tree trunks, with forked fronds that look like antlers. It is a popular house plant.',
    },
    photo: {
      file: 'images/elkhorn-fern.webp',
      credit: 'themaskedlapwing, CC0',
      source: 'File:Platycerium bifurcatum 612351086.jpg',
    },
  },
  {
    id: 'silver-wattle',
    latin: 'Acacia dealbata',
    kind: 'tree',
    name: { fi: 'Hopea-akaasia', sv: 'Silverakacia', en: 'Silver wattle' },
    fact: {
      fi: 'Nopeakasvuinen puu, jolla on hopeanharmaat, höyhenmäiset lehdet ja keltaisia pallomaisia kukintoja. Tunnetaan myös mimosana.',
      sv: 'Ett snabbväxande träd med silvergrå, fjäderlika blad och gula bollformade blommor. Kallas också mimosa.',
      en: 'A fast-growing tree with silvery, feathery leaves and yellow ball-shaped flowers. Florists call it mimosa.',
    },
    photo: {
      file: 'images/silver-wattle.webp',
      credit: 'Eugene Zelenko, CC BY-SA 4.0',
      source: 'File:Acacia dealbata-1.jpg',
    },
  },
  {
    id: 'wych-elm',
    latin: 'Ulmus glabra',
    kind: 'tree',
    name: { fi: 'Vuorijalava', sv: 'Skogsalm', en: 'Wych elm' },
    fact: {
      fi: 'Lehtipuu, jonka lehdet ovat karheat ja tyveltään epäsymmetriset. Hollanninjalavatauti on harvinaistanut sitä.',
      sv: 'Ett lövträd med sträva blad som är sneda vid basen. Almsjukan har gjort det ovanligare.',
      en: 'A broadleaf tree with rough leaves that are lopsided at the base. Dutch elm disease has made it rarer.',
    },
    photo: {
      file: 'images/wych-elm.webp',
      credit: 'Meneerke bloem, CC BY-SA 3.0',
      source: 'File:Ulmus glabra seed 01.jpg',
    },
  },
  {
    id: 'guelder-rose',
    latin: 'Viburnum opulus',
    kind: 'tree',
    name: { fi: 'Koiranheisi', sv: 'Skogsolvon', en: 'Guelder-rose' },
    fact: {
      fi: 'Pensas, jolla on valkoiset kukkasarjat ja syksyllä kirkkaanpunaiset marjat. Marjat ovat raakoina myrkyllisiä.',
      sv: 'En buske med vita blomklasar och klarröda bär på hösten. Bären är giftiga råa.',
      en: 'A shrub with white flower heads and bright red berries in autumn. The raw berries are poisonous.',
    },
    photo: {
      file: 'images/guelder-rose.webp',
      credit: 'Waitblock, CC BY-SA 4.0',
      source: 'File:Viburnum opulus bunched.jpg',
    },
  },
  {
    id: 'siberian-larch',
    latin: 'Larix sibirica',
    kind: 'tree',
    name: { fi: 'Siperianlehtikuusi', sv: 'Sibirisk lärk', en: 'Siberian larch' },
    fact: {
      fi: 'Havupuu, joka pudottaa neulasensa talveksi. Neulaset muuttuvat syksyllä kullankeltaisiksi.',
      sv: 'Ett barrträd som fäller barren på vintern. Barren blir gyllengula på hösten.',
      en: 'A conifer that drops its needles for the winter. The needles turn golden yellow in autumn.',
    },
    photo: {
      file: 'images/siberian-larch.webp',
      credit: 'ugraland, CC BY 2.0',
      source: 'File:Larix sibirica Urals.jpg',
    },
  },
  {
    id: 'european-yew',
    latin: 'Taxus baccata',
    kind: 'tree',
    name: { fi: 'Euroopanmarjakuusi', sv: 'Idegran', en: 'European yew' },
    fact: {
      fi: 'Hidaskasvuinen havupuu, joka voi elää tuhansia vuosia. Lähes kaikki sen osat ovat myrkyllisiä.',
      sv: 'Ett långsamväxande barrträd som kan bli tusentals år gammalt. Nästan alla delar är giftiga.',
      en: 'A slow-growing conifer that can live for thousands of years. Almost every part of it is poisonous.',
    },
    photo: {
      file: 'images/european-yew.webp',
      credit: 'Sitomon, CC BY-SA 2.0',
      source: 'File:Taxus baccata tree.jpg',
    },
  },
  {
    id: 'stone-bramble',
    latin: 'Rubus saxatilis',
    kind: 'berry',
    name: { fi: 'Lillukka', sv: 'Stenbär', en: 'Stone bramble' },
    fact: {
      fi: 'Matala metsäkasvi, jonka punaiset marjat koostuvat muutamasta isosta hapokkaasta nystystä.',
      sv: 'En låg skogsväxt vars röda bär består av några stora, syrliga kärnor.',
      en: 'A low woodland plant whose red berries are made of a few large, sour drupelets.',
    },
    photo: {
      file: 'images/stone-bramble.webp',
      credit: 'Jeffdelonge, CC BY-SA 3.0',
      source: 'File:Rubus saxatilis02.jpg',
    },
  },
  {
    id: 'herb-paris',
    latin: 'Paris quadrifolia',
    kind: 'flower',
    name: { fi: 'Sudenmarja', sv: 'Ormbär', en: 'Herb Paris' },
    fact: {
      fi: 'Metsäkasvi, jolla on neljä lehteä ristissä ja keskellä yksi musta myrkyllinen marja.',
      sv: 'En skogsväxt med fyra blad i kors och ett enda svart, giftigt bär i mitten.',
      en: 'A woodland plant with four leaves in a cross and a single poisonous black berry in the middle.',
    },
    photo: {
      file: 'images/herb-paris.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Paris quadrifolia 2011 G2.jpg',
    },
  },
  {
    id: 'spring-pasqueflower',
    latin: 'Pulsatilla vernalis',
    kind: 'flower',
    name: { fi: 'Kangasvuokko', sv: 'Mosippa', en: 'Spring pasqueflower' },
    fact: {
      fi: 'Karvainen kevätkukka, jonka kukka on sisältä valkoinen ja ulkoa violetinpunertava. Rauhoitettu ja uhanalainen.',
      sv: 'En hårig vårblomma som är vit inuti och violettröd utanpå. Fridlyst och hotad.',
      en: 'A hairy spring flower, white inside and purplish outside. It is protected and endangered.',
    },
    photo: {
      file: 'images/spring-pasqueflower.webp',
      credit: 'DimiTalen, CC0',
      source: 'File:Anemone vernalis, near Plagne Soleil, La Plagne Tarentaise, 2017.jpg',
    },
  },
  {
    id: 'wild-pansy',
    latin: 'Viola tricolor',
    kind: 'flower',
    name: { fi: 'Keto-orvokki', sv: 'Styvmorsviol', en: 'Wild pansy' },
    fact: {
      fi: 'Pieni orvokki, jonka kukissa on violettia, keltaista ja valkoista. Puutarhojen orvokit polveutuvat siitä.',
      sv: 'En liten viol med violetta, gula och vita blommor. Trädgårdens penséer härstammar från den.',
      en: 'A small violet with purple, yellow and white flowers. Garden pansies descend from it.',
    },
    photo: {
      file: 'images/wild-pansy.webp',
      credit: 'Kim Hansen, CC BY-SA 3.0',
      source: 'File:Viola tricolor ssp tricolor hald sø 2009-05-13 1.jpg',
    },
  },
  {
    id: 'water-forget-me-not',
    latin: 'Myosotis scorpioides',
    kind: 'flower',
    name: { fi: 'Luhtalemmikki', sv: 'Förgätmigej', en: 'Water forget-me-not' },
    fact: {
      fi: 'Taivaansininen pikkukukka, jonka keskellä on keltainen silmä. Kasvaa kosteilla rannoilla.',
      sv: 'En himmelsblå liten blomma med ett gult öga i mitten. Växer på fuktiga stränder.',
      en: 'A sky-blue little flower with a yellow eye. It grows on damp shores.',
    },
    photo: {
      file: 'images/water-forget-me-not.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Myosotis scorpioides - Niitvälja bog.jpg',
    },
  },
  {
    id: 'meadow-buttercup',
    latin: 'Ranunculus acris',
    kind: 'flower',
    name: { fi: 'Niittyleinikki', sv: 'Smörblomma', en: 'Meadow buttercup' },
    fact: {
      fi: 'Kiiltävän keltainen niittykukka. Kasvi on myrkyllinen, joten lehmät jättävät sen syömättä.',
      sv: 'En glänsande gul ängsblomma. Växten är giftig, så korna låter bli att äta den.',
      en: 'A shiny yellow meadow flower. The plant is poisonous, so cows leave it alone.',
    },
    photo: {
      file: 'images/meadow-buttercup.webp',
      credit: 'Alinja, CC BY-SA 4.0',
      source: 'File:Ranunculus acris niittyleinikki.jpg',
    },
  },
  {
    id: 'ladys-bedstraw',
    latin: 'Galium verum',
    kind: 'flower',
    name: { fi: 'Keltamatara', sv: 'Gulmåra', en: 'Lady\'s bedstraw' },
    fact: {
      fi: 'Keltaisia pieniä kukkia tiheinä kukintoina. Kuivattuna se tuoksuu heinältä, ja sitä käytettiin ennen patjoissa.',
      sv: 'Täta samlingar av små gula blommor. Torkad doftar den hö och användes förr i madrasser.',
      en: 'Dense clusters of tiny yellow flowers. Dried, it smells of hay and was once used to stuff mattresses.',
    },
    photo: {
      file: 'images/ladys-bedstraw.webp',
      credit: 'Bjoertvedt, CC BY-SA 3.0',
      source: 'File:Galium verum 02.jpg',
    },
  },
  {
    id: 'yellow-water-lily',
    latin: 'Nuphar lutea',
    kind: 'flower',
    name: { fi: 'Ulpukka', sv: 'Gul näckros', en: 'Yellow water lily' },
    fact: {
      fi: 'Vesikasvi, jolla on pyöreät kelluvat lehdet ja keltaiset pallomaiset kukat.',
      sv: 'En vattenväxt med runda flytande blad och gula, klotformade blommor.',
      en: 'A water plant with round floating leaves and yellow, ball-shaped flowers.',
    },
    photo: {
      file: 'images/yellow-water-lily.webp',
      credit: 'Hans Hillewaert, CC BY-SA 3.0',
      source: 'File:Nuphar lutea (habitus).jpg',
    },
  },
  {
    id: 'moor-king',
    latin: 'Pedicularis sceptrum-carolinum',
    kind: 'flower',
    name: { fi: 'Kaarlenvaltikka', sv: 'Kung Karls spira', en: 'Moor-king' },
    fact: {
      fi: 'Korkea, keltakukkainen kasvi, jonka kukissa on punainen kärki. Nimetty Ruotsin kuninkaan Kaarle XII:n mukaan.',
      sv: 'En hög växt med gula blommor med röd spets. Uppkallad efter Sveriges kung Karl XII.',
      en: 'A tall plant with yellow flowers tipped with red. It is named after King Charles XII of Sweden.',
    },
    photo: {
      file: 'images/moor-king.webp',
      credit: 'Thomas Meyer, Günzburg, CC BY-SA 3.0',
      source: 'File:Pedicularis sceptrum-carolinum A.jpg',
    },
  },
  {
    id: 'common-polypody',
    latin: 'Polypodium vulgare',
    name: { fi: 'Kallioimarre', sv: 'Stensöta', en: 'Common polypody' },
    fact: {
      fi: 'Pieni saniainen, joka kasvaa kallioilla ja kivillä. Juurakko maistuu makealta kuin lakritsi.',
      sv: 'En liten ormbunke som växer på klippor och stenar. Jordstammen smakar sött som lakrits.',
      en: 'A small fern that grows on rocks. Its rootstock tastes sweet like liquorice.',
    },
    photo: {
      file: 'images/common-polypody.webp',
      credit: '4028mdk09, CC BY-SA 3.0',
      source: 'File:Engelsüß HD.JPG',
    },
  },
  {
    id: 'weeping-bolete',
    latin: 'Suillus luteus',
    kind: 'fungus',
    name: { fi: 'Voitatti', sv: 'Smörsopp', en: 'Weeping bolete' },
    fact: {
      fi: 'Tatti, jonka lakki on limainen ja ruskea ja jalassa on rengas. Kasvaa männyn alla.',
      sv: 'En sopp med slemmig brun hatt och en ring på foten. Växer under tall.',
      en: 'A bolete with a slimy brown cap and a ring on its stem. It grows under pine.',
    },
    photo: {
      file: 'images/weeping-bolete.webp',
      credit: 'Wilhelm Zimmerling PAR, CC BY-SA 4.0',
      source: 'File:Ruhland, Grenzstraße bei Hausnr. 1, Butterpilz am Parkplatzrand, Entwicklungsreihe, Herbst, 02.jpg',
    },
  },
  {
    id: 'honey-fungus',
    latin: 'Armillaria mellea',
    kind: 'fungus',
    name: { fi: 'Keltamesisieni', sv: 'Honungsskivling', en: 'Honey fungus' },
    fact: {
      fi: 'Hunajankeltainen sieni, joka kasvaa tiheinä ryppäinä kantojen ympärillä. Voi tappaa eläviä puita.',
      sv: 'En honungsgul svamp som växer i täta tuvor runt stubbar. Kan döda levande träd.',
      en: 'A honey-coloured mushroom that grows in dense clumps around stumps. It can kill living trees.',
    },
    photo: {
      file: 'images/honey-fungus.webp',
      credit: 'Stu\'s Images, CC BY-SA 3.0',
      source: 'File:Armillaria mellea, Honey Fungus, UK 1.jpg',
    },
  },
  {
    id: 'common-morel',
    latin: 'Morchella esculenta',
    kind: 'fungus',
    name: { fi: 'Pallohuhtasieni', sv: 'Rund toppmurkla', en: 'Common morel' },
    fact: {
      fi: 'Kevätsieni, jonka lakki on kuoppainen kuin hunajakenno. Arvostettu ruokasieni, kun se kypsennetään.',
      sv: 'En vårsvamp med gropig hatt som en vaxkaka. En uppskattad matsvamp när den tillagas.',
      en: 'A spring mushroom with a honeycomb-pitted cap. A prized edible when cooked.',
    },
    photo: {
      file: 'images/common-morel.webp',
      credit: 'Bernd Haynold, CC BY-SA 2.5',
      source: 'File:Morchella esculenta 300405.jpg',
    },
  },
  {
    id: 'deadly-webcap',
    latin: 'Cortinarius rubellus',
    kind: 'fungus',
    name: { fi: 'Suippumyrkkyseitikki', sv: 'Toppig giftspindling', en: 'Deadly webcap' },
    fact: {
      fi: 'Oranssinruskea sieni, jolla on suippo lakki. Hyvin myrkyllinen: tuhoaa munuaiset.',
      sv: 'En orangebrun svamp med spetsig hatt. Mycket giftig: förstör njurarna.',
      en: 'An orange-brown mushroom with a pointed cap. Deadly poisonous: it destroys the kidneys.',
    },
    photo: {
      file: 'images/deadly-webcap.webp',
      credit: 'Eric Steinert, CC BY-SA 3.0',
      source: 'File:Cortinarius rubellus 01.jpg',
    },
  },
  {
    id: 'chicken-of-the-woods',
    latin: 'Laetiporus sulphureus',
    kind: 'fungus',
    name: { fi: 'Rikkikääpä', sv: 'Svavelticka', en: 'Chicken of the woods' },
    fact: {
      fi: 'Kirkkaan oranssinkeltainen kääpä, joka kasvaa porrasmaisesti lehtipuiden rungoilla.',
      sv: 'En klart orangegul ticka som växer i trappsteg på lövträdsstammar.',
      en: 'A bright orange-yellow bracket fungus that grows in tiers on broadleaf trees.',
    },
    photo: {
      file: 'images/chicken-of-the-woods.webp',
      credit: 'Rror, CC BY-SA 3.0',
      source: 'File:Laetiporus sulphureus big.jpg',
    },
  },
  {
    id: 'turkey-tail',
    latin: 'Trametes versicolor',
    kind: 'fungus',
    name: { fi: 'Silkkivyökääpä', sv: 'Sidenticka', en: 'Turkey tail' },
    fact: {
      fi: 'Ohut, vyöhykkeinen kääpä, joka muistuttaa kalkkunan pyrstöä. Kasvaa kuolleella lehtipuulla.',
      sv: 'En tunn, zonerad ticka som liknar en kalkonstjärt. Växer på död lövved.',
      en: 'A thin, banded bracket fungus that looks like a turkey\'s tail. It grows on dead broadleaf wood.',
    },
    photo: {
      file: 'images/turkey-tail.webp',
      credit: 'Steve Jurvetson from Menlo Park, USA, CC BY 2.0',
      source: 'File:Velvet Revolver.jpg',
    },
  },
  {
    id: 'common-puffball',
    latin: 'Lycoperdon perlatum',
    kind: 'fungus',
    name: { fi: 'Känsätuhkelo', sv: 'Vårtig röksvamp', en: 'Common puffball' },
    fact: {
      fi: 'Valkoinen, nystyinen pallosieni. Kypsänä painettaessa siitä pöllähtää ruskea itiöpilvi.',
      sv: 'En vit, vårtig bollsvamp. När den är mogen och trycks till pyser ett brunt sporoln ut.',
      en: 'A white, warty ball-shaped mushroom. When ripe, a squeeze sends out a puff of brown spores.',
    },
    photo: {
      file: 'images/common-puffball.webp',
      credit: 'Daniel Ullrich, Threedots, CC BY-SA 3.0',
      source: 'File:Single lycoperdon perlatum.jpg',
    },
  },
  {
    id: 'brown-roll-rim',
    latin: 'Paxillus involutus',
    kind: 'fungus',
    name: { fi: 'Pulkkosieni', sv: 'Pluggskivling', en: 'Brown roll-rim' },
    fact: {
      fi: 'Ruskea sieni, jonka lakin reuna on rullalla. Myrkyllinen, vaikka sitä syötiin ennen.',
      sv: 'En brun svamp med inrullad hattkant. Giftig, fast den förr åts.',
      en: 'A brown mushroom with an in-rolled cap edge. Poisonous, though it was once eaten.',
    },
    photo: {
      file: 'images/brown-roll-rim.webp',
      credit: 'Petar Milošević, CC BY-SA 4.0',
      source: 'File:Navadne podvihanke (Paxillus involutus).jpg',
    },
  },
  {
    id: 'brown-birch-bolete',
    latin: 'Leccinum scabrum',
    kind: 'fungus',
    name: { fi: 'Lehmäntatti', sv: 'Björksopp', en: 'Brown birch bolete' },
    fact: {
      fi: 'Ruskealakkinen tatti, jonka jalassa on tummia suomuja. Kasvaa koivujen alla.',
      sv: 'En brunhattad sopp med mörka fjäll på foten. Växer under björkar.',
      en: 'A brown-capped bolete with dark scales on its stem. It grows under birches.',
    },
    photo: {
      file: 'images/brown-birch-bolete.webp',
      credit: 'George Chernilevsky, CC BY 4.0',
      source: 'File:Leccinum 2026 G2.jpg',
    },
  },
  {
    id: 'matsutake',
    latin: 'Tricholoma matsutake',
    kind: 'fungus',
    name: { fi: 'Tuoksuvalmuska', sv: 'Goliatmusseron', en: 'Matsutake' },
    fact: {
      fi: 'Iso ja tuoksuva sieni kuivista männiköistä. Japanissa se on erittäin arvostettu ja kallis.',
      sv: 'En stor, väldoftande svamp från torra tallskogar. I Japan är den mycket uppskattad och dyr.',
      en: 'A large, fragrant mushroom of dry pine forests. In Japan it is highly prized and expensive.',
    },
    photo: {
      file: 'images/matsutake.webp',
      credit: 'Tomomarusan, CC BY 2.5',
      source: 'File:Matsutake.jpg',
    },
  },
  {
    id: 'tulip-tree',
    latin: 'Liriodendron tulipifera',
    kind: 'tree',
    name: { fi: 'Lännentulppaanipuu', sv: 'Tulpanträd', en: 'Tulip tree' },
    fact: {
      fi: 'Korkea puu, jonka kukat muistuttavat keltaoransseja tulppaaneja ja lehdet ovat nelikulmaiset.',
      sv: 'Ett högt träd vars blommor liknar gulorange tulpaner och bladen är fyrkantiga.',
      en: 'A tall tree whose flowers look like yellow-orange tulips and whose leaves are square-ended.',
    },
    photo: {
      file: 'images/tulip-tree.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:Liriodendron tulipifera JPG5a.jpg',
    },
  },
  {
    id: 'white-oak',
    latin: 'Quercus alba',
    kind: 'tree',
    name: { fi: 'Rinnevalkotammi', sv: 'Vitek', en: 'White oak' },
    fact: {
      fi: 'Iso tammi, jonka lehdissä on pyöreät liuskat. Sen puusta tehdään viskitynnyreitä.',
      sv: 'En stor ek med rundade flikar på bladen. Av dess virke görs whiskyfat.',
      en: 'A large oak with rounded lobes on its leaves. Its wood is used to make whisky barrels.',
    },
    photo: {
      file: 'images/white-oak.webp',
      credit: 'Marty Aligata, CC BY-SA 3.0',
      source: 'File:White Oak Tree, West Hartford, CT - June 17, 2013.jpg',
    },
  },
  {
    id: 'eastern-redbud',
    latin: 'Cercis canadensis',
    kind: 'tree',
    name: { fi: 'Amerikanjuudaksenpuu', sv: 'Amerikanskt judasträd', en: 'Eastern redbud' },
    fact: {
      fi: 'Pieni puu, jonka oksat peittyvät keväällä vaaleanpunaisiin kukkiin ennen lehtien puhkeamista.',
      sv: 'Ett litet träd vars grenar täcks av rosa blommor på våren innan bladen slår ut.',
      en: 'A small tree whose branches are covered in pink flowers in spring before the leaves open.',
    },
    photo: {
      file: 'images/eastern-redbud.webp',
      credit: 'Greg Hume, CC BY-SA 3.0',
      source: 'File:RedbudOhio02.jpg',
    },
  },
  {
    id: 'wild-columbine',
    latin: 'Aquilegia canadensis',
    kind: 'flower',
    name: { fi: 'Kanadanakileija (tarkistettavana)', sv: 'Scharlakansakleja', en: 'Wild columbine' },
    fact: {
      fi: 'Punainen ja keltainen roikkuva kukka, jonka pitkät kannukset ovat täynnä mettä kolibreille.',
      sv: 'En röd och gul hängande blomma vars långa sporrar är fulla av nektar åt kolibrier.',
      en: 'A red-and-yellow nodding flower whose long spurs are full of nectar for hummingbirds.',
    },
    photo: {
      file: 'images/wild-columbine.webp',
      credit: 'Ragesoss, CC BY-SA 3.0',
      source: 'File:Wild Columbine.jpg',
    },
  },
  {
    id: 'purple-pitcher-plant',
    latin: 'Sarracenia purpurea',
    kind: 'flower',
    name: { fi: 'Purppurakannukasvi (tarkistettavana)', sv: 'Flugtrumpet', en: 'Purple pitcher plant' },
    fact: {
      fi: 'Lihansyöjäkasvi, jonka lehdet muodostavat vedellä täyttyviä kannuja. Hyönteiset hukkuvat niihin.',
      sv: 'En köttätande växt vars blad bildar kannor fyllda med vatten. Insekter drunknar i dem.',
      en: 'A carnivorous plant whose leaves form water-filled pitchers. Insects drown in them.',
    },
    photo: {
      file: 'images/purple-pitcher-plant.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:(MHNT) Sarracenia purpurea.jpg',
    },
  },
  {
    id: 'bald-cypress',
    latin: 'Taxodium distichum',
    kind: 'tree',
    name: { fi: 'Floridansuosypressi', sv: 'Sumpcypress', en: 'Bald cypress' },
    fact: {
      fi: 'Havupuu, joka kasvaa soissa ja pudottaa neulasensa talveksi. Juurista nousee veden yläpuolelle polvia.',
      sv: 'Ett barrträd som växer i träsk och fäller barren på vintern. Rötterna skjuter upp knän över vattnet.',
      en: 'A conifer that grows in swamps and drops its needles in winter. Its roots send up "knees" above the water.',
    },
    photo: {
      file: 'images/bald-cypress.webp',
      credit: 'MPF, public domain',
      source: 'File:Taxodium distichum NRCSMS01010.jpg',
    },
  },
  {
    id: 'great-basin-bristlecone-pine',
    latin: 'Pinus longaeva',
    kind: 'tree',
    name: { fi: 'Okakäpymänty', sv: 'Borstkottetall (under granskning)', en: 'Great Basin bristlecone pine' },
    fact: {
      fi: 'Kiemurainen mänty, joka voi elää lähes 5 000 vuotta. Yksi maailman vanhimmista elävistä olennoista.',
      sv: 'En knotig tall som kan bli nästan 5 000 år. En av världens äldsta levande organismer.',
      en: 'A gnarled pine that can live almost 5,000 years. One of the oldest living things on Earth.',
    },
    photo: {
      file: 'images/great-basin-bristlecone-pine.webp',
      credit: 'Dcrjsr, CC BY-SA 3.0',
      source: 'File:Big bristlecone pine Pinus longaeva.jpg',
    },
  },
  {
    id: 'sweetgum',
    latin: 'Liquidambar styraciflua',
    kind: 'tree',
    name: { fi: 'Lännenambrapuu', sv: 'Ambraträd (under granskning)', en: 'Sweetgum' },
    fact: {
      fi: 'Puu, jolla on tähdenmuotoiset lehdet ja piikkiset pallohedelmät. Lehdet loistavat syksyllä punaisina.',
      sv: 'Ett träd med stjärnformade blad och taggiga klotfrukter. Bladen lyser röda på hösten.',
      en: 'A tree with star-shaped leaves and spiky ball-shaped fruits. Its leaves blaze red in autumn.',
    },
    photo: {
      file: 'images/sweetgum.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Liquidambar styraciflua ou Copalme d\'Amérique en novembre.jpg',
    },
  },
  {
    id: 'silky-oak',
    latin: 'Grevillea robusta',
    kind: 'tree',
    name: { fi: 'Kultasilkkipuu', sv: 'Silvergrevillea', en: 'Silky oak' },
    fact: {
      fi: 'Australian suurin grevillea, jolla on saniaismaiset lehdet ja kirkkaan oranssit harjamaiset kukat.',
      sv: 'Australiens största grevillea med ormbunkslika blad och klart orange borstlika blommor.',
      en: 'Australia\'s largest grevillea, with fern-like leaves and bright orange, brush-like flowers.',
    },
    photo: {
      file: 'images/silky-oak.webp',
      credit: 'RickP 08:32, 14 April 2006 (UTC), CC BY 2.5',
      source: 'File:Grevillea robusta flowering in Gan Shmuel01.jpg',
    },
  },
  {
    id: 'burrawang',
    latin: 'Macrozamia communis',
    name: { fi: 'Burrawang-kävypalmu (tarkistettavana)', sv: 'Burrawangkottepalm (under granskning)', en: 'Burrawang' },
    fact: {
      fi: 'Palmun näköinen ikivanha kävykasvi. Siemenet ovat myrkyllisiä, ellei niitä liota ja käsitellä.',
      sv: 'En palmlik urgammal kottepalm. Fröna är giftiga om de inte blötläggs och behandlas.',
      en: 'A palm-like, ancient cycad. Its seeds are poisonous unless soaked and processed.',
    },
    photo: {
      file: 'images/burrawang.webp',
      credit: 'AYArktos, public domain',
      source: 'File:Burrawang1.JPG',
    },
  },
  {
    id: 'rough-tree-fern',
    latin: 'Cyathea cooperi',
    name: { fi: 'Australianpuusaniainen (tarkistettavana)', sv: 'Australisk trädormbunke (under granskning)', en: 'Rough tree fern' },
    fact: {
      fi: 'Puumainen saniainen, joka voi kasvaa yli kymmenen metrin korkuiseksi. Kasvaa Australian sademetsissä.',
      sv: 'En trädlik ormbunke som kan bli över tio meter hög. Växer i Australiens regnskogar.',
      en: 'A tree-like fern that can grow over ten metres tall. It grows in Australian rainforests.',
    },
    photo: {
      file: 'images/rough-tree-fern.webp',
      credit: 'Amanda Grobe, CC BY-SA 2.5',
      source: 'File:Blendys garden inferno ag.jpg',
    },
  },
  {
    id: 'pink-mulla-mulla',
    latin: 'Ptilotus exaltatus',
    kind: 'flower',
    name: { fi: 'Mulla-mulla (tarkistettavana)', sv: 'Mulla-mulla (under granskning)', en: 'Pink mulla-mulla' },
    fact: {
      fi: 'Aavikkokasvi, jonka vaaleanpunaiset kukinnot ovat pörröisiä kuin pullonharjat.',
      sv: 'En ökenväxt med rosa blomställningar som är ludna som flaskborstar.',
      en: 'A desert plant with pink flower heads as fluffy as bottle brushes.',
    },
    photo: {
      file: 'images/pink-mulla-mulla.webp',
      credit: 'graph by d3j4vu, CC BY 3.0',
      source: 'File:Ptilotus-exaltatus.jpg',
    },
  },
  {
    id: 'manuka',
    latin: 'Leptospermum scoparium',
    kind: 'tree',
    name: { fi: 'Ruusumyrtti', sv: 'Manuka (under granskning)', en: 'Manuka' },
    fact: {
      fi: 'Pensas tai pieni puu, jolla on pienet valkoiset kukat. Mehiläiset tekevät sen medestä manukahunajaa.',
      sv: 'En buske eller ett litet träd med små vita blommor. Bin gör manukahonung av dess nektar.',
      en: 'A shrub or small tree with small white flowers. Bees make manuka honey from its nectar.',
    },
    photo: {
      file: 'images/manuka.webp',
      credit: 'Bjankuloski06, CC BY 4.0',
      source: 'File:Mānuka flowers and foliage - Hooton Reserve, Auckland.jpg',
    },
  },
  {
    id: 'yellow-anemone',
    latin: 'Anemone ranunculoides',
    kind: 'flower',
    name: { fi: 'Keltavuokko', sv: 'Gulsippa', en: 'Yellow anemone' },
    fact: {
      fi: 'Valkovuokon keltainen sukulainen, joka kukkii keväällä lehdoissa.',
      sv: 'Vitsippans gula släkting, som blommar i lundar på våren.',
      en: 'The yellow relative of the wood anemone, flowering in leafy woods in spring.',
    },
    photo: {
      file: 'images/yellow-anemone.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 4.0',
      source: 'File:Anemone ranunculoides sl7.jpg',
    },
  },
  {
    id: 'globeflower',
    latin: 'Trollius europaeus',
    kind: 'flower',
    name: { fi: 'Kullero', sv: 'Smörbollar', en: 'Globeflower' },
    fact: {
      fi: 'Pallomainen keltainen kukka, jonka terälehdet pysyvät melkein suljettuina. Kasvaa kosteilla niityillä.',
      sv: 'En klotformad gul blomma vars kronblad är nästan slutna. Växer på fuktiga ängar.',
      en: 'A ball-shaped yellow flower whose petals stay almost closed. It grows in damp meadows.',
    },
    photo: {
      file: 'images/globeflower.webp',
      credit: 'Uoaei1, CC BY-SA 4.0',
      source: 'File:Trollius europaeus Spechtensee 02.JPG',
    },
  },
  {
    id: 'marsh-cinquefoil',
    latin: 'Comarum palustre',
    kind: 'flower',
    name: { fi: 'Suokurjenjalka', sv: 'Kråkklöver', en: 'Marsh cinquefoil' },
    fact: {
      fi: 'Tähtimäinen tummanpunainen kukka soilla ja rannoilla.',
      sv: 'En stjärnformad mörkröd blomma på myrar och stränder.',
      en: 'A star-shaped dark red flower of bogs and shores.',
    },
    photo: {
      file: 'images/marsh-cinquefoil.webp',
      credit: 'Frank Vassen from Brussels, Belgium, CC BY 2.0',
      source: 'File:Comarum palustre (51278137776).jpg',
    },
  },
  {
    id: 'water-avens',
    latin: 'Geum rivale',
    kind: 'flower',
    name: { fi: 'Ojakellukka', sv: 'Humleblomster', en: 'Water avens' },
    fact: {
      fi: 'Nuokkuva kukka, jonka verhiö on punaruskea ja terälehdet vaaleanpunertavat. Kasvaa kosteilla paikoilla.',
      sv: 'En nickande blomma med rödbrunt foder och ljusrosa kronblad. Växer på fuktiga ställen.',
      en: 'A nodding flower with a red-brown calyx and pinkish petals. It grows in damp places.',
    },
    photo: {
      file: 'images/water-avens.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:(MHNT) Geum rivale - flower and bottoms.jpg',
    },
  },
  {
    id: 'swedish-whitebeam',
    latin: 'Sorbus intermedia',
    kind: 'tree',
    name: { fi: 'Ruotsinpihlaja', sv: 'Oxel', en: 'Swedish whitebeam' },
    fact: {
      fi: 'Pihlajan sukulainen, jonka lehdet ovat liuskaiset ja alta harmaankarvaiset. Yleinen puisto- ja katupuu.',
      sv: 'En släkting till rönnen med flikiga blad som är gråludna på undersidan. Vanligt park- och gatuträd.',
      en: 'A relative of the rowan with lobed leaves that are grey and hairy underneath. A common park and street tree.',
    },
    photo: {
      file: 'images/swedish-whitebeam.webp',
      credit: 'Afanasovich, CC BY-SA 4.0',
      source: 'File:Sorbus intermedia Peterburg.jpg',
    },
  },
  {
    id: 'death-cap',
    latin: 'Amanita phalloides',
    kind: 'fungus',
    name: { fi: 'Kavalakärpässieni', sv: 'Lömsk flugsvamp', en: 'Death cap' },
    fact: {
      fi: 'Maailman myrkyllisin sieni, jonka lakki on vihertävä ja jalan tyvessä on tuppi. Yksikin sieni voi tappaa.',
      sv: 'Världens giftigaste svamp, med grönaktig hatt och en strumpa vid fotens bas. En enda svamp kan döda.',
      en: 'The world\'s most poisonous mushroom, with a greenish cap and a sac at the base of its stem. A single one can kill.',
    },
    photo: {
      file: 'images/death-cap.webp',
      credit: 'Archenzo, CC BY-SA 3.0',
      source: 'File:Amanita phalloides 1.JPG',
    },
  },
  {
    id: 'blusher',
    latin: 'Amanita rubescens',
    kind: 'fungus',
    name: { fi: 'Rusokärpässieni', sv: 'Rodnande flugsvamp', en: 'Blusher' },
    fact: {
      fi: 'Ruskea kärpässieni, jonka malto punastuu kosketuksesta. Muistuttaa vaarallisesti myrkyllisiä lajeja.',
      sv: 'En brun flugsvamp vars kött rodnar när man rör vid det. Liknar farligt giftiga arter.',
      en: 'A brown amanita whose flesh turns pink when touched. It looks dangerously like poisonous species.',
    },
    photo: {
      file: 'images/blusher.webp',
      credit: 'Archenzo, CC BY-SA 3.0',
      source: 'File:Amanita rubescens.JPG',
    },
  },
  {
    id: 'grey-veiled-amanita',
    latin: 'Amanita porphyria',
    kind: 'fungus',
    name: { fi: 'Kangaskärpässieni', sv: 'Mörkringad flugsvamp', en: 'Grey-veiled amanita' },
    fact: {
      fi: 'Harmaanruskea kärpässieni, jonka jalassa on harmaa rengas. Haisee raa\'alta perunalta ja on myrkyllinen.',
      sv: 'En gråbrun flugsvamp med grå ring på foten. Luktar rå potatis och är giftig.',
      en: 'A grey-brown amanita with a grey ring on its stem. It smells of raw potato and is poisonous.',
    },
    photo: {
      file: 'images/grey-veiled-amanita.webp',
      credit: 'Matej Frančeškin, CC BY 4.0',
      source: 'File:Amanita porphyria 341977950.jpg',
    },
  },
  {
    id: 'sickener',
    latin: 'Russula emetica',
    kind: 'fungus',
    name: { fi: 'Tulipunahapero', sv: 'Giftkremla', en: 'Sickener' },
    fact: {
      fi: 'Kirkkaanpunainen hapero, jolla on valkoiset heltat ja jalka. Erittäin kirpeä ja aiheuttaa oksentelua.',
      sv: 'En klarröd kremla med vita skivor och fot. Mycket skarp och orsakar kräkningar.',
      en: 'A bright red brittlegill with white gills and stem. Very hot-tasting, it causes vomiting.',
    },
    photo: {
      file: 'images/sickener.webp',
      credit: 'Ak ccm, CC BY-SA 3.0',
      source: 'File:Russula emetica 117475.jpg',
    },
  },
  {
    id: 'yellow-swamp-brittlegill',
    latin: 'Russula claroflava',
    kind: 'fungus',
    name: { fi: 'Keltahapero', sv: 'Gulkremla', en: 'Yellow swamp brittlegill' },
    fact: {
      fi: 'Kirkkaankeltainen hapero kosteissa koivikoissa. Hyvä ruokasieni, jonka malto harmaantuu.',
      sv: 'En klargul kremla i fuktiga björkskogar. En god matsvamp vars kött grånar.',
      en: 'A bright yellow brittlegill of damp birch woods. A good edible whose flesh turns grey.',
    },
    photo: {
      file: 'images/yellow-swamp-brittlegill.webp',
      credit: 'Luridiformis at en.wikipedia, CC BY 3.0',
      source: 'File:Russula claroflava trio.jpg',
    },
  },
  {
    id: 'hintapink-brittlegill',
    latin: 'Russula paludosa',
    kind: 'fungus',
    name: { fi: 'Isohapero', sv: 'Storkremla', en: 'Hintapink brittlegill' },
    fact: {
      fi: 'Iso, punalakkinen hapero, jonka jalka on usein punertava. Yleinen ruokasieni kangasmetsissä.',
      sv: 'En stor rödhattad kremla med ofta rödaktig fot. En vanlig matsvamp i barrskog.',
      en: 'A large red-capped brittlegill, often with a pinkish stem. A common edible in pine forests.',
    },
    photo: {
      file: 'images/hintapink-brittlegill.webp',
      credit: 'Jerzy Opioła, CC BY-SA 3.0',
      source: 'File:Russula paludosa T13.jpg',
    },
  },
  {
    id: 'false-saffron-milkcap',
    latin: 'Lactarius deterrimus',
    kind: 'fungus',
    name: { fi: 'Kuusenleppärousku', sv: 'Blodriska', en: 'False saffron milkcap' },
    fact: {
      fi: 'Oranssi rousku, josta tihkuu porkkananväristä maitiaisnestettä. Haavat muuttuvat vihreiksi.',
      sv: 'En orange riska som läcker morotsfärgad mjölksaft. Skadorna blir gröna.',
      en: 'An orange milkcap that oozes carrot-coloured milk. Bruises turn green.',
    },
    photo: {
      file: 'images/false-saffron-milkcap.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Lactarius-deterrimus-Fichten-Reizker.jpg',
    },
  },
  {
    id: 'larch-bolete',
    latin: 'Suillus grevillei',
    kind: 'fungus',
    name: { fi: 'Lehtikuusentatti', sv: 'Lärksopp', en: 'Larch bolete' },
    fact: {
      fi: 'Kirkkaankeltainen, limainen tatti, joka kasvaa vain lehtikuusen alla.',
      sv: 'En klargul, slemmig sopp som bara växer under lärk.',
      en: 'A bright yellow, slimy bolete that grows only under larch trees.',
    },
    photo: {
      file: 'images/larch-bolete.webp',
      credit: 'Dezidor, CC BY-SA 2.5',
      source: 'File:Suillus grevillei.jpg',
    },
  },
  {
    id: 'bay-bolete',
    latin: 'Imleria badia',
    kind: 'fungus',
    name: { fi: 'Ruskotatti', sv: 'Brunsopp', en: 'Bay bolete' },
    fact: {
      fi: 'Kastanjanruskea tatti, jonka keltainen pillistö sinertyy painettaessa. Hyvä ruokasieni.',
      sv: 'En kastanjebrun sopp vars gula porer blånar vid tryck. En god matsvamp.',
      en: 'A chestnut-brown bolete whose yellow pores turn blue when pressed. A good edible.',
    },
    photo: {
      file: 'images/bay-bolete.webp',
      credit: 'Patrick Reijnders, CC BY-SA 3.0',
      source: 'File:Kastanjeboleet.JPG',
    },
  },
  {
    id: 'bitter-bolete',
    latin: 'Tylopilus felleus',
    kind: 'fungus',
    name: { fi: 'Sappitatti', sv: 'Gallsopp', en: 'Bitter bolete' },
    fact: {
      fi: 'Herkkutatin näköinen, mutta pillistö on vaaleanpunainen ja maku hyvin karvas. Yksi pilaa koko ruoan.',
      sv: 'Liknar Karl Johan men har rosa porer och mycket besk smak. En enda förstör hela maträtten.',
      en: 'Looks like a cep but has pink pores and a very bitter taste. One can ruin a whole meal.',
    },
    photo: {
      file: 'images/bitter-bolete.webp',
      credit: 'bernd gliwa, CC BY-SA 2.5',
      source: 'File:Tylopilus felleus 060914d.jpg',
    },
  },
  {
    id: 'sulphur-tuft',
    latin: 'Hypholoma fasciculare',
    kind: 'fungus',
    name: { fi: 'Kitkerälahokka', sv: 'Svavelgul slöjskivling', en: 'Sulphur tuft' },
    fact: {
      fi: 'Rikinkeltainen sieni, joka kasvaa tiheinä ryppäinä kannoilla. Myrkyllinen ja karvas.',
      sv: 'En svavelgul svamp som växer i täta tuvor på stubbar. Giftig och besk.',
      en: 'A sulphur-yellow mushroom that grows in dense clumps on stumps. Poisonous and bitter.',
    },
    photo: {
      file: 'images/sulphur-tuft.webp',
      credit: 'Jörg Hempel, CC BY-SA 2.0 de',
      source: 'File:Hypholoma fasciculare LC0091.jpg',
    },
  },
  {
    id: 'oyster-mushroom',
    latin: 'Pleurotus ostreatus',
    kind: 'fungus',
    name: { fi: 'Osterivinokas', sv: 'Ostronmussling', en: 'Oyster mushroom' },
    fact: {
      fi: 'Osterin muotoinen harmaa sieni, joka kasvaa lehtipuiden rungoilla. Sitä myös viljellään.',
      sv: 'En ostronformad grå svamp som växer på lövträdsstammar. Den odlas också.',
      en: 'An oyster-shaped grey mushroom that grows on broadleaf trunks. It is also farmed.',
    },
    photo: {
      file: 'images/oyster-mushroom.webp',
      credit: 'voir ci-dessous / see below, CC BY 3.0',
      source: 'File:Pleurotus ostreatus JPG7.jpg',
    },
  },
  {
    id: 'beefsteak-fungus',
    latin: 'Fistulina hepatica',
    kind: 'fungus',
    name: { fi: 'Häränkieli', sv: 'Oxtungssvamp', en: 'Beefsteak fungus' },
    fact: {
      fi: 'Punainen kääpä, joka näyttää ja tuntuu raa\'alta lihalta. Siitä tihkuu punaista nestettä.',
      sv: 'En röd ticka som ser ut och känns som rått kött. Den läcker röd vätska.',
      en: 'A red bracket fungus that looks and feels like raw meat. It oozes a red juice.',
    },
    photo: {
      file: 'images/beefsteak-fungus.webp',
      credit: 'Kateryna Danylenko, CC BY 4.0',
      source: 'File:Fistulina hepatica - їстівний гриб, що має легкий кислий смак, бо присутні дубильні речовини.jpg',
    },
  },
  {
    id: 'birch-polypore',
    latin: 'Fomitopsis betulina',
    kind: 'fungus',
    name: { fi: 'Pökkelökääpä', sv: 'Björkticka', en: 'Birch polypore' },
    fact: {
      fi: 'Valkoinen kääpä, joka kasvaa vain kuolleilla koivuilla. Ötzi-jäämies kantoi sitä mukanaan.',
      sv: 'En vit ticka som bara växer på döda björkar. Ismannen Ötzi bar den med sig.',
      en: 'A white bracket fungus that grows only on dead birches. Ötzi the Iceman carried it with him.',
    },
    photo: {
      file: 'images/birch-polypore.webp',
      credit: 'Dominicus Johannes Bergsma, CC BY-SA 4.0',
      source: 'File:Berkenzwam (Piptoporus betulinus) (d.j.b.) 02.jpg',
    },
  },
  {
    id: 'red-belted-conk',
    latin: 'Fomitopsis pinicola',
    kind: 'fungus',
    name: { fi: 'Kantokääpä', sv: 'Klibbticka', en: 'Red-belted conk' },
    fact: {
      fi: 'Kova kääpä, jonka reunassa on oranssinpunainen vyö. Lahottaa havupuiden kantoja.',
      sv: 'En hård ticka med ett orangerött band längs kanten. Bryter ner barrträdsstubbar.',
      en: 'A hard bracket fungus with an orange-red band along its edge. It rots conifer stumps.',
    },
    photo: {
      file: 'images/red-belted-conk.webp',
      credit: 'Sandstein, CC BY-SA 3.0',
      source: 'File:Fomitopsis pinicola 109142.jpg',
    },
  },
  {
    id: 'chaga',
    latin: 'Inonotus obliquus',
    kind: 'fungus',
    name: { fi: 'Pakurikääpä', sv: 'Sprängticka', en: 'Chaga' },
    fact: {
      fi: 'Musta, hiiltyneen näköinen kasvannainen koivun kyljessä. Siitä keitetään pakuriteetä.',
      sv: 'En svart, förkolnad utväxt på björkstammen. Den används till chagate.',
      en: 'A black, burnt-looking growth on birch trunks. It is used to make chaga tea.',
    },
    photo: {
      file: 'images/chaga.webp',
      credit: 'Tocekas, CC BY-SA 3.0',
      source: 'File:Inonotus obliquus.jpg',
    },
  },
  {
    id: 'artists-bracket',
    latin: 'Ganoderma applanatum',
    kind: 'fungus',
    name: { fi: 'Lattakääpä', sv: 'Platticka', en: 'Artist\'s bracket' },
    fact: {
      fi: 'Iso, litteä kääpä, jonka valkoiseen alapintaan voi piirtää. Piirros jää pysyväksi ruskeaksi kuvaksi.',
      sv: 'En stor, platt ticka vars vita undersida man kan rita på. Teckningen blir en bestående brun bild.',
      en: 'A large, flat bracket fungus whose white underside can be drawn on. The drawing stays as a brown picture.',
    },
    photo: {
      file: 'images/artists-bracket.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Ganoderma applanatum 2010 G1.jpg',
    },
  },
  {
    id: 'clouded-funnel',
    latin: 'Clitocybe nebularis',
    kind: 'fungus',
    name: { fi: 'Härmämalikka', sv: 'Pudrad trattskivling', en: 'Clouded funnel' },
    fact: {
      fi: 'Iso harmaa sieni, joka kasvaa syksyllä noidanrenkaina. Myrkyllinen monille ihmisille.',
      sv: 'En stor grå svamp som växer i häxringar på hösten. Giftig för många människor.',
      en: 'A large grey mushroom that grows in fairy rings in autumn. It makes many people ill.',
    },
    photo: {
      file: 'images/clouded-funnel.webp',
      credit: 'Dominicus Johannes Bergsma, CC BY-SA 4.0',
      source: 'File:Nevelzwam (nebularis) tussen afgevallen beukenblad (d.j.b.) 01.jpg',
    },
  },
  {
    id: 'yellow-knight',
    latin: 'Tricholoma equestre',
    kind: 'fungus',
    name: { fi: 'Kangaskeltavalmuska', sv: 'Riddarmusseron', en: 'Yellow knight' },
    fact: {
      fi: 'Keltainen sieni hiekkaisista männiköistä. Ennen ruokasieni, nyt tiedetään myrkylliseksi.',
      sv: 'En gul svamp från sandiga tallskogar. Förr en matsvamp, numera känd som giftig.',
      en: 'A yellow mushroom of sandy pine woods. Once eaten, it is now known to be poisonous.',
    },
    photo: {
      file: 'images/yellow-knight.webp',
      credit: 'E rulez, CC BY-SA 3.0',
      source: 'File:Tricholoma equestre.jpg',
    },
  },
  {
    id: 'scarlet-elf-cup',
    latin: 'Sarcoscypha austriaca',
    kind: 'fungus',
    name: { fi: 'Punamaljakas', sv: 'Scharlakansskål', en: 'Scarlet elf cup' },
    fact: {
      fi: 'Kirkkaanpunainen maljamainen sieni, joka kasvaa varhain keväällä maahan pudonneilla oksilla.',
      sv: 'En klarröd skålformad svamp som växer på nedfallna grenar tidigt på våren.',
      en: 'A bright red, cup-shaped fungus that grows on fallen branches in early spring.',
    },
    photo: {
      file: 'images/scarlet-elf-cup.webp',
      credit: 'Sasata, CC BY-SA 3.0',
      source: 'File:Sarcoscypha austriaca 81949.jpg',
    },
  },
  {
    id: 'orange-peel-fungus',
    latin: 'Aleuria aurantia',
    kind: 'fungus',
    name: { fi: 'Oranssimaljakas', sv: 'Mönjeskål', en: 'Orange peel fungus' },
    fact: {
      fi: 'Oranssi maljamainen sieni, joka näyttää maahan pudonneelta appelsiininkuorelta.',
      sv: 'En orange skålformad svamp som ser ut som ett apelsinskal på marken.',
      en: 'An orange, cup-shaped fungus that looks like a piece of orange peel on the ground.',
    },
    photo: {
      file: 'images/orange-peel-fungus.webp',
      credit: 'The High Fin Sperm Whale, CC BY-SA 3.0',
      source: 'File:Aleuria aurantia (Orange Peel Fungus).JPG',
    },
  },
  {
    id: 'bleeding-tooth-fungus',
    latin: 'Hydnellum peckii',
    kind: 'fungus',
    name: { fi: 'Karvasorakas', sv: 'Skarp dropptaggsvamp', en: 'Bleeding tooth fungus' },
    fact: {
      fi: 'Valkoinen sieni, josta tihkuu verenpunaisia pisaroita. Lakin alla on piikkejä heltojen sijaan.',
      sv: 'En vit svamp som läcker blodröda droppar. Under hatten finns taggar i stället för skivor.',
      en: 'A white fungus that oozes blood-red drops. It has spines under its cap instead of gills.',
    },
    photo: {
      file: 'images/bleeding-tooth-fungus.webp',
      credit: 'Bernypisa, CC BY-SA 3.0',
      source: 'File:Hydnellum peckii2.jpg',
    },
  },
  {
    id: 'cauliflower-fungus',
    latin: 'Sparassis crispa',
    kind: 'fungus',
    name: { fi: 'Kurttusieni', sv: 'Blomkålssvamp', en: 'Cauliflower fungus' },
    fact: {
      fi: 'Iso, kiharainen ja kermanvärinen sieni männyn tyvellä. Näyttää kukkakaalilta tai sienelliseltä aivolta.',
      sv: 'En stor, krusig och gräddfärgad svamp vid tallens fot. Ser ut som en blomkål.',
      en: 'A large, curly, cream-coloured fungus at the foot of pines. It looks like a cauliflower.',
    },
    photo: {
      file: 'images/cauliflower-fungus.webp',
      credit: 'Gerda Arendt, CC BY-SA 4.0',
      source: 'File:Cauliflower fungus, Ehrenbach.jpg',
    },
  },
  {
    id: 'gypsy-mushroom',
    latin: 'Cortinarius caperatus',
    kind: 'fungus',
    name: { fi: 'Kehnäsieni', sv: 'Rimskivling', en: 'Gypsy mushroom' },
    fact: {
      fi: 'Kellanruskea sieni, jonka lakki on kuin huurteen peitossa. Hyvä ruokasieni kangasmetsistä.',
      sv: 'En gulbrun svamp vars hatt ser frostig ut. En god matsvamp från barrskogen.',
      en: 'A yellow-brown mushroom whose cap looks frosted. A good edible from pine forests.',
    },
    photo: {
      file: 'images/gypsy-mushroom.webp',
      credit: 'Strobilomyces, CC BY-SA 3.0',
      source: 'File:Rozites caperata 20100919w.JPG',
    },
  },
  {
    id: 'coral-tooth-fungus',
    latin: 'Hericium coralloides',
    kind: 'fungus',
    name: { fi: 'Koralliorakas', sv: 'Koralltaggsvamp', en: 'Coral tooth fungus' },
    fact: {
      fi: 'Valkoinen, korallimaisesti haarautuva sieni, jonka oksista roikkuu piikkejä. Kasvaa lahopuulla.',
      sv: 'En vit, korallikt grenad svamp med hängande taggar. Växer på död ved.',
      en: 'A white, coral-like branching fungus with hanging spines. It grows on dead wood.',
    },
    photo: {
      file: 'images/coral-tooth-fungus.webp',
      credit: 'Ak ccm, CC BY-SA 3.0',
      source: 'File:2009-09-25 Hericium coralloides (Scop.) Pers 58068 crop.jpg',
    },
  },
  {
    id: 'jelly-ear',
    latin: 'Auricularia auricula-judae',
    kind: 'fungus',
    name: { fi: 'Juudaksenkorva', sv: 'Judasöra', en: 'Jelly ear' },
    fact: {
      fi: 'Ruskea, hyytelömäinen sieni, joka muistuttaa korvaa. Kasvaa yleensä seljapensaalla.',
      sv: 'En brun, gelatinös svamp som liknar ett öra. Växer oftast på fläder.',
      en: 'A brown, jelly-like fungus shaped like an ear. It usually grows on elder.',
    },
    photo: {
      file: 'images/jelly-ear.webp',
      credit: 'Svdmolen, CC BY 2.5',
      source: 'File:Auricularia auricula-judae (xndr).jpg',
    },
  },
  {
    id: 'giant-puffball',
    latin: 'Calvatia gigantea',
    kind: 'fungus',
    name: { fi: 'Jättikuukunen', sv: 'Jätteröksvamp', en: 'Giant puffball' },
    fact: {
      fi: 'Valkoinen pallo, joka voi kasvaa jalkapalloa suuremmaksi. Siinä voi olla biljoonia itiöitä.',
      sv: 'Ett vitt klot som kan bli större än en fotboll. Det kan innehålla biljoner sporer.',
      en: 'A white ball that can grow bigger than a football. It can hold trillions of spores.',
    },
    photo: {
      file: 'images/giant-puffball.webp',
      credit: 'Sulfur, CC BY-SA 3.0',
      source: 'File:Giant Puffball.jpg',
    },
  },
  {
    id: 'yellow-brain',
    latin: 'Tremella mesenterica',
    kind: 'fungus',
    name: { fi: 'Keltahytykkä', sv: 'Gullkrös', en: 'Yellow brain' },
    fact: {
      fi: 'Kirkkaankeltainen, aivojen näköinen hyytelösieni lehtipuiden oksilla. Kuivuessaan se kutistuu.',
      sv: 'En klargul, hjärnliknande gelésvamp på lövträdsgrenar. Den krymper när den torkar.',
      en: 'A bright yellow, brain-like jelly fungus on broadleaf branches. It shrivels when it dries.',
    },
    photo: {
      file: 'images/yellow-brain.webp',
      credit: 'J. Carmichael, public domain',
      source: 'File:Tremella mesenterica branch.JPG',
    },
  },
  {
    id: 'ghost-fungus',
    latin: 'Omphalotus nidiformis',
    kind: 'fungus',
    name: { fi: 'Haamusieni (tarkistettavana)', sv: 'Spöksvamp (under granskning)', en: 'Ghost fungus' },
    fact: {
      fi: 'Valkoinen sieni, joka hehkuu pimeässä vihertävää valoa. Kasvaa eukalyptusten tyvillä.',
      sv: 'En vit svamp som lyser grönaktigt i mörker. Växer vid eukalyptusträdens fot.',
      en: 'A white mushroom that glows green in the dark. It grows at the foot of eucalyptus trees.',
    },
    photo: {
      file: 'images/ghost-fungus.webp',
      credit: 'Cas Liber, CC BY-SA 2.5',
      source: 'File:Omphalotus nidiformis Binnamittalong 2 email.jpg',
    },
  },
  {
    id: 'devils-fingers',
    latin: 'Clathrus archeri',
    kind: 'fungus',
    name: { fi: 'Mustekalasieni (tarkistettavana)', sv: 'Bläckfisksvamp', en: 'Devil\'s fingers' },
    fact: {
      fi: 'Punainen sieni, joka kuoriutuu munasta mustekalan lonkeroiden näköisenä. Haisee mädäntyneeltä lihalta.',
      sv: 'En röd svamp som kläcks ur ett ägg och liknar bläckfiskarmar. Luktar ruttet kött.',
      en: 'A red fungus that hatches from an egg and looks like octopus arms. It smells of rotting meat.',
    },
    photo: {
      file: 'images/devils-fingers.webp',
      credit: 'Oilys, CC BY-SA 3.0',
      source: 'File:Tintenfischpilz 1a.JPG',
    },
  },
  {
    id: 'lions-mane',
    latin: 'Hericium erinaceus',
    kind: 'fungus',
    name: { fi: 'Leijonanharjasieni (tarkistettavana)', sv: 'Igelkottaggsvamp', en: 'Lion\'s mane' },
    fact: {
      fi: 'Valkoinen sieni, josta roikkuu pitkiä piikkejä kuin leijonan harja. Kasvaa lehtipuiden rungoilla.',
      sv: 'En vit svamp med långa hängande taggar som en lejonman. Växer på lövträdsstammar.',
      en: 'A white fungus with long hanging spines like a lion\'s mane. It grows on broadleaf trunks.',
    },
    photo: {
      file: 'images/lions-mane.webp',
      credit: 'Lebrac, CC BY-SA 3.0',
      source: 'File:Igelstachelbart Nov 06.jpg',
    },
  },
  {
    id: 'cinnabar-chanterelle',
    latin: 'Cantharellus cinnabarinus',
    kind: 'fungus',
    name: { fi: 'Punakantarelli (tarkistettavana)', sv: 'Cinnoberkantarell (under granskning)', en: 'Cinnabar chanterelle' },
    fact: {
      fi: 'Pieni punaoranssi kantarelli Pohjois-Amerikan itäosista. Hyvä ruokasieni.',
      sv: 'En liten rödorange kantarell från östra Nordamerika. En god matsvamp.',
      en: 'A small red-orange chanterelle from eastern North America. A good edible.',
    },
    photo: {
      file: 'images/cinnabar-chanterelle.webp',
      credit: 'Eric Smith (esmith), CC BY-SA 3.0',
      source: 'File:Cantharellus cinnabarinus 93293.jpg',
    },
  },
];
