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
  {
    id: 'wild-chicory',
    latin: 'Cichorium intybus',
    kind: 'flower',
    name: { fi: 'Sikuri', sv: 'Cikoria', en: 'Common chicory' },
    fact: {
      fi: 'Tienvarsien kasvi, jolla on taivaansiniset kukat. Kukat avautuvat aamulla ja sulkeutuvat usein iltapäivällä.',
      sv: 'En vägkantsväxt med himmelsblå blommor. De öppnar sig på morgonen och sluts ofta på eftermiddagen.',
      en: 'A roadside plant with sky-blue flowers. They open in the morning and often close in the afternoon.',
    },
    photo: {
      file: 'images/wild-chicory.webp',
      credit: 'Zeynel Cebeci, CC BY-SA 4.0',
      source: 'File:Cichorium intybus - Chicory 02.jpg',
    },
  },
  {
    id: 'common-tansy',
    latin: 'Tanacetum vulgare',
    kind: 'flower',
    name: { fi: 'Pietaryrtti', sv: 'Renfana', en: 'Common tansy' },
    fact: {
      fi: 'Voimakkaasti tuoksuva kasvi, jolla on keltaisia nappimaisia kukintoja. Kasvi on myrkyllinen.',
      sv: 'En starkt doftande växt med gula, knappliknande blomkorgar. Växten är giftig.',
      en: 'A strong-smelling plant with yellow, button-like flower heads. The plant is poisonous.',
    },
    photo: {
      file: 'images/common-tansy.webp',
      credit: 'Rosser1954 Roger Griffith, public domain',
      source: 'File:Close up of Tanacetum vulgare flower head.JPG',
    },
  },
  {
    id: 'viper-bugloss',
    latin: 'Echium vulgare',
    kind: 'flower',
    name: { fi: 'Kyläneidonkieli', sv: 'Blåeld', en: 'Viper\'s bugloss' },
    fact: {
      fi: 'Karvainen kasvi, jonka vaaleanpunaiset nuput avautuvat kirkkaansinisiksi kukiksi. Kimalaisten suosikki.',
      sv: 'En sträv, hårig växt vars rosa knoppar slår ut till klarblå blommor. En favorit hos humlor.',
      en: 'A bristly plant whose pink buds open into bright blue flowers. It is a favourite of bumblebees.',
    },
    photo: {
      file: 'images/viper-bugloss.webp',
      credit: 'Emily Kloosterman, CC BY 2.5',
      source: 'File:Echium vulgare.JPG',
    },
  },
  {
    id: 'common-st-johns-wort',
    latin: 'Hypericum perforatum',
    kind: 'flower',
    name: { fi: 'Mäkikuisma', sv: 'Johannesört', en: 'Common St John\'s wort' },
    fact: {
      fi: 'Keltakukkainen niittykasvi. Lehdissä on läpikuultavia pisteitä, jotka näkyvät valoa vasten.',
      sv: 'En gulblommig ängsväxt. Bladen har genomskinliga prickar som syns mot ljuset.',
      en: 'A yellow-flowered meadow plant. Its leaves have translucent dots that show against the light.',
    },
    photo: {
      file: 'images/common-st-johns-wort.webp',
      credit: 'Humoyun Mehridinov, CC BY-SA 4.0',
      source: 'File:(Hypericum perforatum) St. John\'s wort.jpg',
    },
  },
  {
    id: 'white-clover',
    latin: 'Trifolium repens',
    kind: 'flower',
    name: { fi: 'Valkoapila', sv: 'Vitklöver', en: 'White clover' },
    fact: {
      fi: 'Nurmikoiden matala apila, jolla on valkoiset kukinnot ja usein vaalea kuvio lehdissä. Varsi juurtuu maata pitkin.',
      sv: 'En låg klöver i gräsmattor med vita blomhuvuden och ofta ett ljust mönster på bladen. Stjälken kryper och slår rot.',
      en: 'A low clover of lawns with white flower heads and often a pale mark on its leaves. Its stems creep and take root.',
    },
    photo: {
      file: 'images/white-clover.webp',
      credit: 'Vinayaraj, CC BY-SA 4.0',
      source: 'File:Trifolium repens - white clover on way from Govindghat to Gangria at Valley of Flowers National Park - during LGFC - VOF 2019 (1).jpg',
    },
  },
  {
    id: 'lesser-celandine',
    latin: 'Ficaria verna',
    kind: 'flower',
    name: { fi: 'Mukulaleinikki', sv: 'Svalört', en: 'Lesser celandine' },
    fact: {
      fi: 'Kiiltävän keltakukkainen kevätkasvi, jolla on herttamaiset lehdet. Kuihtuu pian kukinnan jälkeen.',
      sv: 'En vårväxt med glänsande gula blommor och hjärtformade blad. Vissnar ner strax efter blomningen.',
      en: 'A spring plant with glossy yellow flowers and heart-shaped leaves. It withers soon after flowering.',
    },
    photo: {
      file: 'images/lesser-celandine.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20150324Ficaria verna4.jpg',
    },
  },
  {
    id: 'common-snowdrop',
    latin: 'Galanthus nivalis',
    kind: 'flower',
    name: { fi: 'Puistolumikello', sv: 'Snödroppe', en: 'Common snowdrop' },
    fact: {
      fi: 'Yksi kevään ensimmäisistä kukista. Valkoinen nuokkuva kukka, jonka sisemmissä kehälehdissä on vihreä laikku.',
      sv: 'En av vårens första blommor. En vit, hängande blomma med en grön fläck på de inre kalkbladen.',
      en: 'One of the first flowers of spring. A white, nodding flower with a green mark on the inner petals.',
    },
    photo: {
      file: 'images/common-snowdrop.webp',
      credit: 'Tim Green, CC BY 2.0',
      source: 'File:Snowdrops in Lothersdale Churchyard.jpg',
    },
  },
  {
    id: 'meadowsweet',
    latin: 'Filipendula ulmaria',
    kind: 'flower',
    name: { fi: 'Mesiangervo', sv: 'Älggräs', en: 'Meadowsweet' },
    fact: {
      fi: 'Kosteiden niittyjen korkea kasvi, jolla on kermanvalkoinen, tuoksuva kukinto.',
      sv: 'En hög växt på fuktiga ängar med gräddvit, doftande blomställning.',
      en: 'A tall plant of damp meadows with creamy white, scented flower clusters.',
    },
    photo: {
      file: 'images/meadowsweet.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20140618Filipendula ulmaria.jpg',
    },
  },
  {
    id: 'bird-vetch',
    latin: 'Vicia cracca',
    kind: 'flower',
    name: { fi: 'Hiirenvirna', sv: 'Kråkvicker', en: 'Bird vetch' },
    fact: {
      fi: 'Kärhillään kiipeävä niittykasvi, jolla on tiheä, toispuolinen sinivioletti kukinto.',
      sv: 'En ängsväxt som klättrar med klängen och har en tät, ensidig blåviolett blomklase.',
      en: 'A meadow plant that climbs with tendrils and has dense, one-sided clusters of blue-violet flowers.',
    },
    photo: {
      file: 'images/bird-vetch.webp',
      credit: 'Øyvind Holmstad, CC BY-SA 4.0',
      source: 'File:63 Grytheng-foto 02.jpg',
    },
  },
  {
    id: 'ragged-robin',
    latin: 'Silene flos-cuculi',
    kind: 'flower',
    name: { fi: 'Niittykäenkukka', sv: 'Gökblomster', en: 'Ragged robin' },
    fact: {
      fi: 'Kosteiden niittyjen kukka, jonka vaaleanpunaiset terälehdet ovat repaleisesti liuskoittuneet.',
      sv: 'En blomma på fuktiga ängar med rosa, trasigt flikiga kronblad.',
      en: 'A flower of damp meadows with pink petals cut into ragged strips.',
    },
    photo: {
      file: 'images/ragged-robin.webp',
      credit: 'Peter O\'Connor aka anemoneprojectors from Stevenage, United Kingdom, CC BY-SA 2.0',
      source: 'File:Ragged-robin (Silene flos-cuculi) (9247342696).jpg',
    },
  },
  {
    id: 'red-campion',
    latin: 'Silene dioica',
    kind: 'flower',
    name: { fi: 'Puna-ailakki', sv: 'Rödblära', en: 'Red campion' },
    fact: {
      fi: 'Lehtojen karvainen kasvi, jolla on viisi punaista, syvään lovettua terälehteä.',
      sv: 'En hårig växt i lundar med fem rödrosa, djupt kluvna kronblad.',
      en: 'A hairy plant of woodland with five rosy-red, deeply notched petals.',
    },
    photo: {
      file: 'images/red-campion.webp',
      credit: 'Øyvind Holmstad, CC BY-SA 4.0',
      source: 'File:20-05-24 Silene dioica PermaLiv Grythengen Stabbursjordet.jpg',
    },
  },
  {
    id: 'common-butterwort',
    latin: 'Pinguicula vulgaris',
    kind: 'flower',
    name: { fi: 'Siniyökönlehti', sv: 'Tätört', en: 'Common butterwort' },
    fact: {
      fi: 'Lihansyöjäkasvi, jolla on violetti kukka. Tahmeat, kellanvihreät lehdet pyydystävät pikkuhyönteisiä.',
      sv: 'En köttätande växt med violett blomma. De klibbiga gulgröna bladen fångar små insekter.',
      en: 'A carnivorous plant with a violet flower. Its sticky yellow-green leaves trap tiny insects.',
    },
    photo: {
      file: 'images/common-butterwort.webp',
      credit: 'xulescu_g, CC BY-SA 2.0',
      source: 'File:Pinguicula vulgaris (29068100938).jpg',
    },
  },
  {
    id: 'grass-of-parnassus',
    latin: 'Parnassia palustris',
    kind: 'flower',
    name: { fi: 'Vilukko', sv: 'Slåtterblomma', en: 'Grass of Parnassus' },
    fact: {
      fi: 'Kosteiden paikkojen loppukesän kukka: viisi valkoista, suonikasta terälehteä ja yksi lehti varrella.',
      sv: 'En sensommarblomma på fuktig mark: fem vita, ådrade kronblad och ett ensamt blad på stjälken.',
      en: 'A late-summer flower of wet places: five white, veined petals and a single leaf on the stem.',
    },
    photo: {
      file: 'images/grass-of-parnassus.webp',
      credit: 'Hans Hillewaert, CC BY-SA 3.0',
      source: 'File:Parnassia palustris (flowers).jpg',
    },
  },
  {
    id: 'bog-rosemary',
    latin: 'Andromeda polifolia',
    kind: 'flower',
    name: { fi: 'Suokukka', sv: 'Rosling', en: 'Bog rosemary' },
    fact: {
      fi: 'Soiden matala varpu, jolla on vaaleanpunaiset kellomaiset kukat ja kapeat lehdet. Kasvi on myrkyllinen.',
      sv: 'Ett lågt ris på myrar med rosa, klocklika blommor och smala blad. Växten är giftig.',
      en: 'A low shrub of bogs with pink, bell-shaped flowers and narrow leaves. The plant is poisonous.',
    },
    photo: {
      file: 'images/bog-rosemary.webp',
      credit: 'Pmau, CC BY-SA 3.0',
      source: 'File:Andromeda polifolia - Seigne des Barbouillons.jpg',
    },
  },
  {
    id: 'bearberry',
    latin: 'Arctostaphylos uva-ursi',
    kind: 'berry',
    name: { fi: 'Sianpuolukka', sv: 'Mjölon', en: 'Bearberry' },
    fact: {
      fi: 'Maata pitkin rönsyilevä varpu, jolla on nahkeat lehdet ja punaiset, jauhoiset marjat. Muistuttaa puolukkaa.',
      sv: 'Ett krypande ris med läderartade blad och röda, mjöliga bär. Liknar lingon.',
      en: 'A creeping shrub with leathery leaves and red, mealy berries. It resembles the lingonberry.',
    },
    photo: {
      file: 'images/bearberry.webp',
      credit: 'Walter Siegmund, CC BY 2.5',
      source: 'File:Arctostaphylos uva-ursi 25924.JPG',
    },
  },
  {
    id: 'bog-bilberry',
    latin: 'Vaccinium uliginosum',
    kind: 'berry',
    name: { fi: 'Juolukka', sv: 'Odon', en: 'Bog bilberry' },
    fact: {
      fi: 'Soiden varpu, jolla on sinivihreät lehdet. Marjat muistuttavat mustikkaa, mutta sisältä ne ovat vaaleita.',
      sv: 'Ett ris på myrar med blågröna blad. Bären liknar blåbär men är ljusa inuti.',
      en: 'A shrub of bogs with blue-green leaves. The berries look like bilberries but are pale inside.',
    },
    photo: {
      file: 'images/bog-bilberry.webp',
      credit: 'David Gaya, CC BY-SA 2.5',
      source: 'File:Vaccinium uliginosum fruit.jpg',
    },
  },
  {
    id: 'cow-parsley',
    latin: 'Anthriscus sylvestris',
    kind: 'flower',
    name: { fi: 'Koiranputki', sv: 'Hundkäx', en: 'Cow parsley' },
    fact: {
      fi: 'Alkukesän yleinen tienvarsikasvi, jolla on valkoiset sarjakukinnot. Voi sekoittaa erittäin myrkyllisiin sukulaisiinsa.',
      sv: 'En vanlig vägkantsväxt på försommaren med vita blomflockar. Kan förväxlas med mycket giftiga släktingar.',
      en: 'A common early-summer roadside plant with white flower umbels. It can be confused with very poisonous relatives.',
    },
    photo: {
      file: 'images/cow-parsley.webp',
      credit: 'Acabashi, CC BY-SA 4.0',
      source: 'File:River Ching footpath 10, Cow parsley Anthriscus sylvestris, South Chingford, London, England.jpg',
    },
  },
  {
    id: 'sea-pea',
    latin: 'Lathyrus japonicus',
    kind: 'flower',
    name: { fi: 'Merinätkelmä', sv: 'Strandvial', en: 'Sea pea' },
    fact: {
      fi: 'Hiekkarantojen suikertava kasvi, jolla on sinipunaiset hernemäiset kukat. Siemenet kestävät kellumista merivedessä.',
      sv: 'En krypande växt på sandstränder med rödblå, ärtlika blommor. Fröna tål att flyta i havsvatten.',
      en: 'A creeping plant of sandy shores with purple, pea-like flowers. Its seeds survive floating in sea water.',
    },
    photo: {
      file: 'images/sea-pea.webp',
      credit: 'Dlanglois, CC BY-SA 3.0',
      source: 'File:Lathyrus japonicus 1.jpg',
    },
  },
  {
    id: 'calypso',
    latin: 'Calypso bulbosa',
    kind: 'flower',
    name: { fi: 'Neidonkenkä', sv: 'Norna', en: 'Calypso orchid' },
    fact: {
      fi: 'Pieni kevätorkidea, jolla on yksi vaaleanpunainen, tohvelimainen kukka ja yksi lehti. Harvinainen.',
      sv: 'En liten vårorkidé med en enda rosa, toffellik blomma och ett enda blad. Sällsynt.',
      en: 'A small spring orchid with a single pink, slipper-like flower and a single leaf. It is rare.',
    },
    photo: {
      file: 'images/calypso.webp',
      credit: 'brewbooks from near Seattle, USA, CC BY-SA 2.0',
      source: 'File:Calypso bulbosa ((Fairy slipper orchid) - Flickr - brewbooks (1).jpg',
    },
  },
  {
    id: 'field-horsetail',
    latin: 'Equisetum arvense',
    name: { fi: 'Peltokorte', sv: 'Åkerfräken', en: 'Field horsetail' },
    fact: {
      fi: 'Muinaisten korrekasvien sukulainen. Keväällä nousevat ruskeat itiöversot, sitten vihreät, kuusimaiset versot.',
      sv: 'En släkting till urtidens fräkenväxter. På våren kommer bruna sporskott, sedan gröna, granlika skott.',
      en: 'A relative of ancient horsetails. Brown spore shoots appear in spring, followed by green shoots like tiny spruces.',
    },
    photo: {
      file: 'images/field-horsetail.webp',
      credit: 'botany08, CC BY 4.0',
      source: 'File:Equisetum arvense 126536963.jpg',
    },
  },
  {
    id: 'wild-rose',
    latin: 'Rosa majalis',
    kind: 'flower',
    name: { fi: 'Metsäruusu', sv: 'Kanelros', en: 'Cinnamon rose' },
    fact: {
      fi: 'Vaaleanpunakukkainen luonnonruusu, jonka punertavissa oksissa on parittaisia piikkejä.',
      sv: 'En vildros med rosa blommor och parvisa taggar på de rödaktiga grenarna.',
      en: 'A wild rose with pink flowers and paired thorns on its reddish stems.',
    },
    photo: {
      file: 'images/wild-rose.webp',
      credit: 'Alain BIGOU, CC BY-SA 2.0 fr',
      source: 'File:Rosa majalis plant (01).jpg',
    },
  },
  {
    id: 'european-hornbeam',
    latin: 'Carpinus betulus',
    kind: 'tree',
    name: { fi: 'Euroopanvalkopyökki', sv: 'Avenbok', en: 'European hornbeam' },
    fact: {
      fi: 'Lehtipuu, jolla on sileä harmaa, uurteinen runko ja sahalaitaiset lehdet. Siemenen kyljessä on kolmiliuskainen siipi.',
      sv: 'Ett lövträd med slät, grå och fårad stam och sågtandade blad. Fröet har en treflikig vinge.',
      en: 'A broadleaf tree with a smooth, grey, fluted trunk and toothed leaves. Its seed has a three-lobed wing.',
    },
    photo: {
      file: 'images/european-hornbeam.webp',
      credit: 'Willow, CC BY 2.5',
      source: 'File:Carpinus betulus - Hunsrück 001.jpg',
    },
  },
  {
    id: 'douglas-fir',
    latin: 'Pseudotsuga menziesii',
    kind: 'tree',
    name: { fi: 'Douglaskuusi', sv: 'Douglasgran', en: 'Douglas fir' },
    fact: {
      fi: 'Yksi maailman korkeimmista puista. Kävyn suomujen välistä pilkistää kolmihaaraisia suojussuomuja.',
      sv: 'Ett av världens högsta träd. Mellan kottens fjäll sticker det ut treuddiga täckfjäll.',
      en: 'One of the tallest trees in the world. Three-pointed bracts stick out between the scales of its cones.',
    },
    photo: {
      file: 'images/douglas-fir.webp',
      credit: 'Andrey Zharkikh from Salt Lake City, USA, CC BY 2.0',
      source: 'File:Pseudotsuga menziesii subsp glauca, Logan Canyon, Utah 2016-07-09 DSC05161.jpg',
    },
  },
  {
    id: 'common-milkweed',
    latin: 'Asclepias syriaca',
    kind: 'flower',
    name: { fi: 'Mesisilkkiyrtti', sv: 'Sidenört', en: 'Common milkweed' },
    fact: {
      fi: 'Suurilehtinen kasvi, jolla on tuoksuvat vaaleanpunaiset kukkapallot. Monarkkiperhosen toukkien ravintokasvi.',
      sv: 'En storbladig växt med doftande rosa blomklot. Värdväxt för monarkfjärilens larver.',
      en: 'A large-leaved plant with scented balls of pink flowers. It is a food plant for monarch caterpillars.',
    },
    photo: {
      file: 'images/common-milkweed.webp',
      credit: 'Famartin, CC BY-SA 4.0',
      source: 'File:2026-06-01 12 01 36 Common Milkweed blooming along the edge of the forest along Scenic Drive in the Mountainview section of Ewing Township, Mercer County, New Jersey.jpg',
    },
  },
  {
    id: 'skunk-cabbage',
    latin: 'Symplocarpus foetidus',
    kind: 'flower',
    name: { fi: 'Suohaisuhuppu', sv: 'Björnkalla', en: 'Eastern skunk cabbage' },
    fact: {
      fi: 'Haiseva kosteikkokasvi, jonka punaruskea kukinto tuottaa lämpöä ja voi sulattaa lumen ympäriltään.',
      sv: 'En illaluktande våtmarksväxt vars rödbruna blomställning alstrar värme och kan smälta snön omkring sig.',
      en: 'A smelly wetland plant whose reddish-brown flower head makes heat and can melt the snow around it.',
    },
    photo: {
      file: 'images/skunk-cabbage.webp',
      credit: 'Judy Gallagher, CC BY 2.0',
      source: 'File:Eastern Skunk Cabbage - Symplocarpus foetidus, Julie Metz Wetlands, Woodbridge, Virginia - 13238665785.jpg',
    },
  },
  {
    id: 'bunchberry',
    latin: 'Cornus canadensis',
    kind: 'berry',
    name: { fi: 'Kanadanruohokanukka', sv: 'Amerikanskt hönsbär', en: 'Canadian bunchberry' },
    fact: {
      fi: 'Matala metsäkasvi, jolla on neljä valkoista kukkaa ympäröivää suojuslehteä ja punaisia marjoja tertussa.',
      sv: 'En låg skogsväxt med fyra vita högblad runt blommorna och röda bär i klase.',
      en: 'A low forest plant with four white bracts around its flowers and clusters of red berries.',
    },
    photo: {
      file: 'images/bunchberry.webp',
      credit: 'Sharon Mollerus, CC BY 2.0',
      source: 'File:Cloud Bay Boardwalk Trail, Pigeon River, Ontario (14764985370).jpg',
    },
  },
  {
    id: 'moreton-bay-fig',
    latin: 'Ficus macrophylla',
    kind: 'tree',
    name: { fi: 'Moretoninlahdenviikuna', sv: 'Magnoliafikus', en: 'Moreton Bay fig' },
    unverified: ['fi'],
    fact: {
      fi: 'Valtava viikunapuu, jolla on seinämäiset tukijuuret. Alkaa usein kasvaa toisen puun latvassa.',
      sv: 'Ett väldigt fikonträd med vägglika stödrötter. Börjar ofta växa uppe i ett annat träd.',
      en: 'A huge fig tree with wall-like buttress roots. It often starts life high up in another tree.',
    },
    photo: {
      file: 'images/moreton-bay-fig.webp',
      credit: 'User DO\'Neil on en.wikipedia, CC BY-SA 3.0',
      source: 'File:Moretonbayfigfrom1850.JPG',
    },
  },
  {
    id: 'bunya-pine',
    latin: 'Araucaria bidwillii',
    kind: 'tree',
    name: { fi: 'Queenslandinaraukaria', sv: 'Bunyaaraukaria', en: 'Bunya pine' },
    unverified: ['sv'],
    fact: {
      fi: 'Kupolilatvainen havupuu, jonka kävyt voivat painaa jopa kymmenen kiloa. Siemenet ovat syötäviä.',
      sv: 'Ett barrträd med kupolformad krona vars kottar kan väga upp till tio kilo. Fröna är ätliga.',
      en: 'A dome-crowned conifer whose cones can weigh up to ten kilos. Its seeds are edible.',
    },
    photo: {
      file: 'images/bunya-pine.webp',
      credit: 'John Robert McPherson, CC BY-SA 4.0',
      source: 'File:Araucaria bidwillii in Auraucarian notophyll vine forest Bunya Mountains National Park Queensland 1980s IMG 0081.jpg',
    },
  },
  {
    id: 'blue-gum',
    latin: 'Eucalyptus globulus',
    kind: 'tree',
    name: { fi: 'Kuume-eukalyptus', sv: 'Feberträd', en: 'Tasmanian blue gum' },
    fact: {
      fi: 'Korkea eukalyptus, jonka sileä kuori irtoaa pitkinä suikaleina. Nuoret lehdet ovat sinertäviä.',
      sv: 'En hög eukalyptus vars släta bark lossnar i långa remsor. De unga bladen är blåaktiga.',
      en: 'A tall eucalyptus whose smooth bark peels in long strips. Its young leaves are bluish.',
    },
    photo: {
      file: 'images/blue-gum.webp',
      credit: 'John Tann from Sydney, Australia, CC BY 2.0',
      source: 'File:Gippsland Blue Gum (6280838477).jpg',
    },
  },
  {
    id: 'panthercap',
    latin: 'Amanita pantherina',
    kind: 'fungus',
    name: { fi: 'Pantterikärpässieni', sv: 'Panterflugsvamp', en: 'Panthercap' },
    fact: {
      fi: 'Ruskea kärpässieni, jonka lakissa on puhtaanvalkoisia laikkuja. Erittäin myrkyllinen.',
      sv: 'En brun flugsvamp med rent vita fläckar på hatten. Mycket giftig.',
      en: 'A brown amanita with pure white patches on its cap. It is very poisonous.',
    },
    photo: {
      file: 'images/panthercap.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Amanita pantherina 2013 G1.jpg',
    },
  },
  {
    id: 'tawny-grisette',
    latin: 'Amanita fulva',
    kind: 'fungus',
    name: { fi: 'Ruostekärpässieni', sv: 'Brun kamskivling', en: 'Tawny grisette' },
    fact: {
      fi: 'Oranssinruskea sieni, jonka lakin reuna on uurteinen. Jalassa ei ole rengasta, mutta tyvessä on tuppi.',
      sv: 'En orangebrun svamp med fårad hattkant. Foten saknar ring men har en strumpa vid basen.',
      en: 'An orange-brown mushroom with a grooved cap edge. The stem has no ring but has a sac at the base.',
    },
    photo: {
      file: 'images/tawny-grisette.webp',
      credit: 'DidierFy, CC BY-SA 4.0',
      source: 'File:Amanita fulva 08.2025 (4).jpg',
    },
  },
  {
    id: 'woolly-milkcap',
    latin: 'Lactarius torminosus',
    kind: 'fungus',
    name: { fi: 'Karvarousku', sv: 'Skäggriska', en: 'Woolly milkcap' },
    fact: {
      fi: 'Vaaleanpunertava rousku, jonka lakin reuna on karvainen. Maitiaisneste on polttavan kirpeää. Raakana myrkyllinen.',
      sv: 'En ljusrosa riska med luden hattkant. Mjölksaften är brännande skarp. Giftig som rå.',
      en: 'A pinkish milkcap with a shaggy cap edge. Its milky juice is burning hot. It is poisonous raw.',
    },
    photo: {
      file: 'images/woolly-milkcap.webp',
      credit: 'Aleksandar Đukić, CC BY-SA 4.0',
      source: 'File:Lactarius torminosus 7.jpg',
    },
  },
  {
    id: 'ugly-milkcap',
    latin: 'Lactarius necator',
    kind: 'fungus',
    name: { fi: 'Mustarousku', sv: 'Svartriska', en: 'Ugly milkcap' },
    fact: {
      fi: 'Tumman oliivinvihreä tai lähes musta rousku koivujen ja kuusten alla. Maitiaisneste on valkoista ja kirpeää.',
      sv: 'En mörkt olivgrön eller nästan svart riska under björk och gran. Mjölksaften är vit och skarp.',
      en: 'A dark olive-green to almost black milkcap found under birch and spruce. Its milky juice is white and hot.',
    },
    photo: {
      file: 'images/ugly-milkcap.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Lactarius turpis 2010 G1.jpg',
    },
  },
  {
    id: 'wood-blewit',
    latin: 'Lepista nuda',
    kind: 'fungus',
    name: { fi: 'Sinivalmuska', sv: 'Blåmusseron', en: 'Wood blewit' },
    fact: {
      fi: 'Syksyn myöhäinen sieni, jonka heltat ja jalka ovat sinivioletit. Lakki ruskistuu vanhetessaan.',
      sv: 'En sen höstsvamp med blålila skivor och fot. Hatten blir brunare med åldern.',
      en: 'A late-autumn mushroom with violet-blue gills and stem. Its cap turns browner with age.',
    },
    photo: {
      file: 'images/wood-blewit.webp',
      credit: 'FNeill, CC BY-SA 3.0',
      source: 'File:Clitocybe Nuda, AKA Lepista Nuda, AKA Wood Blewit.jpg',
    },
  },
  {
    id: 'field-mushroom',
    latin: 'Agaricus campestris',
    kind: 'fungus',
    name: { fi: 'Nurmiherkkusieni', sv: 'Ängschampinjon', en: 'Field mushroom' },
    fact: {
      fi: 'Niittyjen valkolakkinen herkkusieni. Heltat ovat ensin vaaleanpunaiset ja muuttuvat tummanruskeiksi.',
      sv: 'En vithattad champinjon på ängar. Skivorna är först rosa och blir sedan mörkbruna.',
      en: 'A white-capped mushroom of meadows. Its gills are pink at first and turn dark brown.',
    },
    photo: {
      file: 'images/field-mushroom.webp',
      credit: 'Alan Rockefeller, CC BY-SA 3.0',
      source: 'File:Agaricus campestris.jpg',
    },
  },
  {
    id: 'common-inkcap',
    latin: 'Coprinopsis atramentaria',
    kind: 'fungus',
    name: { fi: 'Harmaamustesieni', sv: 'Grå bläcksvamp', en: 'Common inkcap' },
    fact: {
      fi: 'Harmaa, kellomainen sieni, joka valuu mustaksi musteeksi. Aiheuttaa myrkytyksen alkoholin kanssa.',
      sv: 'En grå, klockformad svamp som flyter ut till svart bläck. Ger förgiftning tillsammans med alkohol.',
      en: 'A grey, bell-shaped mushroom that dissolves into black ink. It causes poisoning if eaten with alcohol.',
    },
    photo: {
      file: 'images/common-inkcap.webp',
      credit: 'Bernard Spragg. NZ from Christchurch, New Zealand, CC0',
      source: 'File:Common ink cap. (Coprinopsis atramentaria) (33701911040).jpg',
    },
  },
  {
    id: 'scarlet-waxcap',
    latin: 'Hygrocybe coccinea',
    kind: 'fungus',
    name: { fi: 'Punavahakas', sv: 'Blodvaxskivling', en: 'Scarlet waxcap' },
    fact: {
      fi: 'Vanhojen niittyjen pieni, kirkkaanpunainen sieni, jolla on paksut, vahamaiset heltat.',
      sv: 'En liten klarröd svamp i gamla ängsmarker med tjocka, vaxartade skivor.',
      en: 'A small, bright red mushroom of old grassland with thick, waxy gills.',
    },
    photo: {
      file: 'images/scarlet-waxcap.webp',
      credit: 'Alan Rockefeller, Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Hygrocybe coccinea mo38986.jpg',
    },
  },
  {
    id: 'amethyst-deceiver',
    latin: 'Laccaria amethystina',
    kind: 'fungus',
    name: { fi: 'Lehtolohisieni', sv: 'Ametistskivling', en: 'Amethyst deceiver' },
    fact: {
      fi: 'Pieni, kokonaan violetti lehtimetsän sieni. Väri haalistuu sienen kuivuessa.',
      sv: 'En liten helt violett svamp i lövskog. Färgen bleknar när svampen torkar.',
      en: 'A small mushroom of broadleaf woods that is violet all over. The colour fades as it dries.',
    },
    photo: {
      file: 'images/amethyst-deceiver.webp',
      credit: 'Luridiformis at en.wikipedia, CC BY 3.0',
      source: 'File:Laccaria amethystina 2.jpg',
    },
  },
  {
    id: 'common-stinkhorn',
    latin: 'Phallus impudicus',
    kind: 'fungus',
    name: { fi: 'Haisusieni', sv: 'Stinksvamp', en: 'Common stinkhorn' },
    fact: {
      fi: 'Nousee munamaisesta alusta nopeasti pystyyn. Haiseva, vihreänmusta lima houkuttelee kärpäsiä levittämään itiöitä.',
      sv: 'Skjuter snabbt upp ur ett äggliknande stadium. Det illaluktande, grönsvarta slemmet lockar flugor som sprider sporerna.',
      en: 'It shoots up quickly from an egg-like stage. Its foul-smelling, greenish-black slime attracts flies that spread the spores.',
    },
    photo: {
      file: 'images/common-stinkhorn.webp',
      credit: 'Federmaus, CC BY-SA 4.0',
      source: 'File:Männlein im Walde.jpg',
    },
  },
  {
    id: 'iceland-moss',
    latin: 'Cetraria islandica',
    name: { fi: 'Isohirvenjäkälä', sv: 'Islandslav', en: 'Iceland moss' },
    fact: {
      fi: 'Kangasmetsien ruskea jäkälä, jonka litteiden liuskojen reunoilla on pieniä piikkejä. Käytetty ennen hätäravintona.',
      sv: 'En brun lav på hedmark med platta flikar som har små taggar längs kanterna. Användes förr som nödföda.',
      en: 'A brown lichen of heaths with flat lobes fringed by tiny spines. It was once eaten in times of famine.',
    },
    photo: {
      file: 'images/iceland-moss.webp',
      credit: 'Björn S..., CC BY-SA 2.0',
      source: 'File:Iceland moss - Cetraria islandica (30657503808).jpg',
    },
  },
  {
    id: 'common-orange-lichen',
    latin: 'Xanthoria parietina',
    name: { fi: 'Haavankeltajäkälä', sv: 'Vägglav', en: 'Common orange lichen' },
    fact: {
      fi: 'Kirkkaan keltaoranssi jäkälä puiden rungoilla, seinillä ja rantakivillä. Varjossa se jää vihertäväksi.',
      sv: 'En klart gulorange lav på trädstammar, väggar och strandstenar. I skugga blir den grönaktig.',
      en: 'A bright yellow-orange lichen on tree trunks, walls and shore rocks. In shade it stays greenish.',
    },
    photo: {
      file: 'images/common-orange-lichen.webp',
      credit: 'Uoaei1, CC BY-SA 4.0',
      source: 'File:Xanthoria parietina 02.JPG',
    },
  },
  {
    id: 'wolf-lichen',
    latin: 'Letharia vulpina',
    name: { fi: 'Keltatakkujäkälä', sv: 'Varglav', en: 'Wolf lichen' },
    fact: {
      fi: 'Kirkkaan kellanvihreä, tuuhea jäkälä kuolleilla puilla. Myrkyllinen: sillä myrkytettiin ennen susia.',
      sv: 'En klart gulgrön, buskig lav på döda träd. Giftig: den användes förr för att förgifta vargar.',
      en: 'A bright yellow-green, bushy lichen on dead trees. It is poisonous and was once used to poison wolves.',
    },
    photo: {
      file: 'images/wolf-lichen.webp',
      credit: 'Jason Hollinger, CC BY-SA 3.0',
      source: 'File:Letharia vulpina JHollinger crop.jpg',
    },
  },
  {
    id: 'greater-burdock',
    latin: 'Arctium lappa',
    kind: 'flower',
    name: { fi: 'Isotakiainen', sv: 'Stor kardborre', en: 'Greater burdock' },
    fact: {
      fi: 'Suurilehtinen kasvi, jonka mykeröiden koukut tarttuvat vaatteisiin ja turkkiin. Tarranauhan keksijä sai ideansa takiaisista.',
      sv: 'En storbladig växt vars krokiga blomkorgar fastnar i kläder och päls. Kardborrar gav idén till kardborrbandet.',
      en: 'A large-leaved plant whose hooked flower heads cling to clothes and fur. Burdock burs inspired the hook-and-loop fastener.',
    },
    photo: {
      file: 'images/greater-burdock.webp',
      credit: 'Pethan, CC BY-SA 3.0',
      source: 'File:Arctium lappa02.jpg',
    },
  },
  {
    id: 'sessile-oak',
    latin: 'Quercus petraea',
    kind: 'tree',
    name: { fi: 'Talvitammi', sv: 'Bergek', en: 'Sessile oak' },
    fact: {
      fi: 'Tammi, jonka terhot ovat lähes perättömiä ja lehdet pitkäruotisia. Kasvaa kuivilla kallioisilla paikoilla.',
      sv: 'En ek vars ekollon nästan saknar skaft men vars blad har långa skaft. Växer på torr, bergig mark.',
      en: 'An oak with almost stalkless acorns and long-stalked leaves. It grows on dry, rocky ground.',
    },
    photo: {
      file: 'images/sessile-oak.webp',
      credit: 'Nikanos, CC BY-SA 2.5',
      source: 'File:Quercus petraea 02.jpg',
    },
  },
  {
    id: 'european-larch',
    latin: 'Larix decidua',
    kind: 'tree',
    name: { fi: 'Euroopanlehtikuusi', sv: 'Lärk', en: 'European larch' },
    fact: {
      fi: 'Havupuu, joka pudottaa neulasensa syksyllä. Neulaset ovat pehmeitä ja kasvavat tupsuina.',
      sv: 'Ett barrträd som fäller barren på hösten. Barren är mjuka och sitter i knippen.',
      en: 'A conifer that sheds its needles in autumn. The needles are soft and grow in tufts.',
    },
    photo: {
      file: 'images/european-larch.webp',
      credit: 'Sciadopitys from UK, CC BY-SA 2.0',
      source: 'File:Larix decidua Aletschwald.jpg',
    },
  },
  {
    id: 'mountain-laurel',
    latin: 'Kalmia latifolia',
    kind: 'flower',
    name: { fi: 'Leveälehtikalmia', sv: 'Bredbladig kalmia', en: 'Mountain laurel' },
    fact: {
      fi: 'Ikivihreä pensas, jonka vaaleanpunaiset kukat ovat kulhomaisia. Kasvi on myrkyllinen. Pennsylvanian osavaltiokukka.',
      sv: 'En städsegrön buske med rosa, skålformade blommor. Växten är giftig. Pennsylvanias delstatsblomma.',
      en: 'An evergreen shrub with pink, bowl-shaped flowers. The plant is poisonous. The state flower of Pennsylvania.',
    },
    photo: {
      file: 'images/mountain-laurel.webp',
      credit: 'Qwert1234, CC BY-SA 3.0',
      source: 'File:Kalmia latifolia Japan.JPG',
    },
  },
  {
    id: 'common-daisy',
    latin: 'Bellis perennis',
    kind: 'flower',
    name: { fi: 'Kaunokainen', sv: 'Tusensköna', en: 'Common daisy' },
    fact: {
      fi: 'Nurmikoiden pieni kukka, jolla on keltainen keskus ja valkoiset, usein punakärkiset laitakukat. Sulkeutuu yöksi.',
      sv: 'En liten gräsmatteblomma med gul mitt och vita, ofta rödspetsade strålblommor. Stänger sig på natten.',
      en: 'A small lawn flower with a yellow centre and white, often pink-tipped rays. It closes at night.',
    },
    photo: {
      file: 'images/common-daisy.webp',
      credit: 'André Karwath aka Aka, CC BY-SA 2.5',
      source: 'File:Bellis perennis white (aka).jpg',
    },
  },
  {
    id: 'scentless-mayweed',
    latin: 'Tripleurospermum inodorum',
    kind: 'flower',
    name: { fi: 'Peltosaunio', sv: 'Baldersbrå', en: 'Scentless mayweed' },
    fact: {
      fi: 'Peltojen ja pihojen päivänkakkaran näköinen kasvi, mutta lehdet ovat ohuina liuskoina. Lähes tuoksuton.',
      sv: 'Liknar prästkragen men bladen är delade i trådsmala flikar. Växer på åkrar och gårdar och är nästan doftlös.',
      en: 'It looks like an oxeye daisy, but its leaves are cut into threads. It grows in fields and yards and has almost no scent.',
    },
    photo: {
      file: 'images/scentless-mayweed.webp',
      credit: 'Thomas Skyt, CC BY 2.0',
      source: 'File:Tripleurospermum Perforatum.jpg',
    },
  },
  {
    id: 'pineapple-weed',
    latin: 'Matricaria discoidea',
    kind: 'flower',
    name: { fi: 'Pihasaunio', sv: 'Gatkamomill', en: 'Pineapple weed' },
    fact: {
      fi: 'Tallattujen pihojen matala kasvi, jonka vihreänkeltaisista kukista puuttuvat valkoiset laidat. Tuoksuu murskattuna ananakselta.',
      sv: 'En låg växt på trampad mark vars gulgröna blomkorgar saknar vita strålblommor. Doftar ananas när den krossas.',
      en: 'A low plant of trampled ground whose greenish-yellow flower heads have no white rays. It smells of pineapple when crushed.',
    },
    photo: {
      file: 'images/pineapple-weed.webp',
      credit: 'Krzysztof Ziarnek, CC BY-SA 3.0',
      source: 'File:Chamomilla suaveolens kz.jpg',
    },
  },
  {
    id: 'creeping-thistle',
    latin: 'Cirsium arvense',
    kind: 'flower',
    name: { fi: 'Pelto-ohdake', sv: 'Åkertistel', en: 'Creeping thistle' },
    fact: {
      fi: 'Piikikäs peltojen rikkakasvi, jolla on vaaleanvioletit, tuoksuvat mykeröt. Leviää sitkeillä juurilla.',
      sv: 'Ett taggigt ogräs på åkrar med ljuslila, doftande blomkorgar. Sprider sig med sega rötter.',
      en: 'A spiny weed of fields with pale purple, scented flower heads. It spreads by tough roots.',
    },
    photo: {
      file: 'images/creeping-thistle.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20200701Cirsium arvense1.jpg',
    },
  },
  {
    id: 'marsh-thistle',
    latin: 'Cirsium palustre',
    kind: 'flower',
    name: { fi: 'Suo-ohdake', sv: 'Kärrtistel', en: 'Marsh thistle' },
    fact: {
      fi: 'Kosteiden paikkojen korkea ohdake, jonka varsi on ylös asti piikkinen. Kukinnot ovat tummanpunaisina ryhminä.',
      sv: 'En hög tistel på fuktig mark med taggig stjälk ända upp. Blomkorgarna sitter i mörkröda klungor.',
      en: 'A tall thistle of wet places with a stem spiny all the way up. Its flower heads form dark red-purple clusters.',
    },
    photo: {
      file: 'images/marsh-thistle.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Cirsium palustre inflorescence - Niitvälja.jpg',
    },
  },
  {
    id: 'melancholy-thistle',
    latin: 'Cirsium heterophyllum',
    kind: 'flower',
    name: { fi: 'Huopaohdake', sv: 'Brudborste', en: 'Melancholy thistle' },
    fact: {
      fi: 'Piikitön ohdake, jonka lehtien alapinta on valkohuopainen. Yleensä yksi suuri punavioletti mykerö.',
      sv: 'En tistel utan stickande taggar, med vitluddig bladundersida. Oftast en enda stor rödviolett blomkorg.',
      en: 'A thistle without prickles, with white-felted leaf undersides. It usually has a single large purple flower head.',
    },
    photo: {
      file: 'images/melancholy-thistle.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Bombus pascuorum - Bombus bohemicus - Cirsium heterophyllum - Keila.jpg',
    },
  },
  {
    id: 'brown-knapweed',
    latin: 'Centaurea jacea',
    kind: 'flower',
    name: { fi: 'Ahdekaunokki', sv: 'Rödklint', en: 'Brown knapweed' },
    fact: {
      fi: 'Niittykasvi, jolla on punavioletit mykeröt ja niiden alla ruskeat, repaleiset suojuslehdet.',
      sv: 'En ängsväxt med rödvioletta blomkorgar och bruna, fransiga holkfjäll under dem.',
      en: 'A meadow plant with purple flower heads and brown, ragged-edged bracts below them.',
    },
    photo: {
      file: 'images/brown-knapweed.webp',
      credit: 'cheloVechek / talk, CC BY-SA 4.0',
      source: 'File:Centaurée jacée.JPG',
    },
  },
  {
    id: 'mouse-ear-hawkweed',
    latin: 'Pilosella officinarum',
    kind: 'flower',
    name: { fi: 'Huopakeltano', sv: 'Gråfibbla', en: 'Mouse-ear hawkweed' },
    fact: {
      fi: 'Matala, rönsyilevä keltakukkainen kasvi. Lehdissä on pitkiä karvoja ja alapinta on valkohuopainen.',
      sv: 'En låg gulblommig växt med revor. Bladen har långa hår och vitluddig undersida.',
      en: 'A low, creeping plant with yellow flowers. Its leaves have long hairs and white-felted undersides.',
    },
    photo: {
      file: 'images/mouse-ear-hawkweed.webp',
      credit: 'TeunSpaans, CC BY-SA 3.0',
      source: 'File:Hieracium pilosella plant.jpg',
    },
  },
  {
    id: 'mountain-arnica',
    latin: 'Arnica montana',
    kind: 'flower',
    name: { fi: 'Etelänarnikki', sv: 'Slåttergubbe', en: 'Mountain arnica' },
    fact: {
      fi: 'Oranssinkeltakukkainen niittykasvi, jonka laitakukat ovat usein vähän epäjärjestyksessä. Harvinaistunut niittojen loputtua.',
      sv: 'En orangegul ängsblomma vars strålblommor ofta ser lite rufsiga ut. Har minskat när slåttern upphört.',
      en: 'A meadow plant with orange-yellow, slightly untidy flower heads. It has declined since haymaking ended.',
    },
    photo: {
      file: 'images/mountain-arnica.webp',
      credit: 'iNaturalist.org (Elias) (Elias), CC BY 4.0',
      source: 'File:Arnica montana L. 3343971462.jpg',
    },
  },
  {
    id: 'butterbur',
    latin: 'Petasites hybridus',
    kind: 'flower',
    name: { fi: 'Etelänruttojuuri', sv: 'Pestskråp', en: 'Common butterbur' },
    fact: {
      fi: 'Keväällä nousee punertava kukkatähkä, ja vasta sen jälkeen kasvavat valtavat, sateenvarjon kokoiset lehdet.',
      sv: 'På våren kommer en rödaktig blomklase, och först därefter växer de paraplystora bladen ut.',
      en: 'A pinkish flower spike rises in spring, and only then come the huge, umbrella-sized leaves.',
    },
    photo: {
      file: 'images/butterbur.webp',
      credit: 'TeunSpaans, CC BY-SA 3.0',
      source: 'File:Petasites hybridus closeup.jpg',
    },
  },
  {
    id: 'creeping-bellflower',
    latin: 'Campanula rapunculoides',
    kind: 'flower',
    name: { fi: 'Vuohenkello', sv: 'Knölklocka', en: 'Creeping bellflower' },
    fact: {
      fi: 'Sinivioletit kellokukat nuokkuvat pitkässä, toispuolisessa tertussa. Leviää puutarhoissa sitkeästi.',
      sv: 'Blåvioletta klockor hänger i en lång, ensidig klase. Sprider sig envist i trädgårdar.',
      en: 'Blue-violet bells hang in a long, one-sided spike. It spreads stubbornly in gardens.',
    },
    photo: {
      file: 'images/creeping-bellflower.webp',
      credit: 'D. Gordon E. Robertson, CC BY-SA 3.0',
      source: 'File:Creeping Bellflower, Ottawa.jpg',
    },
  },
  {
    id: 'peach-leaved-bellflower',
    latin: 'Campanula persicifolia',
    kind: 'flower',
    name: { fi: 'Kurjenkello', sv: 'Stor blåklocka', en: 'Peach-leaved bellflower' },
    fact: {
      fi: 'Suuret, avoimet siniset kellot suoran varren latvassa. Lehdet ovat kapeat.',
      sv: 'Stora, vida blå klockor i toppen av en rak stjälk. Bladen är smala.',
      en: 'Large, open blue bells at the top of a straight stem. Its leaves are narrow.',
    },
    photo: {
      file: 'images/peach-leaved-bellflower.webp',
      credit: 'Wilson44691, CC0',
      source: 'File:Campanula persicifolia Tehumardi Saaremaa.jpg',
    },
  },
  {
    id: 'clustered-bellflower',
    latin: 'Campanula glomerata',
    kind: 'flower',
    name: { fi: 'Peurankello', sv: 'Toppklocka', en: 'Clustered bellflower' },
    fact: {
      fi: 'Tummanvioletit kellokukat tiiviinä ryppäänä varren päässä.',
      sv: 'Mörkt blåvioletta klockor i en tät klunga i stjälkens topp.',
      en: 'Dark violet bells in a dense cluster at the top of the stem.',
    },
    photo: {
      file: 'images/clustered-bellflower.webp',
      credit: 'Netha Hussain, CC BY-SA 4.0',
      source: 'File:Campanula glomerata at Ludwika, Sweden.jpg',
    },
  },
  {
    id: 'spreading-bellflower',
    latin: 'Campanula patula',
    kind: 'flower',
    name: { fi: 'Harakankello', sv: 'Ängsklocka', en: 'Spreading bellflower' },
    fact: {
      fi: 'Niittyjen hento kellokukka, jonka vaaleanvioletit kukat ovat tähtimäisesti avoimia ja syväliuskaisia.',
      sv: 'En späd klocka på ängar med ljusvioletta, stjärnlikt öppna och djupt flikiga blommor.',
      en: 'A delicate meadow bellflower with pale violet, star-like, deeply lobed flowers.',
    },
    photo: {
      file: 'images/spreading-bellflower.webp',
      credit: 'Fornax, CC BY-SA 3.0',
      source: 'File:Campanula patula W.jpg',
    },
  },
  {
    id: 'field-scabious',
    latin: 'Knautia arvensis',
    kind: 'flower',
    name: { fi: 'Ketoruusuruoho', sv: 'Åkervädd', en: 'Field scabious' },
    fact: {
      fi: 'Karvainen niittykasvi, jolla on litteähköt sinipunaiset kukinnot. Perhosten ja mehiläisten suosikki.',
      sv: 'En hårig ängsväxt med platta blålila blomhuvuden. En favorit hos fjärilar och bin.',
      en: 'A hairy meadow plant with flattish lilac flower heads. It is a favourite of butterflies and bees.',
    },
    photo: {
      file: 'images/field-scabious.webp',
      credit: 'cheloVechek / talk, CC BY-SA 4.0',
      source: 'File:Knautie des champs (Belarus).jpg',
    },
  },
  {
    id: 'common-toadflax',
    latin: 'Linaria vulgaris',
    kind: 'flower',
    name: { fi: 'Kannusruoho', sv: 'Gulsporre', en: 'Common toadflax' },
    fact: {
      fi: 'Vaaleankeltaiset, kannukselliset kukat, joiden keskellä on oranssi täplä. Muistuttaa leijonankitaa.',
      sv: 'Ljusgula blommor med sporre och orange fläck i mitten. Liknar lejongap.',
      en: 'Pale yellow, spurred flowers with an orange spot in the middle. It resembles a snapdragon.',
    },
    photo: {
      file: 'images/common-toadflax.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20120922Linaria vulgaris2.jpg',
    },
  },
  {
    id: 'germander-speedwell',
    latin: 'Veronica chamaedrys',
    kind: 'flower',
    name: { fi: 'Nurmitädyke', sv: 'Teveronika', en: 'Germander speedwell' },
    fact: {
      fi: 'Kirkkaansiniset pienet kukat, joiden keskus on valkoinen. Varressa on kaksi karvariviä.',
      sv: 'Små klarblå blommor med vitt öga. Stjälken har två hårrader.',
      en: 'Small bright blue flowers with a white eye. The stem has two lines of hairs.',
    },
    photo: {
      file: 'images/germander-speedwell.webp',
      credit: 'Algirdas at Lithuanian Wikipedia, CC BY-SA 3.0',
      source: 'File:Veronica chamaedrys ziedas.JPG',
    },
  },
  {
    id: 'common-mullein',
    latin: 'Verbascum thapsus',
    kind: 'flower',
    name: { fi: 'Ukontulikukka', sv: 'Kungsljus', en: 'Common mullein' },
    fact: {
      fi: 'Jopa kahden metrin korkuinen kasvi, jolla on villavat lehdet ja pitkä keltainen kukkatähkä.',
      sv: 'En upp till två meter hög växt med ulliga blad och en lång gul blomstav.',
      en: 'A plant up to two metres tall with woolly leaves and a long yellow flower spike.',
    },
    photo: {
      file: 'images/common-mullein.webp',
      credit: '4028mdk09, CC BY-SA 3.0',
      source: 'File:Kleinblütige Königskerze.JPG',
    },
  },
  {
    id: 'yellow-rattle',
    latin: 'Rhinanthus minor',
    kind: 'flower',
    name: { fi: 'Pikkulaukku', sv: 'Ängsskallra', en: 'Yellow rattle' },
    fact: {
      fi: 'Puoliloinen, joka ottaa ravintoa heinien juurista. Kypsät siemenet kalisevat kodassa.',
      sv: 'En halvparasit som tar näring ur gräsens rötter. Mogna frön skallrar i kapseln.',
      en: 'A semi-parasite that draws food from grass roots. Its ripe seeds rattle in the capsule.',
    },
    photo: {
      file: 'images/yellow-rattle.webp',
      credit: 'Robert Flogaus-Faust, CC BY 4.0',
      source: 'File:Rhinanthus minor 2 RF.jpg',
    },
  },
  {
    id: 'wood-cow-wheat',
    latin: 'Melampyrum nemorosum',
    kind: 'flower',
    name: { fi: 'Lehtomaitikka', sv: 'Natt och dag', en: 'Wood cow-wheat' },
    fact: {
      fi: 'Keltaiset kukat ja niiden yllä siniviolettiset ylälehdet. Ruotsin nimi tarkoittaa yötä ja päivää.',
      sv: 'Gula blommor med blåvioletta högblad ovanför, som natt och dag.',
      en: 'Yellow flowers topped by blue-violet bracts. Its Swedish name means "night and day".',
    },
    photo: {
      file: 'images/wood-cow-wheat.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Melampyrum nemorosum - Keila.jpg',
    },
  },
  {
    id: 'self-heal',
    latin: 'Prunella vulgaris',
    kind: 'flower',
    name: { fi: 'Niittyhumala', sv: 'Brunört', en: 'Self-heal' },
    fact: {
      fi: 'Nurmikoiden ja polkujen matala kasvi, jonka siniviolettikukkainen tähkä on tiivis ja kulmikas.',
      sv: 'En låg växt i gräsmattor och på stigar med tätt, kantigt ax av blåvioletta blommor.',
      en: 'A low plant of lawns and paths with a dense, squarish head of violet flowers.',
    },
    photo: {
      file: 'images/self-heal.webp',
      credit: 'Karelj, CC BY-SA 3.0',
      source: 'File:Prunella vulgaris Prague 2011 1.jpg',
    },
  },
  {
    id: 'wild-marjoram',
    latin: 'Origanum vulgare',
    kind: 'flower',
    name: { fi: 'Mäkimeirami', sv: 'Kungsmynta', en: 'Wild marjoram' },
    fact: {
      fi: 'Tuoksuva, vaaleanpunakukkainen kasvi, tuttu mausteena nimellä oregano.',
      sv: 'En doftande växt med rosa blommor, känd som kryddan oregano.',
      en: 'A fragrant plant with pink flowers, well known as the herb oregano.',
    },
    photo: {
      file: 'images/wild-marjoram.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Origanum vulgare inflorescence - Keila.jpg',
    },
  },
  {
    id: 'corn-mint',
    latin: 'Mentha arvensis',
    kind: 'flower',
    name: { fi: 'Rantaminttu', sv: 'Åkermynta', en: 'Corn mint' },
    fact: {
      fi: 'Mintulta tuoksuva rantojen kasvi. Vaaleanvioletit kukat ovat renkaina lehtien hangoissa.',
      sv: 'En myntadoftande växt vid stränder. Ljuslila blommor sitter i kransar i bladvecken.',
      en: 'A minty-smelling waterside plant. Its pale lilac flowers grow in rings around the stem at the leaf joints.',
    },
    photo: {
      file: 'images/corn-mint.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20130905Mentha arvensis06.jpg',
    },
  },
  {
    id: 'white-dead-nettle',
    latin: 'Lamium album',
    kind: 'flower',
    name: { fi: 'Valkopeippi', sv: 'Vitplister', en: 'White dead-nettle' },
    fact: {
      fi: 'Nokkosen näköinen, mutta ei polta. Valkoiset, huulimaiset kukat ovat kiehkuroina varrella.',
      sv: 'Liknar brännässla men bränns inte. Vita, läppformade blommor i kransar på stjälken.',
      en: 'It looks like a nettle but does not sting. White, lipped flowers grow in rings around the stem.',
    },
    photo: {
      file: 'images/white-dead-nettle.webp',
      credit: 'MurielBendel, CC BY-SA 4.0',
      source: 'File:Lamium album 2 BOGA.jpg',
    },
  },
  {
    id: 'red-dead-nettle',
    latin: 'Lamium purpureum',
    kind: 'flower',
    name: { fi: 'Punapeippi', sv: 'Rödplister', en: 'Red dead-nettle' },
    fact: {
      fi: 'Puutarhojen pieni, punertavalatvainen kasvi, jolla on vaaleanpunaiset huulikukat. Voi kukkia lähes talven yli.',
      sv: 'En liten växt i trädgårdar med rödaktig topp och rosa läppblommor. Kan blomma nästan hela vintern.',
      en: 'A small garden plant with a purplish top and pink lipped flowers. It can flower almost through the winter.',
    },
    photo: {
      file: 'images/red-dead-nettle.webp',
      credit: 'Feedmepaperr, CC BY-SA 4.0',
      source: 'File:Lamium purpureum closeup.jpg',
    },
  },
  {
    id: 'yellow-loosestrife',
    latin: 'Lysimachia vulgaris',
    kind: 'flower',
    name: { fi: 'Ranta-alpi', sv: 'Strandlysing', en: 'Yellow loosestrife' },
    fact: {
      fi: 'Rantojen korkea kasvi, jolla on kullankeltaiset viisiterälehtiset kukat varren latvassa.',
      sv: 'En hög strandväxt med guldgula femtaliga blommor i toppen.',
      en: 'A tall waterside plant with golden, five-petalled flowers at the top of the stem.',
    },
    photo: {
      file: 'images/yellow-loosestrife.webp',
      credit: 'Le.Loup.Gris, CC BY-SA 3.0',
      source: 'File:Lysimachia vulgaris (flowers) 2.jpg',
    },
  },
  {
    id: 'birdseye-primrose',
    latin: 'Primula farinosa',
    kind: 'flower',
    name: { fi: 'Jauhoesikko', sv: 'Majviva', en: 'Bird\'s-eye primrose' },
    fact: {
      fi: 'Kalkkipitoisten kosteikkojen vaaleanpunainen esikko. Lehtien alapinta on jauhoisen valkoinen.',
      sv: 'En rosa viva på kalkrik fuktig mark. Bladens undersida är vitmjölig.',
      en: 'A pink primrose of lime-rich wet ground. Its leaves are mealy white beneath.',
    },
    photo: {
      file: 'images/birdseye-primrose.webp',
      credit: 'Dominic Sch at German Wikipedia (Original text: Dominic Schwärzler), public domain',
      source: 'File:Primula farinosa 08-06-2007.jpg',
    },
  },
  {
    id: 'marsh-gentian',
    latin: 'Gentiana pneumonanthe',
    kind: 'flower',
    name: { fi: 'Kellokatkero', sv: 'Klockgentiana', en: 'Marsh gentian' },
    fact: {
      fi: 'Suuret, syvänsiniset, kellomaiset kukat, joissa on vihreitä juovia ulkopuolella.',
      sv: 'Stora, djupblå klockformade blommor med gröna streck på utsidan.',
      en: 'Large, deep blue, trumpet-shaped flowers with green stripes on the outside.',
    },
    photo: {
      file: 'images/marsh-gentian.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Gentiana pneumonanthe 110807.jpg',
    },
  },
  {
    id: 'field-bindweed',
    latin: 'Convolvulus arvensis',
    kind: 'flower',
    name: { fi: 'Peltokierto', sv: 'Åkervinda', en: 'Field bindweed' },
    fact: {
      fi: 'Maata pitkin kiemurteleva köynnös, jolla on vaaleanpunavalkoiset suppilomaiset kukat.',
      sv: 'En slingrande växt längs marken med trattformade, rosavita blommor.',
      en: 'A twining plant along the ground with funnel-shaped, pink-and-white flowers.',
    },
    photo: {
      file: 'images/field-bindweed.webp',
      credit: 'Svklimkin, CC BY-SA 4.0',
      source: 'File:Convolvulus arvensis 11.jpg',
    },
  },
  {
    id: 'hedge-bindweed',
    latin: 'Calystegia sepium',
    kind: 'flower',
    name: { fi: 'Valkokarhunköynnös', sv: 'Snårvinda', en: 'Hedge bindweed' },
    fact: {
      fi: 'Rantojen ja aitojen köynnös, jolla on suuret valkoiset suppilokukat.',
      sv: 'En klätterväxt vid stränder och staket med stora vita trattblommor.',
      en: 'A climber of shores and fences with large white funnel-shaped flowers.',
    },
    photo: {
      file: 'images/hedge-bindweed.webp',
      credit: 'Dominicus Johannes Bergsma., CC BY-SA 4.0',
      source: 'File:Bloem van een haagwinde (Calystegia sepium). 29-07-2026 (d.j.b.).jpg',
    },
  },
  {
    id: 'bittersweet-nightshade',
    latin: 'Solanum dulcamara',
    kind: 'flower',
    name: { fi: 'Punakoiso', sv: 'Besksöta', en: 'Bittersweet nightshade' },
    fact: {
      fi: 'Köynnösmäinen kasvi, jolla on violetit, keltanokkaiset kukat ja punaiset marjat. Kasvi on myrkyllinen.',
      sv: 'En klängande växt med violetta blommor med gul spets och röda bär. Växten är giftig.',
      en: 'A scrambling plant with violet flowers with a yellow point and red berries. The plant is poisonous.',
    },
    photo: {
      file: 'images/bittersweet-nightshade.webp',
      credit: 'David Eickhoff from Pearl City, Hawaii, USA, CC BY 2.0',
      source: 'File:Solanum dulcamara (5386574212).jpg',
    },
  },
  {
    id: 'henbane',
    latin: 'Hyoscyamus niger',
    kind: 'flower',
    name: { fi: 'Hullukaali', sv: 'Bolmört', en: 'Henbane' },
    fact: {
      fi: 'Tahmea, pahanhajuinen kasvi, jonka likaisenkeltaisissa kukissa on violetti verkkokuvio. Erittäin myrkyllinen.',
      sv: 'En klibbig, illaluktande växt med smutsgula, violettådrade blommor. Mycket giftig.',
      en: 'A sticky, foul-smelling plant with dirty yellow flowers veined with purple. It is very poisonous.',
    },
    photo: {
      file: 'images/henbane.webp',
      credit: 'K.B. Simoglou, CC BY-SA 4.0',
      source: 'File:Hyoscyamus niger, Solanaceae.jpg',
    },
  },
  {
    id: 'common-comfrey',
    latin: 'Symphytum officinale',
    kind: 'flower',
    name: { fi: 'Rohtoraunioyrtti', sv: 'Äkta vallört', en: 'Common comfrey' },
    fact: {
      fi: 'Karhea, kookas kasvi, jolla on nuokkuvat violetit tai kellertävänvalkoiset kellokukat.',
      sv: 'En sträv, stor växt med hängande violetta eller gulvita klockblommor.',
      en: 'A large, bristly plant with drooping purple or creamy white bell flowers.',
    },
    photo: {
      file: 'images/common-comfrey.webp',
      credit: 'Robert Flogaus-Faust, CC BY 4.0',
      source: 'File:Symphytum officinale 2 RF.jpg',
    },
  },
  {
    id: 'lungwort',
    latin: 'Pulmonaria obscura',
    kind: 'flower',
    name: { fi: 'Lehtoimikkä', sv: 'Lungört', en: 'Unspotted lungwort' },
    fact: {
      fi: 'Lehtojen kevätkukka, jonka punaiset nuput muuttuvat sinisiksi kukiksi.',
      sv: 'En vårblomma i lundar vars röda knoppar övergår i blå blommor.',
      en: 'A spring flower of rich woods whose red buds turn into blue flowers.',
    },
    photo: {
      file: 'images/lungwort.webp',
      credit: 'Robert Flogaus-Faust, CC BY 4.0',
      source: 'File:Pulmonaria obscura RF.jpg',
    },
  },
  {
    id: 'one-flowered-wintergreen',
    latin: 'Moneses uniflora',
    kind: 'flower',
    name: { fi: 'Tähtitalvikki', sv: 'Ögonpyrola', en: 'One-flowered wintergreen' },
    fact: {
      fi: 'Havumetsän pieni kasvi, jolla on yksi suuri, valkoinen, nuokkuva ja tuoksuva kukka.',
      sv: 'En liten växt i barrskog med en enda stor, vit, nickande och doftande blomma.',
      en: 'A small plant of conifer forests with a single large, white, nodding, scented flower.',
    },
    photo: {
      file: 'images/one-flowered-wintergreen.webp',
      credit: 'Isidre blanc, CC BY-SA 3.0',
      source: 'File:PYROLA UNIFLORA - ALINYÀ.JPG',
    },
  },
  {
    id: 'cross-leaved-heath',
    latin: 'Erica tetralix',
    kind: 'flower',
    name: { fi: 'Kellokanerva', sv: 'Klockljung', en: 'Cross-leaved heath' },
    fact: {
      fi: 'Kosteiden nummien varpu, jonka vaaleanpunaiset, pullomaiset kukat ovat ryhmänä verson päässä.',
      sv: 'Ett ris på fuktiga hedar med rosa, krukformade blommor i klunga i skottets topp.',
      en: 'A shrub of damp heaths with pink, urn-shaped flowers clustered at the tips of the shoots.',
    },
    photo: {
      file: 'images/cross-leaved-heath.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:EricaTetralix.jpg',
    },
  },
  {
    id: 'trailing-azalea',
    latin: 'Kalmia procumbens',
    kind: 'flower',
    name: { fi: 'Sielikkö', sv: 'Krypljung', en: 'Trailing azalea' },
    fact: {
      fi: 'Tunturien maanmyötäinen varpu, joka muodostaa tuulisille paikoille vaaleanpunakukkaisia mattoja.',
      sv: 'Ett marknära ris på fjället som bildar rosablommande mattor på blåsiga platser.',
      en: 'A ground-hugging shrub of the fells that forms pink-flowering mats in windy places.',
    },
    photo: {
      file: 'images/trailing-azalea.webp',
      credit: 'Kim Hansen, CC BY-SA 3.0',
      source: 'File:Kalmia procumbens bush upernavik.jpg',
    },
  },
  {
    id: 'garden-angelica',
    latin: 'Angelica archangelica',
    kind: 'flower',
    name: { fi: 'Väinönputki', sv: 'Kvanne', en: 'Garden angelica' },
    fact: {
      fi: 'Pohjoisen kookas, tuoksuva kasvi, jolla on vihertävät pallomaiset kukinnot. Lapin vanha ruoka- ja rohtokasvi.',
      sv: 'En stor, doftande nordlig växt med grönaktiga klotrunda flockar. En gammal mat- och läkeväxt i norr.',
      en: 'A large, aromatic northern plant with greenish, ball-shaped flower heads. It is an old food and medicine plant of the north.',
    },
    photo: {
      file: 'images/garden-angelica.webp',
      credit: 'de:User:Jutta234, CC BY-SA 3.0',
      source: 'File:Angelica archangelica - Iceland - 20070708b.jpg',
    },
  },
  {
    id: 'ground-elder',
    latin: 'Aegopodium podagraria',
    kind: 'flower',
    name: { fi: 'Vuohenputki', sv: 'Kirskål', en: 'Ground elder' },
    fact: {
      fi: 'Puutarhojen sitkeä rikkakasvi, jolla on valkoiset sarjakukinnot. Nuoret lehdet ovat syötäviä.',
      sv: 'Ett envist trädgårdsogräs med vita blomflockar. De unga bladen är ätliga.',
      en: 'A stubborn garden weed with white flower umbels. Its young leaves are edible.',
    },
    photo: {
      file: 'images/ground-elder.webp',
      credit: 'Beko, CC BY-SA 4.0',
      source: 'File:Ground elder (Aegopodium podagraria).jpg',
    },
  },
  {
    id: 'wild-carrot',
    latin: 'Daucus carota',
    kind: 'flower',
    name: { fi: 'Porkkana', sv: 'Vildmorot', en: 'Wild carrot' },
    fact: {
      fi: 'Viljellyn porkkanan villi muoto. Valkoisen kukinnon keskellä on usein yksi tummanpunainen kukka.',
      sv: 'Den vilda formen av moroten. Mitt i den vita flocken sitter ofta en enda mörkröd blomma.',
      en: 'The wild form of the garden carrot. In the middle of its white umbel there is often a single dark red flower.',
    },
    photo: {
      file: 'images/wild-carrot.webp',
      credit: 'Alvesgaspar, CC BY-SA 3.0',
      source: 'File:Daucus carota May 2008-1 edit.jpg',
    },
  },
  {
    id: 'cowbane',
    latin: 'Cicuta virosa',
    kind: 'flower',
    name: { fi: 'Myrkkykeiso', sv: 'Sprängört', en: 'Cowbane' },
    fact: {
      fi: 'Rantojen valkokukkainen putkikasvi ja yksi maailman myrkyllisimmistä kasveista. Juurakossa on onttoja lokeroita.',
      sv: 'En vitblommig flockväxt vid stränder och en av världens giftigaste växter. Jordstammen har ihåliga kammare.',
      en: 'A white-flowered umbellifer of shores and one of the most poisonous plants in the world. Its rootstock is chambered.',
    },
    photo: {
      file: 'images/cowbane.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Cicuta virosa 002.JPG',
    },
  },
  {
    id: 'sea-holly',
    latin: 'Eryngium maritimum',
    kind: 'flower',
    name: { fi: 'Meripiikkiputki', sv: 'Martorn', en: 'Sea holly' },
    fact: {
      fi: 'Hiekkarantojen piikikäs, siniharmaa kasvi, jolla on siniset pallomaiset kukinnot.',
      sv: 'En taggig blågrå växt på sandstränder med blå klotrunda blomhuvuden.',
      en: 'A spiny, blue-grey plant of sandy shores with round blue flower heads.',
    },
    photo: {
      file: 'images/sea-holly.webp',
      credit: 'Júlio Reis (Tintazul), CC BY-SA 2.5',
      source: 'File:Eryngium maritimum 2.jpg',
    },
  },
  {
    id: 'sweet-violet',
    latin: 'Viola odorata',
    kind: 'flower',
    name: { fi: 'Tuoksuorvokki', sv: 'Luktviol', en: 'Sweet violet' },
    fact: {
      fi: 'Kevään tuoksuva, tummanvioletti orvokki. Lehdet ovat herttamaiset, ja kasvi leviää rönsyillä.',
      sv: 'En doftande, mörkviolett vårviol. Bladen är hjärtformade och växten sprids med revor.',
      en: 'A scented, dark violet flower of spring. It has heart-shaped leaves and spreads by runners.',
    },
    photo: {
      file: 'images/sweet-violet.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20130407Viola odorata1.jpg',
    },
  },
  {
    id: 'common-dog-violet',
    latin: 'Viola riviniana',
    kind: 'flower',
    name: { fi: 'Metsäorvokki', sv: 'Skogsviol', en: 'Common dog-violet' },
    fact: {
      fi: 'Metsien tuoksuton sinivioletti orvokki, jonka kannus on vaalea ja paksu.',
      sv: 'En doftlös blåviolett viol i skogen med ljus, tjock sporre.',
      en: 'A scentless blue-violet flower of woods with a pale, thick spur.',
    },
    photo: {
      file: 'images/common-dog-violet.webp',
      credit: 'Philipp Weigell, CC BY 3.0',
      source: 'File:Viola riviniana (1).JPG',
    },
  },
  {
    id: 'marsh-violet',
    latin: 'Viola palustris',
    kind: 'flower',
    name: { fi: 'Suo-orvokki', sv: 'Kärrviol', en: 'Marsh violet' },
    fact: {
      fi: 'Soiden pieni vaaleanvioletti orvokki, jonka alimmassa terälehdessä on tummia suonia. Lehdet ovat munuaismaiset.',
      sv: 'En liten ljusviolett viol på myrar med mörka ådror på nedre kronbladet. Bladen är njurformade.',
      en: 'A small pale lilac violet of bogs with dark veins on the lowest petal. Its leaves are kidney-shaped.',
    },
    photo: {
      file: 'images/marsh-violet.webp',
      credit: 'Walter Siegmund, CC BY-SA 3.0',
      source: 'File:Viola palustris 6798.JPG',
    },
  },
  {
    id: 'herb-robert',
    latin: 'Geranium robertianum',
    kind: 'flower',
    name: { fi: 'Haisukurjenpolvi', sv: 'Stinknäva', en: 'Herb Robert' },
    fact: {
      fi: 'Kivikoiden punavartinen, väkevästi tuoksuva kasvi, jolla on pienet vaaleanpunaiset kukat.',
      sv: 'En starkt luktande växt med röd stjälk och små rosa blommor. Växer på stenig mark.',
      en: 'A strong-smelling plant of stony places with red stems and small pink flowers.',
    },
    photo: {
      file: 'images/herb-robert.webp',
      credit: 'E Wusk, CC BY-SA 4.0',
      source: 'File:Geranium robertianum Duncan Down.jpg',
    },
  },
  {
    id: 'bloody-cranesbill',
    latin: 'Geranium sanguineum',
    kind: 'flower',
    name: { fi: 'Verikurjenpolvi', sv: 'Blodnäva', en: 'Bloody cranesbill' },
    fact: {
      fi: 'Suuret karmiininpunaiset kukat yksitellen. Kasvaa aurinkoisilla kalkkikallioilla, ja lehdet punertuvat syksyllä.',
      sv: 'Stora karminröda blommor, en och en. Växer på soliga kalkrika marker och bladen rodnar på hösten.',
      en: 'Large crimson flowers borne singly. It grows on sunny limestone, and its leaves turn red in autumn.',
    },
    photo: {
      file: 'images/bloody-cranesbill.webp',
      credit: 'Agnes Monkelbaan, CC BY-SA 4.0',
      source: 'File:Geranium sanguineum, 27-06-2024. (actm.).jpg',
    },
  },
  {
    id: 'touch-me-not-balsam',
    latin: 'Impatiens noli-tangere',
    kind: 'flower',
    name: { fi: 'Lehtopalsami', sv: 'Springkorn', en: 'Touch-me-not balsam' },
    fact: {
      fi: 'Kosteiden lehtojen kasvi, jolla on riippuvat keltaiset, kannukselliset kukat. Kypsät hedelmät räjähtävät kosketuksesta.',
      sv: 'En växt i fuktiga lundar med hängande gula blommor med sporre. Mogna kapslar exploderar vid beröring.',
      en: 'A plant of damp woods with hanging yellow, spurred flowers. Its ripe pods explode when touched.',
    },
    photo: {
      file: 'images/touch-me-not-balsam.webp',
      credit: 'Andreas Trepte, CC BY-SA 2.5',
      source: 'File:Große Springkraut (Impatiens noli-tangere).jpg',
    },
  },
  {
    id: 'birdsfoot-trefoil',
    latin: 'Lotus corniculatus',
    kind: 'flower',
    name: { fi: 'Keltamaite', sv: 'Käringtand', en: 'Bird\'s-foot trefoil' },
    fact: {
      fi: 'Niittyjen matala keltakukkainen hernekasvi. Palot harottavat kuin linnun varpaat.',
      sv: 'En låg gulblommig ärtväxt på ängar. Baljorna spretar som en fågelfot.',
      en: 'A low, yellow-flowered member of the pea family. Its pods spread like a bird\'s foot.',
    },
    photo: {
      file: 'images/birdsfoot-trefoil.webp',
      credit: 'Wilson44691, CC0',
      source: 'File:Lotus corniculatus Minnesota.jpg',
    },
  },
  {
    id: 'meadow-vetchling',
    latin: 'Lathyrus pratensis',
    kind: 'flower',
    name: { fi: 'Niittynätkelmä', sv: 'Gulvial', en: 'Meadow vetchling' },
    fact: {
      fi: 'Niittyjen kärhillä kiipeävä kasvi, jolla on keltaiset hernekukat.',
      sv: 'En klättrande ängsväxt med klängen och gula ärtblommor.',
      en: 'A climbing meadow plant with tendrils and yellow pea flowers.',
    },
    photo: {
      file: 'images/meadow-vetchling.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Lathyrus pratensis flowers - Keila.jpg',
    },
  },
  {
    id: 'spring-pea',
    latin: 'Lathyrus vernus',
    kind: 'flower',
    name: { fi: 'Kevätlinnunherne', sv: 'Vårärt', en: 'Spring pea' },
    fact: {
      fi: 'Lehtojen kevätkukka. Kukat ovat ensin punavioletit ja muuttuvat vanhetessaan sinisiksi.',
      sv: 'En vårblomma i lundar. Blommorna är först rödvioletta och blir sedan blå.',
      en: 'A spring flower of rich woods. Its flowers open reddish purple and turn blue with age.',
    },
    photo: {
      file: 'images/spring-pea.webp',
      credit: 'Prazak, CC BY-SA 3.0',
      source: 'File:Lathyrus vernus.jpg',
    },
  },
  {
    id: 'garden-lupin',
    latin: 'Lupinus polyphyllus',
    kind: 'flower',
    name: { fi: 'Komealupiini', sv: 'Blomsterlupin', en: 'Garden lupin' },
    fact: {
      fi: 'Tienvarsien näyttävä vieraslaji, jolla on pitkät siniset, violetit tai vaaleanpunaiset kukintotertut.',
      sv: 'En ståtlig men invasiv vägkantsväxt i Norden med långa blå, violetta eller rosa blomklasar.',
      en: 'A showy roadside plant with long blue, purple or pink flower spikes. It is invasive in the Nordic countries.',
    },
    photo: {
      file: 'images/garden-lupin.webp',
      credit: 'Midnight Runner, CC BY-SA 4.0',
      source: 'File:Lupina mnoholistá (Lupinus polyphyllus) - Cesta slobody.jpg',
    },
  },
  {
    id: 'kidney-vetch',
    latin: 'Anthyllis vulneraria',
    kind: 'flower',
    name: { fi: 'Masmalo', sv: 'Getväppling', en: 'Kidney vetch' },
    fact: {
      fi: 'Kuivien ketojen kasvi, jonka keltaiset kukat ovat villavissa pallomaisissa ryhmissä. Pikkusinisiiven toukkien ravintokasvi.',
      sv: 'En växt på torra backar med gula blommor i ulliga klot. Värdväxt för mindre blåvingens larver.',
      en: 'A plant of dry meadows with yellow flowers in woolly round heads. It is the food plant of small blue caterpillars.',
    },
    photo: {
      file: 'images/kidney-vetch.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Anthyllis vulneraria inflorescence - Niitvälja.jpg',
    },
  },
  {
    id: 'silverweed',
    latin: 'Argentina anserina',
    kind: 'flower',
    name: { fi: 'Ketohanhikki', sv: 'Gåsört', en: 'Silverweed' },
    fact: {
      fi: 'Rantojen ja pihojen rönsyilevä kasvi, jolla on hopeanhohtoiset, parilehdykkäiset lehdet ja keltaiset kukat.',
      sv: 'En krypande växt på stränder och gårdar med silvriga parbladiga blad och gula blommor.',
      en: 'A creeping plant of shores and yards with silvery feather-like leaves and yellow flowers.',
    },
    photo: {
      file: 'images/silverweed.webp',
      credit: 'Kyle Nessen, CC0',
      source: 'File:Argentina anserina 14541485.jpeg',
    },
  },
  {
    id: 'tormentil',
    latin: 'Potentilla erecta',
    kind: 'flower',
    name: { fi: 'Rätvänä', sv: 'Blodrot', en: 'Tormentil' },
    fact: {
      fi: 'Pieni keltakukkainen kasvi, jolla on neljä terälehteä. Juurakko on sisältä punainen.',
      sv: 'En liten gulblommig växt med fyra kronblad. Jordstammen är röd inuti.',
      en: 'A small yellow-flowered plant with four petals. Its rootstock is red inside.',
    },
    photo: {
      file: 'images/tormentil.webp',
      credit: 'Tigerente, CC BY 2.5',
      source: 'File:Potentilla erecta01.jpg',
    },
  },
  {
    id: 'arctic-bramble',
    latin: 'Rubus arcticus',
    kind: 'berry',
    name: { fi: 'Mesimarja', sv: 'Åkerbär', en: 'Arctic bramble' },
    fact: {
      fi: 'Vaaleanpunaiset kukat ja tummanpunaiset, hyvin tuoksuvat marjat, joita pidetään pohjolan parhaina.',
      sv: 'Rosa blommor och mörkröda, starkt doftande bär som räknas till Nordens finaste.',
      en: 'Pink flowers and dark red, highly fragrant berries, considered among the finest in the North.',
    },
    photo: {
      file: 'images/arctic-bramble.webp',
      credit: 'fi:Käyttäjä:kompak, CC BY-SA 3.0',
      source: 'File:Rubus arcticus2.jpg',
    },
  },
  {
    id: 'agrimony',
    latin: 'Agrimonia eupatoria',
    kind: 'flower',
    name: { fi: 'Maarianverijuuri', sv: 'Småborre', en: 'Agrimony' },
    fact: {
      fi: 'Kapea keltainen kukkatähkä ja koukkupiikkiset hedelmät, jotka tarttuvat vaatteisiin.',
      sv: 'Ett smalt gult blomax och frukter med krokiga taggar som fastnar i kläder.',
      en: 'A slender yellow flower spike and hooked fruits that stick to clothes.',
    },
    photo: {
      file: 'images/agrimony.webp',
      credit: 'Pethan, CC BY-SA 3.0',
      source: 'File:Agrimonia eupatoria02.jpg',
    },
  },
  {
    id: 'dog-rose',
    latin: 'Rosa canina',
    kind: 'flower',
    name: { fi: 'Koiranruusu', sv: 'Stenros', en: 'Dog rose' },
    fact: {
      fi: 'Vaaleanpunakukkainen luonnonruusu, jonka kaarevissa oksissa on koukkupiikkejä. Kiulukat ovat pitkulaisia.',
      sv: 'En vildros med ljusrosa blommor och böjda grenar med krokiga taggar. Nyponen är avlånga.',
      en: 'A wild rose with pale pink flowers and arching stems with hooked thorns. Its hips are oval.',
    },
    photo: {
      file: 'images/dog-rose.webp',
      credit: 'Nick Dvalishvili, CC BY-SA 3.0',
      source: 'File:Rosa Canina.JPG',
    },
  },
  {
    id: 'japanese-rose',
    latin: 'Rosa rugosa',
    kind: 'flower',
    name: { fi: 'Kurtturuusu', sv: 'Vresros', en: 'Japanese rose' },
    fact: {
      fi: 'Aasiasta tuotu vieraslaji, jolla on ryppyiset lehdet, tiheät piikit ja suuret litteät kiulukat. Valtaa hiekkarantoja.',
      sv: 'En invasiv art från Asien med rynkiga blad, täta taggar och stora platta nypon. Tar över sandstränder.',
      en: 'An invasive species from Asia with wrinkled leaves, dense prickles and large flat hips. It takes over sandy shores.',
    },
    photo: {
      file: 'images/japanese-rose.webp',
      credit: 'Vihljun, public domain',
      source: 'File:Rosa rugosa Sakhalin 1.JPG',
    },
  },
  {
    id: 'blackthorn',
    latin: 'Prunus spinosa',
    kind: 'berry',
    name: { fi: 'Oratuomi', sv: 'Slån', en: 'Blackthorn' },
    fact: {
      fi: 'Piikikäs pensas, joka kukkii valkoisena ennen lehtien puhkeamista. Siniset marjat makenevat pakkasessa.',
      sv: 'En taggig buske som blommar vit före lövsprickningen. De blå bären blir sötare av frost.',
      en: 'A thorny shrub that flowers white before its leaves open. Its blue sloes turn sweeter after frost.',
    },
    photo: {
      file: 'images/blackthorn.webp',
      credit: 'Martin Olsson, CC BY-SA 3.0',
      source: 'File:Closeup of blackthorn aka sloe aka prunus spinosa sweden 20050924.jpg',
    },
  },
  {
    id: 'crab-apple',
    latin: 'Malus sylvestris',
    kind: 'tree',
    name: { fi: 'Metsäomenapuu', sv: 'Vildapel', en: 'European crab apple' },
    fact: {
      fi: 'Omenapuun villi sukulainen, jonka pienet omenat ovat hyvin happamia. Kukat ovat valkoiset tai vaaleanpunertavat.',
      sv: 'Äppelträdets vilda släkting med små, mycket sura äpplen. Blommorna är vita eller svagt rosa.',
      en: 'The wild relative of the apple tree, with small and very sour fruit. Its flowers are white or slightly pink.',
    },
    photo: {
      file: 'images/crab-apple.webp',
      credit: 'Kk, CC0',
      source: 'File:Metsounapuu1103.JPG',
    },
  },
  {
    id: 'alpine-currant',
    latin: 'Ribes alpinum',
    kind: 'berry',
    name: { fi: 'Taikinamarja', sv: 'Måbär', en: 'Alpine currant' },
    fact: {
      fi: 'Lehtojen pensas, jolla on kirkkaanpunaiset, mauttomat marjat ja kolmiliuskaiset lehdet. Suosittu pensasaidoissa.',
      sv: 'En buske i lundar med klarröda, smaklösa bär och treflikiga blad. Vanlig i häckar.',
      en: 'A shrub of rich woods with bright red, tasteless berries and three-lobed leaves. It is popular in hedges.',
    },
    photo: {
      file: 'images/alpine-currant.webp',
      credit: 'André Karwath aka Aka, CC BY-SA 2.5',
      source: 'File:Ribes alpinum - berries (aka).jpg',
    },
  },
  {
    id: 'blackcurrant',
    latin: 'Ribes nigrum',
    kind: 'berry',
    name: { fi: 'Mustaherukka', sv: 'Svarta vinbär', en: 'Blackcurrant' },
    fact: {
      fi: 'Kosteiden metsien pensas, joka tuoksuu voimakkaasti. Mustat marjat ovat täynnä C-vitamiinia.',
      sv: 'En starkt doftande buske i fuktig skog. De svarta bären är rika på C-vitamin.',
      en: 'A strong-smelling shrub of damp woods. Its black berries are rich in vitamin C.',
    },
    photo: {
      file: 'images/blackcurrant.webp',
      credit: 'Jerzy Opioła, CC BY-SA 3.0',
      source: 'File:Ribes nigrum a1.JPG',
    },
  },
  {
    id: 'fly-honeysuckle',
    latin: 'Lonicera xylosteum',
    kind: 'berry',
    name: { fi: 'Lehtokuusama', sv: 'Skogstry', en: 'Fly honeysuckle' },
    fact: {
      fi: 'Pensas, jonka kellertävät kukat ja punaiset marjat ovat pareittain. Marjat ovat myrkyllisiä.',
      sv: 'En buske vars gulvita blommor och röda bär sitter parvis. Bären är giftiga.',
      en: 'A shrub whose yellowish flowers and red berries grow in pairs. The berries are poisonous.',
    },
    photo: {
      file: 'images/fly-honeysuckle.webp',
      credit: 'Daniel Fuchs, CC BY-SA 2.5',
      source: 'File:Daniel Fuchs.CC-BY-SA.Lonicera xylosteum.jpg',
    },
  },
  {
    id: 'european-honeysuckle',
    latin: 'Lonicera periclymenum',
    kind: 'flower',
    name: { fi: 'Ruotsinköynnöskuusama', sv: 'Vildkaprifol', en: 'European honeysuckle' },
    fact: {
      fi: 'Köynnös, jonka pitkät kermankeltaiset kukat tuoksuvat voimakkaimmin illalla ja houkuttelevat kiitäjiä.',
      sv: 'En klätterväxt vars långa gräddgula blommor doftar starkast på kvällen och lockar svärmare.',
      en: 'A climber whose long creamy flowers smell strongest in the evening and attract hawk-moths.',
    },
    photo: {
      file: 'images/european-honeysuckle.webp',
      credit: 'Luc Viatour, CC BY-SA 3.0',
      source: 'File:Lonicera periclymenum Luc Viatour.JPG',
    },
  },
  {
    id: 'elder',
    latin: 'Sambucus nigra',
    kind: 'berry',
    name: { fi: 'Mustaselja', sv: 'Fläder', en: 'Elder' },
    fact: {
      fi: 'Pensas, jolla on laakeat kermanvalkoiset, tuoksuvat kukinnot ja mustat marjat. Kukista tehdään mehua. Raa\'at marjat ovat myrkyllisiä.',
      sv: 'En buske med platta gräddvita, doftande blomställningar och svarta bär. Av blommorna gör man saft. Råa bär är giftiga.',
      en: 'A shrub with flat, creamy, scented flower heads and black berries. The flowers are used for cordial. The raw berries are poisonous.',
    },
    photo: {
      file: 'images/elder.webp',
      credit: 'Willow, CC BY 2.5',
      source: 'File:Sambucus nigra 004.jpg',
    },
  },
  {
    id: 'red-elderberry',
    latin: 'Sambucus racemosa',
    kind: 'berry',
    name: { fi: 'Terttuselja', sv: 'Druvfläder', en: 'Red elderberry' },
    fact: {
      fi: 'Pensas, jolla on kartiomaiset kellanvalkoiset kukinnot ja tiheät tertut kirkkaanpunaisia marjoja.',
      sv: 'En buske med kägelformade gulvita blomställningar och täta klasar av klarröda bär.',
      en: 'A shrub with cone-shaped, yellowish-white flower clusters and dense bunches of bright red berries.',
    },
    photo: {
      file: 'images/red-elderberry.webp',
      credit: 'Algirdas at Lithuanian Wikipedia, CC BY-SA 3.0',
      source: 'File:Sambucus racemosa (1).jpg',
    },
  },
  {
    id: 'alder-buckthorn',
    latin: 'Frangula alnus',
    kind: 'berry',
    name: { fi: 'Korpipaatsama', sv: 'Brakved', en: 'Alder buckthorn' },
    fact: {
      fi: 'Kosteiden metsien pensas, jonka marjat vaihtuvat vihreästä punaiseen ja mustaan. Marjat ovat myrkyllisiä. Sitruunaperhosen toukkien ravintokasvi.',
      sv: 'En buske i fuktig skog vars bär går från grönt till rött och svart. Bären är giftiga. Värdväxt för citronfjärilens larver.',
      en: 'A shrub of damp woods whose berries turn from green to red to black. The berries are poisonous. Brimstone caterpillars feed on it.',
    },
    photo: {
      file: 'images/alder-buckthorn.webp',
      credit: 'OldMuzzle, CC BY-SA 3.0',
      source: 'File:Frangula OM11.JPG',
    },
  },
  {
    id: 'sweet-gale',
    latin: 'Myrica gale',
    kind: 'tree',
    name: { fi: 'Suomyrtti', sv: 'Pors', en: 'Sweet gale' },
    fact: {
      fi: 'Rantojen ja soiden voimakkaasti tuoksuva pensas. Sillä maustettiin olutta ennen humalaa.',
      sv: 'En starkt doftande buske vid stränder och på myrar. Användes som ölkrydda före humlen.',
      en: 'A strongly scented shrub of shores and bogs. It was used to flavour beer before hops.',
    },
    photo: {
      file: 'images/sweet-gale.webp',
      credit: 'Photographer and uploader was Hajotthu at de.wikipedia, CC BY-SA 3.0',
      source: 'File:Gagelstrauch (1).jpg',
    },
  },
  {
    id: 'common-ivy',
    latin: 'Hedera helix',
    kind: 'flower',
    name: { fi: 'Muratti', sv: 'Murgröna', en: 'Common ivy' },
    fact: {
      fi: 'Ikivihreä köynnös, joka kiipeää puihin ja seiniin tartuntajuurilla. Lehdet ovat liuskaiset ja nahkeat.',
      sv: 'En städsegrön klätterväxt som fäster vid träd och väggar med häftrötter. Bladen är flikiga och läderartade.',
      en: 'An evergreen climber that clings to trees and walls with small roots. Its leaves are lobed and leathery.',
    },
    photo: {
      file: 'images/common-ivy.webp',
      credit: 'kallerna, CC BY-SA 4.0',
      source: 'File:Hedera helix Dover.jpg',
    },
  },
  {
    id: 'european-holly',
    latin: 'Ilex aquifolium',
    kind: 'tree',
    name: { fi: 'Orjanlaakeri', sv: 'Järnek', en: 'European holly' },
    fact: {
      fi: 'Ikivihreä puu, jolla on kiiltävät, piikkireunaiset lehdet ja punaiset marjat. Perinteinen joulukoriste.',
      sv: 'Ett städsegrönt träd med glänsande, taggiga blad och röda bär. Traditionell juldekoration.',
      en: 'An evergreen tree with glossy, spiny leaves and red berries. It is a traditional Christmas decoration.',
    },
    photo: {
      file: 'images/european-holly.webp',
      credit: 'Jürgen Howaldt, CC BY-SA 2.0 de',
      source: 'File:Ilex-aquifolium (Europaeische Stechpalme-1).jpg',
    },
  },
  {
    id: 'field-maple',
    latin: 'Acer campestre',
    kind: 'tree',
    name: { fi: 'Niverävaahtera', sv: 'Naverlönn', en: 'Field maple' },
    fact: {
      fi: 'Pienikokoinen vaahtera, jonka lehtien liuskat ovat pyöreät. Hedelmän siivet osoittavat suoraan sivuille.',
      sv: 'En liten lönn vars bladflikar är rundade. Fruktens vingar pekar rakt åt sidorna.',
      en: 'A small maple with rounded leaf lobes. The wings of its fruit point straight out to the sides.',
    },
    photo: {
      file: 'images/field-maple.webp',
      credit: 'David Perez, CC BY 3.0',
      source: 'File:Acer campestre 02 by-dpc.jpg',
    },
  },
  {
    id: 'sycamore-maple',
    latin: 'Acer pseudoplatanus',
    kind: 'tree',
    name: { fi: 'Vuorivaahtera', sv: 'Tysklönn', en: 'Sycamore maple' },
    fact: {
      fi: 'Suuri vaahtera, jonka kukinnot riippuvat pitkinä terttuina. Lehtien liuskat ovat sahalaitaiset.',
      sv: 'En stor lönn med långa hängande blomklasar. Bladflikarna är sågtandade.',
      en: 'A large maple whose flowers hang in long clusters. Its leaf lobes are toothed.',
    },
    photo: {
      file: 'images/sycamore-maple.webp',
      credit: 'Chmee2, CC BY-SA 3.0',
      source: 'File:Acer pseudoplatanus in nature reserve Skocicky hrad in spring 2013.JPG',
    },
  },
  {
    id: 'horse-chestnut',
    latin: 'Aesculus hippocastanum',
    kind: 'tree',
    name: { fi: 'Hevoskastanja', sv: 'Hästkastanj', en: 'Horse chestnut' },
    fact: {
      fi: 'Puistopuu, jolla on sormimaiset lehdet, kynttilämäiset valkoiset kukinnot ja piikikkäissä kuorissa kiiltävät siemenet.',
      sv: 'Ett parkträd med fingrade blad, vita blomställningar som ljus och glänsande frön i taggiga skal.',
      en: 'A park tree with fingered leaves, white flowers like candles and shiny conkers in spiny shells.',
    },
    photo: {
      file: 'images/horse-chestnut.webp',
      credit: 'Stephan van Helden, CC BY-SA 4.0',
      source: 'File:ND 678.N.59 Hofers Kastanien in Wettringen.jpg',
    },
  },
  {
    id: 'european-white-elm',
    latin: 'Ulmus laevis',
    kind: 'tree',
    name: { fi: 'Kynäjalava', sv: 'Vresalm', en: 'European white elm' },
    fact: {
      fi: 'Rantojen jalava, jonka pitkäperäiset kukat ja siemenet roikkuvat. Rungon tyvessä on usein siipimäisiä lankkujuuria.',
      sv: 'En alm vid stränder med långskaftade, hängande blommor och frön. Stambasen har ofta plankrötter.',
      en: 'An elm of shores with long-stalked, hanging flowers and seeds. The trunk often has buttress roots.',
    },
    photo: {
      file: 'images/european-white-elm.webp',
      credit: 'HermannSchachner, CC0',
      source: 'File:Ulmus laevis (Flatter-Ulme) IMG 2383.jpg',
    },
  },
  {
    id: 'large-leaved-lime',
    latin: 'Tilia platyphyllos',
    kind: 'tree',
    name: { fi: 'Isolehtilehmus', sv: 'Bohuslind', en: 'Large-leaved lime' },
    fact: {
      fi: 'Lehmus, jonka suurten lehtien alapinta on pehmeän karvainen. Kukinnossa on yleensä kolme kukkaa.',
      sv: 'En lind vars stora blad är mjukt håriga på undersidan. Blomställningen har oftast tre blommor.',
      en: 'A lime with large leaves that are softly hairy beneath. Its flowers usually hang in threes.',
    },
    photo: {
      file: 'images/large-leaved-lime.webp',
      credit: '3268zauber, CC BY-SA 3.0',
      source: 'File:Blüten der Sommerlinde.JPG',
    },
  },
  {
    id: 'wild-cherry',
    latin: 'Prunus avium',
    kind: 'tree',
    name: { fi: 'Imeläkirsikka', sv: 'Sötkörsbär', en: 'Wild cherry' },
    fact: {
      fi: 'Puu, joka kukkii keväällä täysin valkoisena. Kuori irtoaa vaakasuorina, kiiltävinä suikaleina.',
      sv: 'Ett träd som blommar helt vitt på våren. Barken lossnar i vågräta, glänsande band.',
      en: 'A tree covered in white flowers in spring. Its bark peels in horizontal, shiny strips.',
    },
    photo: {
      file: 'images/wild-cherry.webp',
      credit: 'MPF, CC BY 2.5',
      source: 'File:Prunus avium fruit.jpg',
    },
  },
  {
    id: 'silver-fir',
    latin: 'Abies alba',
    kind: 'tree',
    name: { fi: 'Saksanpihta', sv: 'Silvergran', en: 'Silver fir' },
    fact: {
      fi: 'Pihta, jonka litteiden neulasten alla on kaksi valkoista juovaa. Kävyt seisovat pystyssä oksilla.',
      sv: 'En ädelgran med platta barr som har två vita band undertill. Kottarna står upprätt på grenarna.',
      en: 'A fir with flat needles that have two white bands beneath. Its cones stand upright on the branches.',
    },
    photo: {
      file: 'images/silver-fir.webp',
      credit: 'Jerzy Opioła, CC BY-SA 4.0',
      source: 'File:Abies alba P26.jpg',
    },
  },
  {
    id: 'lodgepole-pine',
    latin: 'Pinus contorta',
    kind: 'tree',
    name: { fi: 'Kontortamänty', sv: 'Contortatall', en: 'Lodgepole pine' },
    fact: {
      fi: 'Neulaset ovat pareittain ja kiertyneitä. Monet kävyt avautuvat vasta metsäpalon kuumuudessa.',
      sv: 'Barren sitter parvis och är vridna. Många kottar öppnas först i hettan från en skogsbrand.',
      en: 'Its needles grow in twisted pairs. Many of its cones open only in the heat of a forest fire.',
    },
    photo: {
      file: 'images/lodgepole-pine.webp',
      credit: 'Walter Siegmund, CC BY 2.5',
      source: 'File:Pinus contorta 28289.JPG',
    },
  },
  {
    id: 'western-red-cedar',
    latin: 'Thuja plicata',
    kind: 'tree',
    name: { fi: 'Jättituija', sv: 'Jättetuja', en: 'Western red cedar' },
    fact: {
      fi: 'Länsirannikon valtava, tuoksuva puu, jolla on suomumaiset neulaset. Tärkeä luoteisrannikon alkuperäiskansoille.',
      sv: 'Ett väldigt, doftande träd på västkusten med fjällika barr. Viktigt för nordvästkustens ursprungsfolk.',
      en: 'A huge, fragrant tree of the West Coast with scale-like needles. It is important to the peoples of the Northwest Coast.',
    },
    photo: {
      file: 'images/western-red-cedar.webp',
      credit: 'Walter Siegmund, CC BY-SA 3.0',
      source: 'File:Thuja plicata 43569.JPG',
    },
  },
  {
    id: 'black-walnut',
    latin: 'Juglans nigra',
    kind: 'tree',
    name: { fi: 'Mustajalopähkinä', sv: 'Svart valnöt', en: 'Black walnut' },
    fact: {
      fi: 'Puu, jonka pyöreät vihreät hedelmät sisältävät kovan mustan pähkinän. Juuret estävät monia kasveja kasvamasta lähellä.',
      sv: 'Ett träd vars runda gröna frukter har en hård svart nöt. Rötterna hindrar många växter från att växa nära.',
      en: 'A tree whose round green fruits hold a hard black nut. Its roots stop many plants from growing nearby.',
    },
    photo: {
      file: 'images/black-walnut.webp',
      credit: 'Derek Ramsey (Ram-Man), CC BY-SA 3.0',
      source: 'File:Black Walnut Juglans nigra Nut 2400px.jpg',
    },
  },
  {
    id: 'american-sycamore',
    latin: 'Platanus occidentalis',
    kind: 'tree',
    name: { fi: 'Amerikanplataani', sv: 'Amerikansk platan', en: 'American sycamore' },
    fact: {
      fi: 'Jokivarsien suuri puu, jonka kuori hilseilee laikkuina ja paljastaa valkoisen rungon.',
      sv: 'Ett stort träd längs floder vars bark flagnar i fläckar och visar den vita stammen.',
      en: 'A large tree of river banks whose bark flakes off in patches to reveal a white trunk.',
    },
    photo: {
      file: 'images/american-sycamore.webp',
      credit: 'Bruce Marlin, CC BY-SA 2.5',
      source: 'File:Sycamore Platanus occidentalis.jpg',
    },
  },
  {
    id: 'black-locust',
    latin: 'Robinia pseudoacacia',
    kind: 'tree',
    name: { fi: 'Valeakaasia', sv: 'Robinia', en: 'Black locust' },
    fact: {
      fi: 'Piikikäs puu, jolla on riippuvat, tuoksuvat valkoiset kukkatertut. Kuori ja siemenet ovat myrkyllisiä.',
      sv: 'Ett taggigt träd med hängande, doftande vita blomklasar. Bark och frön är giftiga.',
      en: 'A thorny tree with hanging, scented clusters of white flowers. Its bark and seeds are poisonous.',
    },
    photo: {
      file: 'images/black-locust.webp',
      credit: 'Annabell Hormann / korina.info, CC BY-SA 4.0',
      source: 'File:Korina 2011-05-20 Robinia pseudoacacia 3.jpg',
    },
  },
  {
    id: 'marsh-helleborine',
    latin: 'Epipactis palustris',
    kind: 'flower',
    name: { fi: 'Suoneidonvaippa', sv: 'Kärrknipprot', en: 'Marsh helleborine' },
    fact: {
      fi: 'Lettojen orkidea, jolla on punaruskeavihreät kukat ja valkoinen, poimureunainen huuli.',
      sv: 'En orkidé i kärr med rödbrungröna blommor och vit läpp med veckad kant.',
      en: 'An orchid of fens with reddish-green flowers and a white, frilled lip.',
    },
    photo: {
      file: 'images/marsh-helleborine.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Epipactis palustris 240607a.jpg',
    },
  },
  {
    id: 'lesser-butterfly-orchid',
    latin: 'Platanthera bifolia',
    kind: 'flower',
    name: { fi: 'Valkolehdokki', sv: 'Nattviol', en: 'Lesser butterfly orchid' },
    fact: {
      fi: 'Valkokukkainen orkidea, joka tuoksuu voimakkaasti kesäyönä. Kukissa on pitkä, ohut kannus.',
      sv: 'En vit orkidé som doftar starkt på sommarnatten. Blommorna har en lång, smal sporre.',
      en: 'A white orchid with a strong scent on summer nights. Its flowers have a long, thin spur.',
    },
    photo: {
      file: 'images/lesser-butterfly-orchid.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Platanthera bifolia (flower).jpg',
    },
  },
  {
    id: 'fragrant-orchid',
    latin: 'Gymnadenia conopsea',
    kind: 'flower',
    name: { fi: 'Kirkiruoho', sv: 'Brudsporre', en: 'Fragrant orchid' },
    fact: {
      fi: 'Vaaleanpunainen, tiheätähkäinen, tuoksuva orkidea, jolla on hyvin pitkät kannukset.',
      sv: 'En rosa, doftande orkidé med tätt ax och mycket långa sporrar.',
      en: 'A pink, fragrant orchid with a dense spike and very long spurs.',
    },
    photo: {
      file: 'images/fragrant-orchid.webp',
      credit: 'Pethan, CC BY-SA 3.0',
      source: 'File:Gymnadenia conopsea.jpg',
    },
  },
  {
    id: 'elder-flowered-orchid',
    latin: 'Dactylorhiza sambucina',
    kind: 'flower',
    name: { fi: 'Seljakämmekkä', sv: 'Adam och Eva', en: 'Elder-flowered orchid' },
    fact: {
      fi: 'Alkukesän orkidea, jota kasvaa samalla niityllä sekä keltaisena että punaisena.',
      sv: 'En försommarorkidé som växer både gul och röd på samma äng.',
      en: 'An early-summer orchid that grows in both yellow and red forms in the same meadow.',
    },
    photo: {
      file: 'images/elder-flowered-orchid.webp',
      credit: 'Kriko L from Finland, CC BY 2.0',
      source: 'File:Dactylorhiza sambucina - Flickr 003.jpg',
    },
  },
  {
    id: 'bog-arum',
    latin: 'Calla palustris',
    kind: 'flower',
    name: { fi: 'Vehka', sv: 'Missne', en: 'Bog arum' },
    fact: {
      fi: 'Rantasoiden kasvi, jolla on kiiltävät herttalehdet ja valkoinen suojuslehti. Punaiset marjat, koko kasvi myrkyllinen.',
      sv: 'En växt i kärr med glänsande hjärtblad och vitt hölsterblad. Röda bär, hela växten är giftig.',
      en: 'A plant of swampy shores with glossy heart-shaped leaves and a white hood. It has red berries, and the whole plant is poisonous.',
    },
    photo: {
      file: 'images/bog-arum.webp',
      credit: 'Anneli Salo, CC BY-SA 3.0',
      source: 'File:Calla palustris water arum VI08 C H5478.jpg',
    },
  },
  {
    id: 'solomons-seal',
    latin: 'Polygonatum odoratum',
    kind: 'flower',
    name: { fi: 'Kalliokielo', sv: 'Getrams', en: 'Angular Solomon\'s seal' },
    fact: {
      fi: 'Kaareva varsi, josta roikkuu lehtien alla valkoisia putkimaisia kukkia. Kasvi on myrkyllinen.',
      sv: 'En bågböjd stjälk med vita rörformiga blommor som hänger under bladen. Växten är giftig.',
      en: 'An arching stem with white tubular flowers hanging below the leaves. The plant is poisonous.',
    },
    photo: {
      file: 'images/solomons-seal.webp',
      credit: 'Myrabella, CC BY-SA 3.0',
      source: 'File:Angular solomons-seal Polygonatum odoratum.jpg',
    },
  },
  {
    id: 'may-lily',
    latin: 'Maianthemum bifolium',
    kind: 'flower',
    name: { fi: 'Oravanmarja', sv: 'Ekorrbär', en: 'May lily' },
    fact: {
      fi: 'Metsien pieni kasvi, jolla on kaksi herttamaista lehteä ja valkoinen kukkaterttu. Marjat ovat punaisia ja myrkyllisiä.',
      sv: 'En liten skogsväxt med två hjärtformade blad och vit blomklase. De röda bären är giftiga.',
      en: 'A small forest plant with two heart-shaped leaves and a white flower spike. Its red berries are poisonous.',
    },
    photo: {
      file: 'images/may-lily.webp',
      credit: 'Dalgial, CC BY 3.0',
      source: 'File:Maianthemum bifolium 1.JPG',
    },
  },
  {
    id: 'yellow-star-of-bethlehem',
    latin: 'Gagea lutea',
    kind: 'flower',
    name: { fi: 'Isokäenrieska', sv: 'Vårlök', en: 'Yellow star-of-Bethlehem' },
    fact: {
      fi: 'Aikaisen kevään keltainen tähtikukka, jolla on yksi pitkä ruohomainen tyvilehti.',
      sv: 'En gul stjärnblomma tidigt på våren med ett enda långt gräslikt basblad.',
      en: 'A yellow star-shaped flower of early spring with a single long grass-like leaf at the base.',
    },
    photo: {
      file: 'images/yellow-star-of-bethlehem.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Gagea lutea 070406a.jpg',
    },
  },
  {
    id: 'chives',
    latin: 'Allium schoenoprasum',
    kind: 'flower',
    name: { fi: 'Ruohosipuli', sv: 'Gräslök', en: 'Chives' },
    fact: {
      fi: 'Kalliorantojen ja puutarhojen sipulikasvi, jolla on putkimaiset lehdet ja vaaleanvioletit kukkapallot.',
      sv: 'En lökväxt på klippstränder och i trädgårdar med rörformiga blad och ljuslila blomklot.',
      en: 'An onion plant of rocky shores and gardens with tube-shaped leaves and pale purple flower balls.',
    },
    photo: {
      file: 'images/chives.webp',
      credit: 'Jamain, CC BY-SA 3.0',
      source: 'File:Allium schoenoprasum J1.JPG',
    },
  },
  {
    id: 'snakes-head-fritillary',
    latin: 'Fritillaria meleagris',
    kind: 'flower',
    name: { fi: 'Kirjopikarililja', sv: 'Kungsängslilja', en: 'Snake\'s head fritillary' },
    fact: {
      fi: 'Nuokkuva kukka, jossa on purppuranpunainen shakkiruutukuvio. Upplannin maakuntakukka.',
      sv: 'En nickande blomma med purpurrött schackmönster. Upplands landskapsblomma.',
      en: 'A nodding flower with a purple chessboard pattern. It is the provincial flower of Uppland, Sweden.',
    },
    photo: {
      file: 'images/snakes-head-fritillary.webp',
      credit: 'Yerpo, CC BY-SA 3.0',
      source: 'File:Fritillaria meleagris LJ barje2.jpg',
    },
  },
  {
    id: 'flowering-rush',
    latin: 'Butomus umbellatus',
    kind: 'flower',
    name: { fi: 'Sarjarimpi', sv: 'Blomvass', en: 'Flowering rush' },
    fact: {
      fi: 'Rantavesien korkea kasvi, jonka varren päässä on sarja vaaleanpunaisia kukkia.',
      sv: 'En hög växt i strandvatten med en flock av rosa blommor i toppen.',
      en: 'A tall plant of shallow water with an umbel of pink flowers at the top.',
    },
    photo: {
      file: 'images/flowering-rush.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:ButomusUmbellatus2.jpg',
    },
  },
  {
    id: 'arrowhead',
    latin: 'Sagittaria sagittifolia',
    kind: 'flower',
    name: { fi: 'Pystykeiholehti', sv: 'Pilblad', en: 'Arrowhead' },
    fact: {
      fi: 'Vesikasvi, jonka pintalehdet ovat nuolenkärjen muotoiset. Valkoisissa kukissa on tummanpunainen keskus.',
      sv: 'En vattenväxt med pilspetsformade blad. De vita blommorna har mörkröd mitt.',
      en: 'A water plant with arrow-shaped leaves. Its white flowers have a dark red centre.',
    },
    photo: {
      file: 'images/arrowhead.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:SagittariaSagittifoliaInflorescence2.jpg',
    },
  },
  {
    id: 'broadleaf-cattail',
    latin: 'Typha latifolia',
    kind: 'flower',
    name: { fi: 'Leveäosmankäämi', sv: 'Bredkaveldun', en: 'Broadleaf cattail' },
    fact: {
      fi: 'Rantojen korkea kasvi, jonka varressa on paksu ruskea "sikari". Se hajoaa talvella höytyviksi.',
      sv: 'En hög strandväxt med en tjock brun "cigarr" på stjälken. Den löses upp i dun på vintern.',
      en: 'A tall waterside plant with a thick brown "cigar" on its stem. It breaks up into fluff in winter.',
    },
    photo: {
      file: 'images/broadleaf-cattail.webp',
      credit: 'Andrawaag, CC BY-SA 4.0',
      source: 'File:Lisdodde.jpg',
    },
  },
  {
    id: 'common-cottongrass',
    latin: 'Eriophorum angustifolium',
    kind: 'flower',
    name: { fi: 'Luhtavilla', sv: 'Ängsull', en: 'Common cottongrass' },
    fact: {
      fi: 'Soiden kasvi, jolla on useita valkoisia, nuokkuvia villatupsuja samassa varressa.',
      sv: 'En växt på myrar med flera vita, hängande ulltofsar på samma strå.',
      en: 'A bog plant with several white, drooping cottony tufts on the same stem.',
    },
    photo: {
      file: 'images/common-cottongrass.webp',
      credit: 'Kim Hansen, CC BY-SA 3.0',
      source: 'File:Eriophorum angustifolium upernavik 2007-08-01 1.jpg',
    },
  },
  {
    id: 'great-sundew',
    latin: 'Drosera anglica',
    kind: 'flower',
    name: { fi: 'Pitkälehtikihokki', sv: 'Storsileshår', en: 'Great sundew' },
    fact: {
      fi: 'Lihansyöjäkasvi, jonka pitkänomaisissa lehdissä on punaisia tahmeita karvoja hyönteisten pyyntiin.',
      sv: 'En köttätande växt med avlånga blad täckta av röda klibbiga hår som fångar insekter.',
      en: 'A carnivorous plant with elongated leaves covered in red sticky hairs that trap insects.',
    },
    photo: {
      file: 'images/great-sundew.webp',
      credit: 'NoahElhardt, CC BY-SA 3.0',
      source: 'File:Drosera anglica ne1.JPG',
    },
  },
  {
    id: 'purple-saxifrage',
    latin: 'Saxifraga oppositifolia',
    kind: 'flower',
    name: { fi: 'Sinirikko', sv: 'Purpurbräcka', en: 'Purple saxifrage' },
    fact: {
      fi: 'Tunturien mätäskasvi, joka kukkii purppuraisena heti lumen sulettua. Yksi maailman pohjoisimmista kukista.',
      sv: 'En tuvväxt på fjället som blommar i purpur så snart snön smält. En av världens nordligaste blommor.',
      en: 'A cushion plant of the mountains that flowers purple as soon as the snow melts. One of the world\'s northernmost flowers.',
    },
    photo: {
      file: 'images/purple-saxifrage.webp',
      credit: 'Robert Flogaus-Faust, CC BY 4.0',
      source: 'File:Saxifraga oppositifolia 2 RF.jpg',
    },
  },
  {
    id: 'biting-stonecrop',
    latin: 'Sedum acre',
    kind: 'flower',
    name: { fi: 'Keltamaksaruoho', sv: 'Gul fetknopp', en: 'Biting stonecrop' },
    fact: {
      fi: 'Kallioiden matala kasvi, jolla on paksut, vettä varastoivat lehdet ja keltaiset tähtikukat. Maistuu pistävältä.',
      sv: 'En låg växt på klippor med tjocka, vattenlagrande blad och gula stjärnblommor. Smakar skarpt.',
      en: 'A low plant of rocks with thick, water-storing leaves and yellow star flowers. It has a peppery taste.',
    },
    photo: {
      file: 'images/biting-stonecrop.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Sedum acre single - Niitvälja.jpg',
    },
  },
  {
    id: 'bladder-campion',
    latin: 'Silene vulgaris',
    kind: 'flower',
    name: { fi: 'Nurmikohokki', sv: 'Smällglim', en: 'Bladder campion' },
    fact: {
      fi: 'Valkoiset kukat, joiden verhiö on paisunut verkkosuoniseksi palloksi.',
      sv: 'Vita blommor vars foder är uppblåst till en nätådrad ballong.',
      en: 'White flowers whose base is swollen into a net-veined balloon.',
    },
    photo: {
      file: 'images/bladder-campion.webp',
      credit: 'TeunSpaans, CC BY-SA 3.0',
      source: 'File:SileneVulgaris-bloem.jpg',
    },
  },
  {
    id: 'maiden-pink',
    latin: 'Dianthus deltoides',
    kind: 'flower',
    name: { fi: 'Ketoneilikka', sv: 'Backnejlika', en: 'Maiden pink' },
    fact: {
      fi: 'Kuivien ketojen pieni, syvän vaaleanpunainen neilikka, jonka terälehdissä on valkoisia pisteitä ja tumma kehä.',
      sv: 'En liten, djupt rosa nejlika på torra backar med vita prickar och mörk ring på kronbladen.',
      en: 'A small, deep pink flower of dry meadows with white dots and a dark ring on its petals.',
    },
    photo: {
      file: 'images/maiden-pink.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:0 Dianthus deltoides alpinus - Yvoire.JPG',
    },
  },
  {
    id: 'corncockle',
    latin: 'Agrostemma githago',
    kind: 'flower',
    name: { fi: 'Aurankukka', sv: 'Klätt', en: 'Corncockle' },
    fact: {
      fi: 'Entisaikojen viljapeltojen punavioletti kukka, nykyään luonnosta lähes kadonnut. Siemenet ovat myrkyllisiä.',
      sv: 'En rödviolett blomma i forna tiders sädesfält, nu nästan försvunnen. Fröna är giftiga.',
      en: 'A purple flower of old-time grain fields, now almost gone from the wild. Its seeds are poisonous.',
    },
    photo: {
      file: 'images/corncockle.webp',
      credit: 'TeunSpaans, CC BY-SA 3.0',
      source: 'File:Bolderik 26-08-2005 12.40.56.JPG',
    },
  },
  {
    id: 'common-sorrel',
    latin: 'Rumex acetosa',
    kind: 'flower',
    name: { fi: 'Niittysuolaheinä', sv: 'Ängssyra', en: 'Common sorrel' },
    fact: {
      fi: 'Niittyjen punertavakukintoinen kasvi, jonka nuolimaiset lehdet maistuvat happamilta.',
      sv: 'En ängsväxt med rödaktig blomställning och pilformade blad som smakar surt.',
      en: 'A meadow plant with reddish flower spikes and arrow-shaped leaves that taste sour.',
    },
    photo: {
      file: 'images/common-sorrel.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20150423Rumex acetosa4.jpg',
    },
  },
  {
    id: 'greater-celandine',
    latin: 'Chelidonium majus',
    kind: 'flower',
    name: { fi: 'Keltamo', sv: 'Skelört', en: 'Greater celandine' },
    fact: {
      fi: 'Keltakukkainen kasvi, jonka katkaistusta varresta valuu oranssinkeltaista nestettä. Kasvi on myrkyllinen.',
      sv: 'En gulblommig växt vars brutna stjälk ger orangegul saft. Växten är giftig.',
      en: 'A yellow-flowered plant whose broken stem oozes orange-yellow sap. The plant is poisonous.',
    },
    photo: {
      file: 'images/greater-celandine.webp',
      credit: 'Bogdan, CC BY-SA 3.0',
      source: 'File:Chelidonium majus bgiu.jpg',
    },
  },
  {
    id: 'monkshood',
    latin: 'Aconitum lycoctonum',
    kind: 'flower',
    name: { fi: 'Lehtoukonhattu', sv: 'Nordisk stormhatt', en: 'Northern wolfsbane' },
    unverified: ['sv'],
    fact: {
      fi: 'Lehtojen korkea kasvi, jonka violettien tai kellertävien kukkien yläosa on kuin hattu. Erittäin myrkyllinen.',
      sv: 'En hög växt i lundar vars violetta eller gulaktiga blommor har en hattlik topp. Mycket giftig.',
      en: 'A tall plant of rich woods whose purple or yellowish flowers are topped by a hood. It is very poisonous.',
    },
    photo: {
      file: 'images/monkshood.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Aconitum lycoctonum 002.jpg',
    },
  },
  {
    id: 'baneberry',
    latin: 'Actaea spicata',
    kind: 'berry',
    name: { fi: 'Mustakonnanmarja', sv: 'Trolldruva', en: 'Baneberry' },
    fact: {
      fi: 'Lehtojen kasvi, jolla on valkoinen kukkaterttu ja kiiltävän mustat, myrkylliset marjat.',
      sv: 'En växt i lundar med vit blomklase och glänsande svarta, giftiga bär.',
      en: 'A plant of rich woods with a white flower cluster and shiny black, poisonous berries.',
    },
    photo: {
      file: 'images/baneberry.webp',
      credit: 'Lazaregagnidze, CC BY-SA 3.0',
      source: 'File:დათვყურძენა Actaea spicata Baneberry.JPG',
    },
  },
  {
    id: 'common-columbine',
    latin: 'Aquilegia vulgaris',
    kind: 'flower',
    name: { fi: 'Lehtoakileija', sv: 'Akleja', en: 'Common columbine' },
    fact: {
      fi: 'Nuokkuva sininen, violetti tai vaaleanpunainen kukka, jonka terälehdissä on koukkumaiset kannukset.',
      sv: 'En nickande blå, violett eller rosa blomma med krokiga sporrar på kronbladen.',
      en: 'A nodding blue, purple or pink flower with hooked spurs on its petals.',
    },
    photo: {
      file: 'images/common-columbine.webp',
      credit: 'Josep Gesti, CC BY-SA 4.0',
      source: 'File:Aquilegia vulgaris, Santa Coloma de Farners 03.jpg',
    },
  },
  {
    id: 'pasqueflower',
    latin: 'Pulsatilla vulgaris',
    kind: 'flower',
    name: { fi: 'Ketokylmänkukka', sv: 'Backsippa', en: 'Common pasqueflower' },
    fact: {
      fi: 'Kevään karvainen, violetti kylmänkukka, jonka hedelmystö on kuin hopeinen harja. Kasvi on myrkyllinen.',
      sv: 'En hårig, violett sippa på våren vars frukter bildar en silvrig fjäderboll. Växten är giftig.',
      en: 'A hairy, purple flower of spring whose seed heads form silvery plumes. The plant is poisonous.',
    },
    photo: {
      file: 'images/pasqueflower.webp',
      credit: 'Per A.J. Andersson, CC BY-SA 3.0',
      source: 'File:Backsippa 110423, Fjärås bräcka.jpg',
    },
  },
  {
    id: 'eastern-pasqueflower',
    latin: 'Pulsatilla patens',
    kind: 'flower',
    name: { fi: 'Hämeenkylmänkukka', sv: 'Nipsippa', en: 'Eastern pasqueflower' },
    fact: {
      fi: 'Harjumetsien sinivioletti, karvainen kevätkukka. Kanta-Hämeen maakuntakukka, rauhoitettu.',
      sv: 'En blåviolett, hårig vårblomma i åsskogar. Fridlyst i Finland och Sverige.',
      en: 'A blue-violet, hairy spring flower of esker forests. It is protected in Finland and Sweden.',
    },
    photo: {
      file: 'images/eastern-pasqueflower.webp',
      credit: 'Funkervogt, CC BY-SA 3.0',
      source: 'File:Koniklec otevřený (Pulsatilla patens).JPG',
    },
  },
  {
    id: 'glacier-buttercup',
    latin: 'Ranunculus glacialis',
    kind: 'flower',
    name: { fi: 'Jääleinikki', sv: 'Isranunkel', en: 'Glacier buttercup' },
    fact: {
      fi: 'Tunturien huippujen valkoinen tai punertava leinikki, joka kasvaa korkeammalla kuin juuri mikään muu kukka.',
      sv: 'En vit eller rödaktig smörblomssläkting på höga fjäll, som växer högre upp än nästan alla andra blommor.',
      en: 'A white or pinkish buttercup of high fells that grows higher up than almost any other flower.',
    },
    photo: {
      file: 'images/glacier-buttercup.webp',
      credit: 'Hans Hillewaert, CC BY-SA 3.0',
      source: 'File:Ranunculus glacialis (habitus).jpg',
    },
  },
  {
    id: 'shepherds-purse',
    latin: 'Capsella bursa-pastoris',
    kind: 'flower',
    name: { fi: 'Lutukka', sv: 'Lomme', en: 'Shepherd\'s purse' },
    fact: {
      fi: 'Pihojen ja peltojen kasvi, jonka pienet hedelmät ovat sydämen tai kukkaron muotoiset.',
      sv: 'En växt på gårdar och åkrar vars små frukter är formade som hjärtan eller börsar.',
      en: 'A plant of yards and fields whose small fruits are shaped like hearts or purses.',
    },
    photo: {
      file: 'images/shepherds-purse.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Capsella bursa-pastoris 002.JPG',
    },
  },
  {
    id: 'hop',
    latin: 'Humulus lupulus',
    kind: 'flower',
    name: { fi: 'Humala', sv: 'Humle', en: 'Common hop' },
    fact: {
      fi: 'Köynnös, joka kiertyy aina myötäpäivään. Emikukintojen "käpyjä" käytetään oluen mausteena.',
      sv: 'En klätterväxt som alltid vrider sig medurs. Honplantans "kottar" används som ölkrydda.',
      en: 'A climber that always twines clockwise. The "cones" of the female plant are used to flavour beer.',
    },
    photo: {
      file: 'images/hop.webp',
      credit: 'Hagen Graebner, CC BY-SA 2.5',
      source: 'File:Hopfen1.jpg',
    },
  },
  {
    id: 'stags-horn-clubmoss',
    latin: 'Lycopodium clavatum',
    name: { fi: 'Katinlieko', sv: 'Mattlummer', en: 'Stag\'s-horn clubmoss' },
    fact: {
      fi: 'Metsässä pitkinä suikeroina kasvava itiökasvi, jonka itiötähkät nousevat pareittain. Kasvaa hyvin hitaasti.',
      sv: 'En sporväxt som kryper i långa revor i skogen, med sporax som reser sig parvis. Växer mycket långsamt.',
      en: 'A spore plant that creeps through forests in long runners, with spore cones standing in pairs. It grows very slowly.',
    },
    photo: {
      file: 'images/stags-horn-clubmoss.webp',
      credit: 'Bernd Haynold, CC BY-SA 3.0',
      source: 'File:Lycopodium clavatum 151207.jpg',
    },
  },
  {
    id: 'male-fern',
    latin: 'Dryopteris filix-mas',
    name: { fi: 'Kivikkoalvejuuri', sv: 'Träjon', en: 'Male fern' },
    fact: {
      fi: 'Suuri suppilomainen saniainen, jonka lehtien alla on kaksi riviä pyöreitä itiöpesäkkeitä.',
      sv: 'En stor trattformad ormbunke med två rader runda sporgömmen under bladflikarna.',
      en: 'A large, funnel-shaped fern with two rows of round spore cases under its leaflets.',
    },
    photo: {
      file: 'images/male-fern.webp',
      credit: 'Johann Jaritz, CC BY-SA 4.0',
      source: 'File:Pörtschach Winklern 10.-Oktober-Straße 69 Echter Wurmfarn 21062024 1142.jpg',
    },
  },
  {
    id: 'maidenhair-spleenwort',
    latin: 'Asplenium trichomanes',
    name: { fi: 'Tummaraunioinen', sv: 'Svartbräken', en: 'Maidenhair spleenwort' },
    fact: {
      fi: 'Kallionrakojen pieni saniainen, jolla on kiiltävän musta lehtiruoti ja pyöreät lehdykät.',
      sv: 'En liten ormbunke i bergsskrevor med glänsande svart bladskaft och runda småblad.',
      en: 'A small fern of rock crevices with a shiny black stalk and rounded leaflets.',
    },
    photo: {
      file: 'images/maidenhair-spleenwort.webp',
      credit: 'Archenzo, CC BY-SA 3.0',
      source: 'File:Asplenium trichomanes.JPG',
    },
  },
  {
    id: 'glittering-wood-moss',
    latin: 'Hylocomium splendens',
    name: { fi: 'Metsäkerrossammal', sv: 'Husmossa', en: 'Glittering wood moss' },
    fact: {
      fi: 'Metsän yleinen sammal, jonka verso kasvaa joka vuosi uuden kerroksen portaittain.',
      sv: 'En vanlig skogsmossa vars skott får en ny våning varje år, som en trappa.',
      en: 'A common forest moss whose shoots add a new layer every year, like steps.',
    },
    photo: {
      file: 'images/glittering-wood-moss.webp',
      credit: 'Walter Siegmund, CC BY-SA 3.0',
      source: 'File:Hylocomium splendens 1448.JPG',
    },
  },
  {
    id: 'red-stemmed-feathermoss',
    latin: 'Pleurozium schreberi',
    name: { fi: 'Seinäsammal', sv: 'Väggmossa', en: 'Red-stemmed feathermoss' },
    fact: {
      fi: 'Kangasmetsien yleisin sammal. Varsi on punainen. Sitä on käytetty hirsiseinien rakojen tilkkeenä.',
      sv: 'Den vanligaste mossan på hedmark. Stammen är röd. Användes förr för att täta timmerväggar.',
      en: 'The most common moss of heath forests, with a red stem. It was used to seal gaps in log walls.',
    },
    photo: {
      file: 'images/red-stemmed-feathermoss.webp',
      credit: 'Dickbauch, CC BY-SA 2.5',
      source: 'File:Moos 4 db.jpg',
    },
  },
  {
    id: 'thrift',
    latin: 'Armeria maritima',
    kind: 'flower',
    name: { fi: 'Laukkaneilikka', sv: 'Trift', en: 'Thrift' },
    fact: {
      fi: 'Merenrantojen vaaleanpunainen kukkapallo, joka nousee heinämäisestä lehtimättäästä.',
      sv: 'Ett rosa blomklot på havsstränder som reser sig ur en gräslik bladtuva.',
      en: 'A pink flower ball of sea shores that rises from a grass-like cushion of leaves.',
    },
    photo: {
      file: 'images/thrift.webp',
      credit: 'Wilson44691, CC0',
      source: 'File:Armeria maritima Dunnet Head.jpg',
    },
  },
  {
    id: 'crab-brittlegill',
    latin: 'Russula xerampelina',
    kind: 'fungus',
    name: { fi: 'Sillihapero', sv: 'Sillkremla', en: 'Crab brittlegill' },
    fact: {
      fi: 'Tummanpunainen hapero, joka tuoksuu varsinkin vanhana silliltä. Jalka on usein punertava ja ruskistuu.',
      sv: 'En mörkröd kremla som doftar sill, särskilt som gammal. Foten är ofta rödaktig och blir brun.',
      en: 'A dark red brittlegill that smells of herring, especially when old. Its stem is often reddish and bruises brown.',
    },
    photo: {
      file: 'images/crab-brittlegill.webp',
      credit: 'Ron Pastorino (Ronpast), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2011-11-08 Russula xerampelina (Schaeff.) Fr 180998 mod.jpg',
    },
  },
  {
    id: 'horse-mushroom',
    latin: 'Agaricus arvensis',
    kind: 'fungus',
    name: { fi: 'Peltoherkkusieni', sv: 'Snöbollschampinjon', en: 'Horse mushroom' },
    fact: {
      fi: 'Suuri valkoinen herkkusieni, joka kellertyy ja tuoksuu anikselta. Älä sekoita valkokärpässieneen.',
      sv: 'En stor vit champinjon som gulnar och doftar anis. Förväxla den inte med vit flugsvamp.',
      en: 'A large white mushroom that yellows and smells of aniseed. Do not confuse it with the destroying angel.',
    },
    photo: {
      file: 'images/horse-mushroom.webp',
      credit: 'walt sturgeon (Mycowalt), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2012-10-09 Agaricus arvensis Schaeff 270481.jpg',
    },
  },
  {
    id: 'sheathed-woodtuft',
    latin: 'Kuehneromyces mutabilis',
    kind: 'fungus',
    name: { fi: 'Koivunkantosieni', sv: 'Föränderlig tofsskivling', en: 'Sheathed woodtuft' },
    fact: {
      fi: 'Kasvaa tiheinä ryhminä kannoilla. Lakki on kaksivärinen. Tappavan myrkyllinen myrkkynääpikkä on sen näköislaji.',
      sv: 'Växer i täta klungor på stubbar. Hatten är tvåfärgad. Den dödligt giftiga gifthättingen är en dubbelgångare.',
      en: 'It grows in dense clusters on stumps. Its cap is two-toned. The deadly funeral bell is a look-alike.',
    },
    photo: {
      file: 'images/sheathed-woodtuft.webp',
      credit: 'Achim Lammerts (Syntaxys), CC BY-SA 4.0',
      source: 'File:2025-10-11 D500-920 Achim-Lammerts Kuehneromyces-mutabilis.jpg',
    },
  },
  {
    id: 'red-cracking-bolete',
    latin: 'Xerocomellus chrysenteron',
    kind: 'fungus',
    name: { fi: 'Ruututatti', sv: 'Rutsopp', en: 'Red cracking bolete' },
    fact: {
      fi: 'Tatti, jonka ruskea lakki halkeilee ruutuihin ja paljastaa punertavan pinnan. Malto sinistyy.',
      sv: 'En sopp vars bruna hatt spricker upp i rutor med rödaktig botten. Köttet blånar.',
      en: 'A bolete whose brown cap cracks into squares showing reddish flesh. It bruises blue.',
    },
    photo: {
      file: 'images/red-cracking-bolete.webp',
      credit: 'EmillimeS, CC BY-SA 4.0',
      source: 'File:Xerocomellus chrysenteron; 100 9034.jpg',
    },
  },
  {
    id: 'dyers-polypore',
    latin: 'Phaeolus schweinitzii',
    kind: 'fungus',
    name: { fi: 'Karhunkääpä', sv: 'Grovticka', en: 'Dyer\'s polypore' },
    fact: {
      fi: 'Havupuiden juurilla kasvava samettinen ruskeankeltainen kääpä. Sillä on värjätty lankoja.',
      sv: 'En sammetslen brungul ticka vid barrträds rötter. Har använts för att färga garn.',
      en: 'A velvety brownish-yellow bracket at the base of conifers. It has been used to dye yarn.',
    },
    photo: {
      file: 'images/dyers-polypore.webp',
      credit: 'Timothy A. Peden, CC BY-SA 4.0',
      source: 'File:A large Phaeolus schweinitzii.jpg',
    },
  },
  {
    id: 'peppery-bolete',
    latin: 'Chalciporus piperatus',
    kind: 'fungus',
    name: { fi: 'Äikätatti', sv: 'Pepparsopp', en: 'Peppery bolete' },
    fact: {
      fi: 'Pieni kuparinruskea tatti, jonka pillit ovat ruosteenpunaiset. Maistuu kirpeältä kuin pippuri.',
      sv: 'En liten kopparbrun sopp med rostfärgade rör. Smakar skarpt som peppar.',
      en: 'A small coppery-brown bolete with rusty pores. It tastes hot like pepper.',
    },
    photo: {
      file: 'images/peppery-bolete.webp',
      credit: 'thinker, Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2012-08-05 Chalciporus piperatus (Bull.) Bataille 265048.jpg',
    },
  },
  {
    id: 'granulated-bolete',
    latin: 'Suillus granulatus',
    kind: 'fungus',
    name: { fi: 'Jyvästatti', sv: 'Grynsopp', en: 'Granulated bolete' },
    fact: {
      fi: 'Mäntyjen tatti, jonka jalan yläosassa on pieniä jyväsiä. Nuorista pilleistä tihkuu maitomaisia pisaroita.',
      sv: 'En sopp under tallar med små korn upptill på foten. Unga rör droppar mjölkaktig vätska.',
      en: 'A bolete of pines with tiny granules on the upper stem. Its young pores ooze milky drops.',
    },
    photo: {
      file: 'images/granulated-bolete.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Körnchen-Röhrling Suillus granulatus 1.jpg',
    },
  },
  {
    id: 'blackening-waxcap',
    latin: 'Hygrocybe conica',
    kind: 'fungus',
    name: { fi: 'Kartiovahakas', sv: 'Toppvaxskivling', en: 'Blackening waxcap' },
    fact: {
      fi: 'Niittyjen kartiolakkinen, oranssinpunainen sieni, joka mustuu vanhetessaan ja kosketuksesta.',
      sv: 'En spetshattad, orangeröd svamp på ängar som svartnar med åldern och vid beröring.',
      en: 'A cone-capped, orange-red mushroom of grassland that turns black with age and when touched.',
    },
    photo: {
      file: 'images/blackening-waxcap.webp',
      credit: 'Taka, CC BY 2.5',
      source: 'File:Hygrocybe conica (2005 11 07) 1.jpg',
    },
  },
  {
    id: 'violet-webcap',
    latin: 'Cortinarius violaceus',
    kind: 'fungus',
    name: { fi: 'Violettiseitikki', sv: 'Lövviolspindling', en: 'Violet webcap' },
    fact: {
      fi: 'Tummanvioletti, nukkapintainen ja harvinainen metsäsieni.',
      sv: 'En mörkviolett, filtig och sällsynt skogssvamp.',
      en: 'A dark violet, felty and rare forest mushroom.',
    },
    photo: {
      file: 'images/violet-webcap.webp',
      credit: 'Dan Molter (shroomydan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2008-08-22 Cortinarius violaceus (L.) Gray 18241 crop.jpg',
    },
  },
  {
    id: 'fairy-ring-mushroom',
    latin: 'Marasmius oreades',
    kind: 'fungus',
    name: { fi: 'Nurminahikas', sv: 'Nejlikbroskskivling', en: 'Fairy ring mushroom' },
    fact: {
      fi: 'Nurmikoiden pieni ruskehtava sieni, joka kasvaa usein suurina noidankehinä.',
      sv: 'En liten brunaktig svamp i gräsmattor som ofta växer i stora häxringar.',
      en: 'A small tan mushroom of lawns that often grows in large fairy rings.',
    },
    photo: {
      file: 'images/fairy-ring-mushroom.webp',
      credit: 'Strobilomyces, CC BY-SA 3.0',
      source: 'File:Marasmius oreades garden 050829B.JPG',
    },
  },
  {
    id: 'common-bonnet',
    latin: 'Mycena galericulata',
    kind: 'fungus',
    name: { fi: 'Poimuhiippo', sv: 'Rynkhätta', en: 'Common bonnet' },
    fact: {
      fi: 'Kannoilla ryhmissä kasvava harmaanruskea, kellomainen sieni, jonka lakissa on poimuja.',
      sv: 'En gråbrun, klockformad svamp i grupper på stubbar, med rynkig hatt.',
      en: 'A grey-brown, bell-shaped mushroom that grows in groups on stumps and has a wrinkled cap.',
    },
    photo: {
      file: 'images/common-bonnet.webp',
      credit: 'Dan Molter (shroomydan), CC BY-SA 3.0',
      source: 'File:Mycena 60303.jpg',
    },
  },
  {
    id: 'bleeding-fairy-helmet',
    latin: 'Mycena haematopus',
    kind: 'fungus',
    name: { fi: 'Hurmehiippo', sv: 'Blodhätta', en: 'Bleeding fairy helmet' },
    fact: {
      fi: 'Lahopuun pieni sieni, jonka katkaistusta jalasta tihkuu tummanpunaista nestettä.',
      sv: 'En liten svamp på murken ved vars brutna fot ger mörkröd saft.',
      en: 'A small mushroom of rotting wood whose broken stem bleeds dark red juice.',
    },
    photo: {
      file: 'images/bleeding-fairy-helmet.webp',
      credit: 'Dan Molter (shroomydan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Mycena haematopus 64089.jpg',
    },
  },
  {
    id: 'glistening-inkcap',
    latin: 'Coprinellus micaceus',
    kind: 'fungus',
    name: { fi: 'Kiillemustesieni', sv: 'Glitterbläcksvamp', en: 'Glistening inkcap' },
    fact: {
      fi: 'Kasvaa tiheinä ryhminä kannoilla. Nuoressa ruskeassa lakissa on kimaltelevia hiukkasia.',
      sv: 'Växer i täta klungor vid stubbar. Den unga bruna hatten har glittrande korn.',
      en: 'It grows in dense clusters on stumps. The young brown cap is dusted with glittering grains.',
    },
    photo: {
      file: 'images/glistening-inkcap.webp',
      credit: 'Achim Lammerts (Syntaxys), CC BY-SA 4.0',
      source: 'File:2026-03-04 Z5-1520 Achim-Lammerts Coprinellus-micaceus.jpg',
    },
  },
  {
    id: 'split-gill',
    latin: 'Schizophyllum commune',
    kind: 'fungus',
    name: { fi: 'Halkiheltta', sv: 'Klyvblad', en: 'Split gill' },
    fact: {
      fi: 'Pieni, harmaanvalkoinen, karvainen viuhkasieni, jonka helttojen reunat ovat halki. Kasvaa lähes kaikkialla maailmassa.',
      sv: 'En liten gråvit, luden solfjäderssvamp vars skivor är kluvna i kanten. Finns nästan i hela världen.',
      en: 'A small, greyish-white, furry fan whose gill edges are split. It grows almost everywhere in the world.',
    },
    photo: {
      file: 'images/split-gill.webp',
      credit: 'Alexey Sergeev (asergeev), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Schizophyllum commune (849610).jpg',
    },
  },
  {
    id: 'common-earthball',
    latin: 'Scleroderma citrinum',
    kind: 'fungus',
    name: { fi: 'Nystymukulakuukunen', sv: 'Gul rottryffel', en: 'Common earthball' },
    fact: {
      fi: 'Perunan näköinen, kellertävä ja rosopintainen pallo, joka on sisältä musta. Myrkyllinen.',
      sv: 'En potatisliknande, gulaktig och skrovlig boll som är svart inuti. Giftig.',
      en: 'A potato-like, yellowish, scaly ball that is black inside. It is poisonous.',
    },
    photo: {
      file: 'images/common-earthball.webp',
      credit: 'Herbert Baker (Herbert Baker), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2009-09-03 Scleroderma citrinum Pers 55647 crop.jpg',
    },
  },
  {
    id: 'candlesnuff-fungus',
    latin: 'Xylaria hypoxylon',
    kind: 'fungus',
    name: { fi: 'Haarasarvisieni', sv: 'Stubbhorn', en: 'Candlesnuff fungus' },
    fact: {
      fi: 'Kantojen pieni, sarvimaisesti haarova sieni, jonka tyvi on musta ja kärjet jauhoisen valkoiset.',
      sv: 'En liten hornlikt grenad svamp på stubbar med svart bas och vitmjöliga spetsar.',
      en: 'A small, antler-like fungus of stumps with a black base and powdery white tips.',
    },
    photo: {
      file: 'images/candlesnuff-fungus.webp',
      credit: 'Norbert Nagel, CC BY-SA 3.0',
      source: 'File:Geweihförmige Holzkeule - Staghorn fungus - Xylaria hypoxylon - 01.jpg',
    },
  },
  {
    id: 'yellow-stagshorn',
    latin: 'Calocera viscosa',
    kind: 'fungus',
    name: { fi: 'Keltasarvikka', sv: 'Gullhorn', en: 'Yellow stagshorn' },
    fact: {
      fi: 'Kirkkaankeltainen, haarova ja kumimainen sieni havupuiden kannoilla.',
      sv: 'En klargul, grenad och gummiartad svamp på barrträdsstubbar.',
      en: 'A bright yellow, branching, rubbery fungus on conifer stumps.',
    },
    photo: {
      file: 'images/yellow-stagshorn.webp',
      credit: 'Dohduhdah, public domain',
      source: 'File:Fungus-IMG 3896.JPG',
    },
  },
  {
    id: 'verdigris-roundhead',
    latin: 'Stropharia aeruginosa',
    kind: 'fungus',
    name: { fi: 'Viherkaulussieni', sv: 'Ärggrön kragskivling', en: 'Verdigris roundhead' },
    fact: {
      fi: 'Limainen, sinivihreä sieni, jonka lakissa on valkoisia hiutaleita. Kellastuu vanhetessaan.',
      sv: 'En slemmig, blågrön svamp med vita flagor på hatten. Gulnar med åldern.',
      en: 'A slimy, blue-green mushroom with white flecks on its cap. It turns yellowish with age.',
    },
    photo: {
      file: 'images/verdigris-roundhead.webp',
      credit: 'Anneli Salo; derivative work: Ak ccm, CC BY-SA 3.0',
      source: 'File:2011-09-24 Stropharia aeruginosa crop.jpg',
    },
  },
  {
    id: 'ring-amanita',
    latin: 'Amanita citrina',
    kind: 'fungus',
    name: { fi: 'Keltakärpässieni', sv: 'Vitgul flugsvamp', en: 'False death cap' },
    fact: {
      fi: 'Vaaleankeltainen kärpässieni, joka tuoksuu raa\'alta perunalta. Voi sekoittaa tappavan myrkylliseen kavalakärpässieneen.',
      sv: 'En blekgul flugsvamp som luktar rå potatis. Kan förväxlas med den dödligt giftiga lömska flugsvampen.',
      en: 'A pale yellow amanita that smells of raw potato. It can be confused with the deadly death cap.',
    },
    photo: {
      file: 'images/ring-amanita.webp',
      credit: 'Daniel Eriksson, CC BY 4.0',
      source: 'File:Young Amanita citrina.jpg',
    },
  },
  {
    id: 'funeral-bell',
    latin: 'Galerina marginata',
    kind: 'fungus',
    name: { fi: 'Myrkkynääpikkä', sv: 'Gifthätting', en: 'Funeral bell' },
    fact: {
      fi: 'Pieni ruskea lahopuun sieni, jossa on samaa tappavaa myrkkyä kuin kavalakärpässienessä.',
      sv: 'En liten brun svamp på murken ved med samma dödliga gift som lömsk flugsvamp.',
      en: 'A small brown mushroom of rotting wood with the same deadly poison as the death cap.',
    },
    photo: {
      file: 'images/funeral-bell.webp',
      credit: 'Dan Molter (shroomydan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Galerina marginata 61108.jpg',
    },
  },
  {
    id: 'star-tipped-lichen',
    latin: 'Cladonia stellaris',
    name: { fi: 'Palleroporonjäkälä', sv: 'Fönsterlav', en: 'Star-tipped reindeer lichen' },
    fact: {
      fi: 'Kuivien kankaiden vaalea jäkälä, joka kasvaa pallomaisina tupsuina. Tärkeää poron talviravintoa.',
      sv: 'En ljus lav på torra hedar som växer i klotrunda tofsar. Viktig vinterföda för renar.',
      en: 'A pale lichen of dry heaths that grows in rounded tufts. It is important winter food for reindeer.',
    },
    photo: {
      file: 'images/star-tipped-lichen.webp',
      credit: 'Alberto Salguero, CC BY-SA 3.0',
      source: 'File:Cladonia stellaris habito.jpg',
    },
  },
  {
    id: 'lungwort-lichen',
    latin: 'Lobaria pulmonaria',
    name: { fi: 'Raidankeuhkojäkälä', sv: 'Lunglav', en: 'Tree lungwort' },
    fact: {
      fi: 'Vanhojen metsien suurilehtinen jäkälä, jonka kuoppainen pinta muistuttaa keuhkoa. Märkänä kirkkaanvihreä.',
      sv: 'En storbladig lav i gammal skog vars gropiga yta liknar en lunga. Klargrön när den är våt.',
      en: 'A large leafy lichen of old forests whose pitted surface looks like a lung. It is bright green when wet.',
    },
    photo: {
      file: 'images/lungwort-lichen.webp',
      credit: 'Bernd Haynold, CC BY-SA 3.0',
      source: 'File:Lobaria pulmonaria 010108c.jpg',
    },
  },
  {
    id: 'map-lichen',
    latin: 'Rhizocarpon geographicum',
    name: { fi: 'Keltakarttajäkälä', sv: 'Kartlav', en: 'Map lichen' },
    fact: {
      fi: 'Kivien kellanvihreä, mustarajainen jäkälä, joka näyttää kartalta. Kasvaa alle millin vuodessa.',
      sv: 'En gulgrön lav på sten med svarta gränser, som en karta. Växer mindre än en millimeter per år.',
      en: 'A yellow-green lichen on rocks with black borders, like a map. It grows less than a millimetre a year.',
    },
    photo: {
      file: 'images/map-lichen.webp',
      credit: 'Tigerente, CC BY-SA 3.0',
      source: 'File:Rhizocarpon geographicum on quartz.jpg',
    },
  },
  {
    id: 'american-beech',
    latin: 'Fagus grandifolia',
    kind: 'tree',
    name: { fi: 'Amerikanpyökki', sv: 'Amerikansk bok', en: 'American beech' },
    unverified: ['sv'],
    fact: {
      fi: 'Sileä- ja harmaarunkoinen lehtipuu. Pähkinät ovat karhujen ja oravien herkkua.',
      sv: 'Ett lövträd med slät, grå stam. Nötterna är en läckerhet för björnar och ekorrar.',
      en: 'A broadleaf tree with a smooth, grey trunk. Its nuts are a favourite of bears and squirrels.',
    },
    photo: {
      file: 'images/american-beech.webp',
      credit: 'Marqqq, CC BY-SA 3.0',
      source: 'File:Beech with Branches.jpg',
    },
  },
  {
    id: 'ponderosa-pine',
    latin: 'Pinus ponderosa',
    kind: 'tree',
    name: { fi: 'Keltamänty', sv: 'Gultall', en: 'Ponderosa pine' },
    fact: {
      fi: 'Lännen korkea mänty, jonka vanha oranssinruskea kuori on laattoina ja tuoksuu vaniljalta.',
      sv: 'En hög tall i väst vars gamla orangebruna bark ligger i plattor och doftar vanilj.',
      en: 'A tall western pine whose old orange-brown bark forms plates and smells of vanilla.',
    },
    photo: {
      file: 'images/ponderosa-pine.webp',
      credit: 'Mitch from Costa Mesa, CA, USA, CC BY-SA 2.0',
      source: 'File:Pinus ponderosa benthamiana San Gorgonio.jpg',
    },
  },
  {
    id: 'macadamia',
    latin: 'Macadamia integrifolia',
    kind: 'tree',
    name: { fi: 'Australianpähkinä', sv: 'Makadamia', en: 'Macadamia' },
    unverified: ['sv'],
    fact: {
      fi: 'Sademetsien puu, jonka kovakuoriset pähkinät ovat maailman suosituimpia. Valkoiset kukinnot riippuvat.',
      sv: 'Ett regnskogsträd vars hårdskaliga nötter är populära i hela världen. De vita blomklasarna hänger.',
      en: 'A rainforest tree whose hard-shelled nuts are popular all over the world. Its white flower clusters hang down.',
    },
    photo: {
      file: 'images/macadamia.webp',
      credit: 'Forest & Kim Starr, CC BY 3.0',
      source: 'File:Starr 070112-3410 Macadamia integrifolia.jpg',
    },
  },
  {
    id: 'common-wintergreen',
    latin: 'Pyrola minor',
    kind: 'flower',
    name: { fi: 'Pikkutalvikki', sv: 'Klotpyrola', en: 'Common wintergreen' },
    fact: {
      fi: 'Metsien ikivihreä kasvi, jonka valkoiset tai vaaleanpunaiset kukat ovat lähes pallomaisia.',
      sv: 'En vintergrön skogsväxt med vita eller ljusrosa, nästan klotrunda blommor.',
      en: 'An evergreen forest plant with white or pale pink, almost globe-shaped flowers.',
    },
    photo: {
      file: 'images/common-wintergreen.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Pyrola minor LC0230.jpg',
    },
  },
  {
    id: 'sanicle',
    latin: 'Sanicula europaea',
    kind: 'flower',
    name: { fi: 'Haavayrtti', sv: 'Sårläka', en: 'Sanicle' },
    fact: {
      fi: 'Varjoisten lehtojen kasvi, jolla on pienet pallomaiset kukinnot ja koukkupiikkiset hedelmät.',
      sv: 'En växt i skuggiga lundar med små klotrunda blomhuvuden och frukter med krokiga taggar.',
      en: 'A plant of shady woods with small round flower heads and fruits with hooked bristles.',
    },
    photo: {
      file: 'images/sanicle.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Sanicula europaea 050606.jpg',
    },
  },
  {
    id: 'wood-vetch',
    latin: 'Vicia sylvatica',
    kind: 'flower',
    name: { fi: 'Metsävirna', sv: 'Skogsvicker', en: 'Wood vetch' },
    fact: {
      fi: 'Kiipeävä hernekasvi, jonka valkoisissa kukissa on violetteja suonia.',
      sv: 'En klättrande ärtväxt vars vita blommor har violetta ådror.',
      en: 'A climbing member of the pea family whose white flowers have purple veins.',
    },
    photo: {
      file: 'images/wood-vetch.webp',
      credit: 'Tigerente, CC BY-SA 3.0',
      source: 'File:Vicia sylvatica.jpg',
    },
  },
  {
    id: 'black-spruce',
    latin: 'Picea mariana',
    kind: 'tree',
    name: { fi: 'Mustakuusi', sv: 'Svartgran', en: 'Black spruce' },
    fact: {
      fi: 'Pohjoisten soiden kapea, pienikäpyinen kuusi. Kävyt avautuvat usein metsäpalon jälkeen.',
      sv: 'En smal gran med små kottar på nordliga myrar. Kottarna öppnas ofta efter skogsbrand.',
      en: 'A narrow spruce of northern bogs with small cones. The cones often open after a forest fire.',
    },
    photo: {
      file: 'images/black-spruce.webp',
      credit: 'LBM1948, CC BY-SA 4.0',
      source: 'File:Grands-Jardins NP 08.jpg',
    },
  },
  {
    id: 'southern-live-oak',
    latin: 'Quercus virginiana',
    kind: 'tree',
    name: { fi: 'Virginiantammi', sv: 'Virginiaek', en: 'Southern live oak' },
    unverified: ['sv'],
    fact: {
      fi: 'Etelävaltioiden leveälatvainen, ikivihreä tammi, jonka oksilta riippuu usein harmaata espanjansammalta.',
      sv: 'En bredkronig, städsegrön ek i sydstaterna, ofta draperad med grå spansk mossa.',
      en: 'A broad-crowned evergreen oak of the South, often draped with grey Spanish moss.',
    },
    photo: {
      file: 'images/southern-live-oak.webp',
      credit: 'Ebyabe, CC BY 2.5',
      source: 'File:FL Volusia Oak03.jpg',
    },
  },
  {
    id: 'frogbit',
    latin: 'Hydrocharis morsus-ranae',
    kind: 'flower',
    name: { fi: 'Kilpukka', sv: 'Dyblad', en: 'Frogbit' },
    fact: {
      fi: 'Vedessä kelluva kasvi, jolla on pienet pyöreät lehdet ja kolmiterälehtiset valkoiset kukat.',
      sv: 'En flytande vattenväxt med små runda blad och vita blommor med tre kronblad.',
      en: 'A floating water plant with small round leaves and white three-petalled flowers.',
    },
    photo: {
      file: 'images/frogbit.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:HydrocharisMorsus-ranae2.jpg',
    },
  },
  {
    id: 'white-campion',
    latin: 'Silene latifolia',
    kind: 'flower',
    name: { fi: 'Valkoailakki', sv: 'Vitblära', en: 'White campion' },
    fact: {
      fi: 'Valkokukkainen kasvi, jonka kukat avautuvat illaksi ja houkuttelevat yöperhosia.',
      sv: 'En vitblommig växt vars blommor öppnas till kvällen och lockar nattfjärilar.',
      en: 'A white-flowered plant whose blooms open in the evening to attract moths.',
    },
    photo: {
      file: 'images/white-campion.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Compagnon blanc (Silene latifolia).jpg',
    },
  },
  {
    id: 'common-chickweed',
    latin: 'Stellaria media',
    kind: 'flower',
    name: { fi: 'Pihatähtimö', sv: 'Våtarv', en: 'Common chickweed' },
    fact: {
      fi: 'Puutarhojen matala rikkakasvi, jonka valkoiset terälehdet ovat niin syvään halkinaiset, että viisi näyttää kymmeneltä.',
      sv: 'Ett lågt ogräs i trädgårdar vars vita kronblad är så djupt kluvna att fem ser ut som tio.',
      en: 'A low garden weed whose white petals are so deeply split that five look like ten.',
    },
    photo: {
      file: 'images/common-chickweed.webp',
      credit: 'Kaldari, CC0',
      source: 'File:Kaldari Stellaria media 01.jpg',
    },
  },
  {
    id: 'sheeps-sorrel',
    latin: 'Rumex acetosella',
    kind: 'flower',
    name: { fi: 'Ahosuolaheinä', sv: 'Bergsyra', en: 'Sheep\'s sorrel' },
    fact: {
      fi: 'Kuivien ketojen pieni, punertava kasvi, jonka lehdet ovat keihäänkärjen muotoisia.',
      sv: 'En liten rödaktig växt på torr mark med spjutformade blad.',
      en: 'A small reddish plant of dry ground with spearhead-shaped leaves.',
    },
    photo: {
      file: 'images/sheeps-sorrel.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20160508Rumex acetosella.jpg',
    },
  },
  {
    id: 'bird-in-a-bush',
    latin: 'Corydalis solida',
    kind: 'flower',
    name: { fi: 'Pystykiurunkannus', sv: 'Stor nunneört', en: 'Bird-in-a-bush' },
    fact: {
      fi: 'Kevään purppurainen lehtokasvi, jonka jokaisella kukalla on pitkä kannus. Kasvi on myrkyllinen.',
      sv: 'En purpurfärgad vårväxt i lundar där varje blomma har en lång sporre. Växten är giftig.',
      en: 'A purple spring plant of rich woods; each flower has a long spur. The plant is poisonous.',
    },
    photo: {
      file: 'images/bird-in-a-bush.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 4.0',
      source: 'File:Corydalis solida sl12.jpg',
    },
  },
  {
    id: 'lady-fern',
    latin: 'Athyrium filix-femina',
    name: { fi: 'Hiirenporras', sv: 'Majbräken', en: 'Lady fern' },
    fact: {
      fi: 'Suuri, hienoliuskainen ja vaaleanvihreä saniainen kosteissa metsissä. Itiöpesäkkeet ovat koukkumaisia.',
      sv: 'En stor, finflikig och ljusgrön ormbunke i fuktig skog. Sporgömmena är kroklika.',
      en: 'A large, finely cut, pale green fern of damp woods. Its spore cases are hook-shaped.',
    },
    photo: {
      file: 'images/lady-fern.webp',
      credit: 'MPF, CC BY 2.5',
      source: 'File:Athyrium filix-femina0.jpg',
    },
  },
  {
    id: 'sea-campion',
    latin: 'Silene uniflora',
    kind: 'flower',
    name: { fi: 'Merikohokki', sv: 'Strandglim', en: 'Sea campion' },
    fact: {
      fi: 'Merenrantojen matala kohokki, jolla on valkoiset kukat ja palleromainen verhiö.',
      sv: 'En låg glim vid havsstränder med vita blommor och uppblåst foder.',
      en: 'A low campion of sea shores with white flowers and an inflated base.',
    },
    photo: {
      file: 'images/sea-campion.webp',
      credit: 'Ixitixel, CC BY-SA 3.0',
      source: 'File:Silene uniflora (Flower).jpg',
    },
  },
  {
    id: 'bare-toothed-brittlegill',
    latin: 'Russula vesca',
    kind: 'fungus',
    name: { fi: 'Palterohapero', sv: 'Kantkremla', en: 'Bare-toothed brittlegill' },
    fact: {
      fi: 'Hapero, jonka vaaleanpunaruskean lakin reuna jää usein vajaaksi niin, että heltat näkyvät.',
      sv: 'En kremla vars rosabruna hatthud ofta är för kort så att skivornas kanter syns.',
      en: 'A brittlegill whose pinkish-brown cap skin often stops short, leaving the gill edges showing.',
    },
    photo: {
      file: 'images/bare-toothed-brittlegill.webp',
      credit: 'MichalPL, CC BY-SA 4.0',
      source: 'File:Bare-toothed Russula (Russula vesca) in Tychy (Paprocany), Silesian Voivodeship, Poland, August 2022.jpg',
    },
  },
  {
    id: 'yellow-milkcap',
    latin: 'Lactarius scrobiculatus',
    kind: 'fungus',
    name: { fi: 'Isovoirousku', sv: 'Svavelriska', en: 'Yellow bearded milkcap' },
    fact: {
      fi: 'Suuri keltainen, tahmea rousku. Valkoinen maitiaisneste muuttuu nopeasti rikinkeltaiseksi.',
      sv: 'En stor gul, klibbig riska. Den vita mjölksaften blir snabbt svavelgul.',
      en: 'A large yellow, sticky milkcap. Its white milk quickly turns sulphur yellow.',
    },
    photo: {
      file: 'images/yellow-milkcap.webp',
      credit: 'Pavel N., CC BY-SA 3.0',
      source: 'File:Lactarius scrobiculatus.JPG',
    },
  },
  {
    id: 'herald-of-winter',
    latin: 'Hygrophorus hypothejus',
    kind: 'fungus',
    name: { fi: 'Hallavahakas', sv: 'Frostvaxskivling', en: 'Herald of winter' },
    fact: {
      fi: 'Mäntymetsien limalakkinen sieni, joka nousee vasta ensimmäisten pakkasten aikaan.',
      sv: 'En svamp i tallskog med slemmig hatt som kommer först vid de första frostnätterna.',
      en: 'A slimy-capped mushroom of pine woods that appears only around the first frosts.',
    },
    photo: {
      file: 'images/herald-of-winter.webp',
      credit: 'Ripa, public domain',
      source: 'File:Hygrophorus hypothejus 1.jpg',
    },
  },
  {
    id: 'deer-mushroom',
    latin: 'Pluteus cervinus',
    kind: 'fungus',
    name: { fi: 'Koivulahorusokas', sv: 'Hjortskölding', en: 'Deer mushroom' },
    fact: {
      fi: 'Lahopuun ruskealakkinen sieni, jonka heltat muuttuvat valkoisista vaaleanpunaisiksi.',
      sv: 'En brunhattad svamp på murken ved vars skivor går från vitt till rosa.',
      en: 'A brown-capped mushroom of rotting wood whose gills turn from white to pink.',
    },
    photo: {
      file: 'images/deer-mushroom.webp',
      credit: 'Stu\'s Images, CC BY-SA 3.0',
      source: 'File:Pluteus cervinus, Deer Shield, UK.jpg',
    },
  },
  {
    id: 'witches-butter',
    latin: 'Exidia glandulosa',
    kind: 'fungus',
    name: { fi: 'Nystyhytykkä', sv: 'Vårtkrös', en: 'Witches\' butter' },
    fact: {
      fi: 'Musta, hyytelömäinen ja poimuileva sieni kuolleilla lehtipuun oksilla.',
      sv: 'En svart, geléartad och veckad svamp på döda lövträdsgrenar.',
      en: 'A black, jelly-like, wrinkled fungus on dead branches of broadleaf trees.',
    },
    photo: {
      file: 'images/witches-butter.webp',
      credit: 'Dan Molter (shroomydan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Exidia glandulosa 74739.jpg',
    },
  },
  {
    id: 'thimble-morel',
    latin: 'Verpa bohemica',
    kind: 'fungus',
    name: { fi: 'Poimukellomörsky', sv: 'Vindlad klockmurkla', en: 'Wrinkled thimble cap' },
    fact: {
      fi: 'Kevään sieni, jonka ruskea poimuinen lakki on kiinni jalassa vain kärjestään, kuin sormustin.',
      sv: 'En vårsvamp vars bruna veckade hatt bara sitter fast i toppen, som en fingerborg.',
      en: 'A spring mushroom whose brown, wrinkled cap is attached only at the top, like a thimble.',
    },
    photo: {
      file: 'images/thimble-morel.webp',
      credit: 'Jason Hollinger, CC BY-SA 3.0',
      source: 'File:Verpa bohemica1.jpg',
    },
  },
  {
    id: 'bluebell',
    latin: 'Hyacinthoides non-scripta',
    kind: 'flower',
    name: { fi: 'Englanninsinililja', sv: 'Engelsk klockhyacint', en: 'Bluebell' },
    fact: {
      fi: 'Sininen sipulikasvi, joka peittää keväisin lehtimetsien pohjan. Kukinto nuokkuu sivulle.',
      sv: 'En blå lökväxt som täcker lövskogens golv på våren. Blomställningen hänger åt sidan.',
      en: 'A blue bulb plant that carpets woodland floors in spring. Its flower spike droops to one side.',
    },
    photo: {
      file: 'images/bluebell.webp',
      credit: 'Eddi Laumanns aka RX-Guru, CC BY-SA 3.0',
      source: 'File:German Hyacinthoides non-scripta.jpg',
    },
  },
  {
    id: 'martagon-lily',
    latin: 'Lilium martagon',
    kind: 'flower',
    name: { fi: 'Varjolilja', sv: 'Krollilja', en: 'Martagon lily' },
    fact: {
      fi: 'Korkea lilja, jonka vaaleanpunaiset, täplikkäät terälehdet kaartuvat taaksepäin kuin turbaani.',
      sv: 'En hög lilja vars rosa, prickiga kronblad böjs bakåt som en turban.',
      en: 'A tall lily whose pink, spotted petals curl back like a turban.',
    },
    photo: {
      file: 'images/martagon-lily.webp',
      credit: 'Hans Hillewaert, CC BY-SA 3.0',
      source: 'File:Lilium martagon (flower).jpg',
    },
  },
  {
    id: 'white-false-hellebore',
    latin: 'Veratrum album',
    kind: 'flower',
    name: { fi: 'Valkopärskäjuuri', sv: 'Vit nysrot', en: 'White false hellebore' },
    fact: {
      fi: 'Suuri, poimulehtinen vuoriniittyjen kasvi. Hyvin myrkyllinen.',
      sv: 'En stor växt på bergsängar med veckade blad. Mycket giftig.',
      en: 'A big mountain meadow plant with pleated leaves. It is very poisonous.',
    },
    photo: {
      file: 'images/white-false-hellebore.webp',
      credit: 'Patrice78500, CC BY-SA 3.0',
      source: 'File:Veratrum album en Chartreuse.jpg',
    },
  },
  {
    id: 'fly-orchid',
    latin: 'Ophrys insectifera',
    kind: 'flower',
    name: { fi: 'Kimalaisorho', sv: 'Flugblomster', en: 'Fly orchid' },
    fact: {
      fi: 'Kämmekkä, jonka kukka näyttää ja tuoksuu hyönteisnaaraalta. Pölyttäjäkoiraat erehtyvät.',
      sv: 'En orkidé vars blomma ser ut och doftar som en insektshona. Hanar luras att pollinera den.',
      en: 'An orchid whose flower looks and smells like a female insect. Males are tricked into pollinating it.',
    },
    photo: {
      file: 'images/fly-orchid.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Ophrys insectifera - Niitvälja2-crop.jpg',
    },
  },
  {
    id: 'military-orchid',
    latin: 'Orchis militaris',
    kind: 'flower',
    name: { fi: 'Soikkokämmekkä', sv: 'Johannesnycklar', en: 'Military orchid' },
    fact: {
      fi: 'Vaaleanpunainen kämmekkä, jonka kukassa näkyy kypäräpäinen pieni ukkeli.',
      sv: 'En rosa orkidé vars blomma liknar en liten gubbe med hjälm.',
      en: 'A pink orchid whose flower looks like a little man in a helmet.',
    },
    photo: {
      file: 'images/military-orchid.webp',
      credit: 'Kristian Pikner, CC BY-SA 4.0',
      source: 'File:Hall käpp - Orchis militaris.jpg',
    },
  },
  {
    id: 'broad-leaved-helleborine',
    latin: 'Epipactis helleborine',
    kind: 'flower',
    name: { fi: 'Lehtoneidonvaippa', sv: 'Skogsknipprot', en: 'Broad-leaved helleborine' },
    fact: {
      fi: 'Metsien kämmekkä, jonka vihertävänpunertavat kukat houkuttelevat ampiaisia.',
      sv: 'En skogsorkidé vars grönröda blommor lockar getingar.',
      en: 'A woodland orchid whose greenish-purple flowers attract wasps.',
    },
    photo: {
      file: 'images/broad-leaved-helleborine.webp',
      credit: 'TU-nor, CC BY-SA 4.0',
      source: 'File:Epipactis helleborine subsp. neerlandica.jpg',
    },
  },
  {
    id: 'birds-nest-orchid',
    latin: 'Neottia nidus-avis',
    kind: 'flower',
    name: { fi: 'Pesäjuuri', sv: 'Nästrot', en: 'Bird\'s-nest orchid' },
    fact: {
      fi: 'Kauttaaltaan ruskea kämmekkä ilman lehtivihreää. Saa ravintonsa sieniltä.',
      sv: 'En helt brun orkidé utan klorofyll. Får sin näring från svampar.',
      en: 'An all-brown orchid without green pigment. It gets its food from fungi.',
    },
    photo: {
      file: 'images/birds-nest-orchid.webp',
      credit: 'Jernej Kavšek, CC BY-SA 3.0',
      source: 'File:Neottia nidus—avis.jpg',
    },
  },
  {
    id: 'ghost-orchid',
    latin: 'Epipogium aphyllum',
    kind: 'flower',
    name: { fi: 'Metsänemä', sv: 'Skogsfru', en: 'Ghost orchid' },
    fact: {
      fi: 'Harvinainen lehdetön kämmekkä, joka voi pysyä maan alla vuosia ennen kuin kukkii.',
      sv: 'En sällsynt orkidé utan blad som kan stanna under jorden i åratal innan den blommar.',
      en: 'A rare leafless orchid that can stay underground for years before flowering.',
    },
    photo: {
      file: 'images/ghost-orchid.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Epipogium aphyllum - Jõhvi- crop.jpg',
    },
  },
  {
    id: 'red-helleborine',
    latin: 'Cephalanthera rubra',
    kind: 'flower',
    name: { fi: 'Punavalkku', sv: 'Röd skogslilja', en: 'Red helleborine' },
    fact: {
      fi: 'Harvinainen kalkkimaiden kämmekkä, jolla on kirkkaan ruusunpunaiset kukat.',
      sv: 'En sällsynt orkidé på kalkmark med klart rosenröda blommor.',
      en: 'A rare orchid of limy soils with bright rose-pink flowers.',
    },
    photo: {
      file: 'images/red-helleborine.webp',
      credit: 'Olivier Pichard, CC BY-SA 3.0',
      source: 'File:Cephalanthera rubra catena-rangeval 55 170602 2.JPG',
    },
  },
  {
    id: 'spear-thistle',
    latin: 'Cirsium vulgare',
    kind: 'flower',
    name: { fi: 'Piikkiohdake', sv: 'Vägtistel', en: 'Spear thistle' },
    fact: {
      fi: 'Hyvin piikikäs ohdake, jonka suuret punavioletit kukat ovat kimalaisten suosiossa.',
      sv: 'En mycket taggig tistel vars stora rödlila blommor lockar humlor.',
      en: 'A very spiny thistle whose large purple flowers are loved by bumblebees.',
    },
    photo: {
      file: 'images/spear-thistle.webp',
      credit: 'Sciadopitys from UK, CC BY-SA 2.0',
      source: 'File:Cirsium vulgare Harthope.jpg',
    },
  },
  {
    id: 'welted-thistle',
    latin: 'Carduus crispus',
    kind: 'flower',
    name: { fi: 'Kyläkarhiainen', sv: 'Krustistel', en: 'Welted thistle' },
    fact: {
      fi: 'Korkea ohdakemainen kasvi, jonka vartta reunustavat piikikkäät siivet.',
      sv: 'En hög tistellik växt vars stjälk har taggiga vingar.',
      en: 'A tall thistle-like plant with spiny wings along its stem.',
    },
    photo: {
      file: 'images/welted-thistle.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Carduus crispus 002.JPG',
    },
  },
  {
    id: 'greater-knapweed',
    latin: 'Centaurea scabiosa',
    kind: 'flower',
    name: { fi: 'Ketokaunokki', sv: 'Väddklint', en: 'Greater knapweed' },
    fact: {
      fi: 'Niittyjen suuri punavioletti kukka, jonka reunakukat ovat pitkiä ja liuskaisia.',
      sv: 'En stor rödlila ängsblomma med långa, flikiga kantblommor.',
      en: 'A large purple meadow flower with long, fringed outer florets.',
    },
    photo: {
      file: 'images/greater-knapweed.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Bombus lucorum - Centaurea scabiosa - Keila.JPG',
    },
  },
  {
    id: 'nodding-bur-marigold',
    latin: 'Bidens cernua',
    kind: 'flower',
    name: { fi: 'Nuokkurusokki', sv: 'Nickskära', en: 'Nodding bur-marigold' },
    fact: {
      fi: 'Rantojen keltakukka, jonka hedelmät tarttuvat vaatteisiin ja turkkiin väkäsillä.',
      sv: 'En gul blomma vid stränder vars frukter fastnar i kläder och päls med hullingar.',
      en: 'A yellow shore flower whose barbed fruits cling to clothes and fur.',
    },
    photo: {
      file: 'images/nodding-bur-marigold.webp',
      credit: 'Kristian Peters -- Fabelfroh 11:10, 21 October 2007 (UTC), CC BY-SA 3.0',
      source: 'File:Bidens cernua.jpeg',
    },
  },
  {
    id: 'groundsel',
    latin: 'Senecio vulgaris',
    kind: 'flower',
    name: { fi: 'Peltovillakko', sv: 'Korsört', en: 'Groundsel' },
    fact: {
      fi: 'Pieni keltakukkainen rikkakasvi, joka voi kukkia lähes ympäri vuoden.',
      sv: 'Ett litet gulblommigt ogräs som kan blomma nästan året runt.',
      en: 'A small yellow-flowered weed that can bloom almost all year.',
    },
    photo: {
      file: 'images/groundsel.webp',
      credit: 'Peter O\'Connor aka anemoneprojectors from Stevenage, United Kingdom, CC BY-SA 2.0',
      source: 'File:Groundsel (Senecio vulgaris) (10171293746).jpg',
    },
  },
  {
    id: 'common-ragwort',
    latin: 'Jacobaea vulgaris',
    kind: 'flower',
    name: { fi: 'Jaakonvillakko', sv: 'Stånds', en: 'Common ragwort' },
    fact: {
      fi: 'Keltainen niittykukka, jota raidalliset punatäpläsiiven toukat syövät. Myrkyllinen hevosille.',
      sv: 'En gul ängsblomma som randiga larver av karminspinnaren äter. Giftig för hästar.',
      en: 'A yellow meadow flower eaten by the striped caterpillars of the cinnabar moth. It is poisonous to horses.',
    },
    photo: {
      file: 'images/common-ragwort.webp',
      credit: 'Julie Anne Workman, CC BY-SA 3.0',
      source: 'File:Jacobaea vulgaris-3235.jpg',
    },
  },
  {
    id: 'elecampane',
    latin: 'Inula helenium',
    kind: 'flower',
    name: { fi: 'Isohirvenjuuri', sv: 'Ålandsrot', en: 'Elecampane' },
    fact: {
      fi: 'Kookas vanha lääkekasvi, jolla on keltaiset, ohutsäteiset kukat.',
      sv: 'En storväxt gammal läkeväxt med gula blommor med smala strålar.',
      en: 'A big old medicinal plant with yellow flowers with thin rays.',
    },
    photo: {
      file: 'images/elecampane.webp',
      credit: 'Natthager, CC BY-SA 4.0',
      source: 'File:InulaHelenium.jpg',
    },
  },
  {
    id: 'orange-hawkweed',
    latin: 'Pilosella aurantiaca',
    kind: 'flower',
    name: { fi: 'Oranssivoikeltano', sv: 'Rödfibbla', en: 'Orange hawkweed' },
    fact: {
      fi: 'Oranssinpunainen keltano, joka karkasi puutarhoista tienvarsille.',
      sv: 'En orangeröd fibbla som rymt från trädgårdar till vägkanter.',
      en: 'An orange-red hawkweed that escaped from gardens to roadsides.',
    },
    photo: {
      file: 'images/orange-hawkweed.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Hieracium aurantiacum LC0106.jpg',
    },
  },
  {
    id: 'goats-beard',
    latin: 'Tragopogon pratensis',
    kind: 'flower',
    name: { fi: 'Pukinparta', sv: 'Ängshaverrot', en: 'Goat\'s-beard' },
    fact: {
      fi: 'Keltainen kukka, joka sulkeutuu jo puolenpäivän aikaan. Siemenhuntu on valtava.',
      sv: 'En gul blomma som stänger sig redan vid middagstid. Fröbollen är väldig.',
      en: 'A yellow flower that closes by noon. Its seed clock is huge.',
    },
    photo: {
      file: 'images/goats-beard.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Tragopogon pratensis flower - Niitvälja.jpg',
    },
  },
  {
    id: 'hemp-agrimony',
    latin: 'Eupatorium cannabinum',
    kind: 'flower',
    name: { fi: 'Punalatva', sv: 'Hampflockel', en: 'Hemp-agrimony' },
    fact: {
      fi: 'Kosteikkojen korkea kasvi, jonka vaaleanpunaiset kukinnot houkuttelevat perhosia.',
      sv: 'En hög växt i våtmarker vars rosa blomställningar lockar fjärilar.',
      en: 'A tall wetland plant whose pink flower heads attract butterflies.',
    },
    photo: {
      file: 'images/hemp-agrimony.webp',
      credit: 'Burkhard Mücke, CC BY-SA 4.0',
      source: 'File:Eupatorium cannabinum.jpg',
    },
  },
  {
    id: 'sneezewort',
    latin: 'Achillea ptarmica',
    kind: 'flower',
    name: { fi: 'Ojakärsämö', sv: 'Nysört', en: 'Sneezewort' },
    fact: {
      fi: 'Kosteiden niittyjen valkoinen kukka. Kuivattu jauhe sai ennen ihmiset aivastamaan.',
      sv: 'En vit blomma på fuktiga ängar. Det torkade pulvret fick förr folk att nysa.',
      en: 'A white flower of damp meadows. Its dried powder was once used to make people sneeze.',
    },
    photo: {
      file: 'images/sneezewort.webp',
      credit: 'Karelj, CC BY-SA 3.0',
      source: 'File:Achillea ptarmica Prague 2011 2.jpg',
    },
  },
  {
    id: 'marsh-lousewort',
    latin: 'Pedicularis palustris',
    kind: 'flower',
    name: { fi: 'Luhtakuusio', sv: 'Kärrspira', en: 'Marsh lousewort' },
    fact: {
      fi: 'Soiden punakukkainen puoliloinen, joka ottaa vettä ja ravinteita naapurien juurista.',
      sv: 'En rödblommig halvparasit på kärr som tar vatten och näring ur grannarnas rötter.',
      en: 'A pink-flowered half-parasite of marshes that takes water and nutrients from its neighbours\' roots.',
    },
    photo: {
      file: 'images/marsh-lousewort.webp',
      credit: 'MurielBendel, CC BY-SA 4.0',
      source: 'File:Pedicularis palustris2.jpg',
    },
  },
  {
    id: 'drug-eyebright',
    latin: 'Euphrasia stricta',
    kind: 'flower',
    name: { fi: 'Ketosilmäruoho', sv: 'Ögontröst', en: 'Drug eyebright' },
    fact: {
      fi: 'Pieni valkoinen, violettijuovainen kukka, jota käytettiin ennen silmävaivoihin.',
      sv: 'En liten vit blomma med lila streck som förr användes mot ögonbesvär.',
      en: 'A tiny white flower with purple lines, once used for eye troubles.',
    },
    photo: {
      file: 'images/drug-eyebright.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 4.0',
      source: 'File:Euphrasia stricta sl13.jpg',
    },
  },
  {
    id: 'betony',
    latin: 'Betonica officinalis',
    kind: 'flower',
    name: { fi: 'Rohtopähkämö', sv: 'Humlesuga', en: 'Betony' },
    fact: {
      fi: 'Keskiajan arvostettu lääkekasvi, jolla on punavioletti tähkä.',
      sv: 'En uppskattad läkeväxt på medeltiden med rödlila blomax.',
      en: 'A prized medieval medicinal plant with a reddish-purple flower spike.',
    },
    photo: {
      file: 'images/betony.webp',
      credit: 'Orjen, CC BY-SA 3.0',
      source: 'File:Betonica officinalis Munich Botanic garden.JPG',
    },
  },
  {
    id: 'ground-ivy',
    latin: 'Glechoma hederacea',
    kind: 'flower',
    name: { fi: 'Maahumala', sv: 'Jordreva', en: 'Ground-ivy' },
    fact: {
      fi: 'Maata pitkin suikertava, voimakkaasti tuoksuva sinikukkainen kasvi. Käytettiin ennen oluen maustamiseen.',
      sv: 'En krypande, starkt doftande växt med blå blommor. Användes förr för att smaksätta öl.',
      en: 'A creeping, strong-smelling plant with blue flowers. It was once used to flavour beer.',
    },
    photo: {
      file: 'images/ground-ivy.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Glechoma hederacea - Keila.jpg',
    },
  },
  {
    id: 'large-flowered-hemp-nettle',
    latin: 'Galeopsis speciosa',
    kind: 'flower',
    name: { fi: 'Kirjopillike', sv: 'Hampdån', en: 'Large-flowered hemp-nettle' },
    fact: {
      fi: 'Keltainen huulikukka, jonka alahuuli on violetti. Kasvaa pelloilla ja pihoilla.',
      sv: 'En gul läppblomma med lila underläpp. Växer på åkrar och gårdar.',
      en: 'A yellow flower with a purple lower lip. It grows in fields and yards.',
    },
    photo: {
      file: 'images/large-flowered-hemp-nettle.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Galeopsis speciosa - Keila.jpg',
    },
  },
  {
    id: 'pyramidal-bugle',
    latin: 'Ajuga pyramidalis',
    kind: 'flower',
    name: { fi: 'Kartioakankaali', sv: 'Blåsuga', en: 'Pyramidal bugle' },
    fact: {
      fi: 'Pyramidin muotoinen kasvi, jonka siniset kukat kurkistavat punertavien lehtien lomasta.',
      sv: 'En pyramidformad växt vars blå blommor tittar fram mellan rödaktiga blad.',
      en: 'A pyramid-shaped plant whose blue flowers peep out between reddish leaves.',
    },
    photo: {
      file: 'images/pyramidal-bugle.webp',
      credit: '$Mathe94$, CC BY-SA 3.0',
      source: 'File:Ajuga pyramidalis1-Stmk.JPG',
    },
  },
  {
    id: 'wild-basil',
    latin: 'Clinopodium vulgare',
    kind: 'flower',
    name: { fi: 'Lehtomäkiminttu', sv: 'Bergmynta', en: 'Wild basil' },
    fact: {
      fi: 'Mäkien punakukkainen, karvainen minttukasvi. Ei maistu samalta kuin keittiön basilika.',
      sv: 'En rödblommig, luden kransblommig växt i backar. Smakar inte som kökets basilika.',
      en: 'A hairy, pink-flowered plant of the mint family. It does not taste like kitchen basil.',
    },
    photo: {
      file: 'images/wild-basil.webp',
      credit: 'Pethan, CC BY-SA 3.0',
      source: 'File:Clinopodium vulgare01.jpg',
    },
  },
  {
    id: 'common-skullcap',
    latin: 'Scutellaria galericulata',
    kind: 'flower',
    name: { fi: 'Luhtavuohennokka', sv: 'Frossört', en: 'Common skullcap' },
    fact: {
      fi: 'Rantojen siniviolettikukkainen kasvi, jonka kukat ovat pareittain samalla puolella vartta.',
      sv: 'En strandväxt med blålila blommor som sitter parvis åt samma håll.',
      en: 'A shore plant with blue-violet flowers set in pairs on one side of the stem.',
    },
    photo: {
      file: 'images/common-skullcap.webp',
      credit: 'b.gliwa, CC BY-SA 2.5',
      source: 'File:Scutellaria galericulata 3.jpg',
    },
  },
  {
    id: 'gypsywort',
    latin: 'Lycopus europaeus',
    kind: 'flower',
    name: { fi: 'Rantayrtti', sv: 'Strandklo', en: 'Gypsywort' },
    fact: {
      fi: 'Rantakasvi, jolla on syvään hampaiset lehdet ja pieniä valkoisia kukkia. Antaa mustaa väriä.',
      sv: 'En strandväxt med djupt tandade blad och små vita blommor. Ger svart färg.',
      en: 'A waterside plant with deeply toothed leaves and tiny white flowers. It gives a black dye.',
    },
    photo: {
      file: 'images/gypsywort.webp',
      credit: 'Agnieszka Kwiecień, Nova, CC BY-SA 4.0',
      source: 'File:Lycopus europaeus Karbieniec pospolity 2020-07-28 03.jpg',
    },
  },
  {
    id: 'field-forget-me-not',
    latin: 'Myosotis arvensis',
    kind: 'flower',
    name: { fi: 'Peltolemmikki', sv: 'Åkerförgätmigej', en: 'Field forget-me-not' },
    fact: {
      fi: 'Peltojen pieni taivaansininen lemmikki, jolla on keltainen keskusta.',
      sv: 'En liten himmelsblå förgätmigej på åkrar med gul mitt.',
      en: 'A small sky-blue forget-me-not of fields with a yellow centre.',
    },
    photo: {
      file: 'images/field-forget-me-not.webp',
      credit: 'Robert Matthews, CC BY-SA 3.0',
      source: 'File:Myosotis arvensis, flower head 3.jpg',
    },
  },
  {
    id: 'white-swallow-wort',
    latin: 'Vincetoxicum hirundinaria',
    kind: 'flower',
    name: { fi: 'Käärmeenpistonyrtti', sv: 'Tulkört', en: 'White swallow-wort' },
    fact: {
      fi: 'Kuivien rinteiden kellanvalkoinen kukka, jota perinne piti vastalääkkeenä käärmeenpuremaan. Myrkyllinen.',
      sv: 'En gulvit blomma på torra sluttningar som troddes hjälpa mot ormbett. Giftig.',
      en: 'A cream-coloured flower of dry slopes once thought to cure snakebite. It is poisonous.',
    },
    photo: {
      file: 'images/white-swallow-wort.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Apocynaceae - Vincetoxicum hirundinaria.JPG',
    },
  },
  {
    id: 'common-centaury',
    latin: 'Centaurium erythraea',
    kind: 'flower',
    name: { fi: 'Rohtosappi', sv: 'Flockarun', en: 'Common centaury' },
    fact: {
      fi: 'Vaaleanpunainen tähtikukka, joka avautuu vain aurinkoisella säällä.',
      sv: 'En rosa stjärnblomma som bara öppnar sig i solsken.',
      en: 'A pink star-shaped flower that opens only in sunshine.',
    },
    photo: {
      file: 'images/common-centaury.webp',
      credit: 'Hans Hillewaert, CC BY-SA 3.0',
      source: 'File:Centaurium erythraea (flowers).jpg',
    },
  },
  {
    id: 'field-gentian',
    latin: 'Gentianella campestris',
    kind: 'flower',
    name: { fi: 'Ketokatkero', sv: 'Fältgentiana', en: 'Field gentian' },
    fact: {
      fi: 'Vanhojen niittyjen violetti kukka, jolla on neljä terälehteä. Taantunut laidunnuksen loputtua.',
      sv: 'En lila blomma på gamla ängar med fyra kronflikar. Har minskat när betet upphört.',
      en: 'A purple flower of old meadows with four petals. It has declined as grazing has ended.',
    },
    photo: {
      file: 'images/field-gentian.webp',
      credit: 'Teun Spaans, CC BY 2.5',
      source: 'File:Gentiana campestris DSCF1314.JPG',
    },
  },
  {
    id: 'snow-gentian',
    latin: 'Gentiana nivalis',
    kind: 'flower',
    name: { fi: 'Tunturikatkero', sv: 'Fjällgentiana', en: 'Snow gentian' },
    fact: {
      fi: 'Tuntureiden pikkuruinen, syvänsininen kukka, joka sulkeutuu pilven peittäessä auringon.',
      sv: 'En pytteliten djupblå fjällblomma som stänger sig när solen går i moln.',
      en: 'A tiny deep-blue mountain flower that closes when a cloud covers the sun.',
    },
    photo: {
      file: 'images/snow-gentian.webp',
      credit: 'xulescu_g, CC BY-SA 2.0',
      source: 'File:Gentiana nivalis (50166706778).jpg',
    },
  },
  {
    id: 'water-violet',
    latin: 'Hottonia palustris',
    kind: 'flower',
    name: { fi: 'Vesisulka', sv: 'Vattenblink', en: 'Water-violet' },
    fact: {
      fi: 'Vesikasvi, jonka sulkamaiset lehdet ovat veden alla ja vaaleanvioletit kukat pinnan yllä.',
      sv: 'En vattenväxt med fjäderlika blad under ytan och ljuslila blommor ovanför.',
      en: 'A water plant with feathery leaves below the surface and pale lilac flowers above.',
    },
    photo: {
      file: 'images/water-violet.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:HottoniaPalustrisAspect.jpg',
    },
  },
  {
    id: 'scarlet-pimpernel',
    latin: 'Lysimachia arvensis',
    kind: 'flower',
    name: { fi: 'Peltopunka', sv: 'Rödmire', en: 'Scarlet pimpernel' },
    fact: {
      fi: 'Pieni oranssinpunainen kukka, joka sulkeutuu ennen sadetta.',
      sv: 'En liten orangeröd blomma som stänger sig före regn.',
      en: 'A tiny orange-red flower that closes before rain.',
    },
    photo: {
      file: 'images/scarlet-pimpernel.webp',
      credit: 'Ryan Hodnett, CC BY-SA 4.0',
      source: 'File:Scarlet Pimpernel (Lysimachia arvensis) - Pollença, Spain 2022-04-15.jpg',
    },
  },
  {
    id: 'creeping-jenny',
    latin: 'Lysimachia nummularia',
    kind: 'flower',
    name: { fi: 'Suikeroalpi', sv: 'Penningblad', en: 'Creeping jenny' },
    fact: {
      fi: 'Maata myöten kasvava kasvi, jolla on pyöreät, kolikkomaiset lehdet ja keltaiset kukat.',
      sv: 'En krypande växt med runda, myntlika blad och gula blommor.',
      en: 'A creeping plant with round, coin-like leaves and yellow flowers.',
    },
    photo: {
      file: 'images/creeping-jenny.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20220529Lysimachia nummularia1.jpg',
    },
  },
  {
    id: 'blue-heath',
    latin: 'Phyllodoce caerulea',
    kind: 'flower',
    name: { fi: 'Kurjenkanerva', sv: 'Lappljung', en: 'Blue heath' },
    fact: {
      fi: 'Tunturien varpu, jolla on havumaiset lehdet ja violetit, kellomaiset kukat.',
      sv: 'Ett ris i fjällen med barrlika blad och lila klocklika blommor.',
      en: 'A mountain dwarf shrub with needle-like leaves and purple, bell-shaped flowers.',
    },
    photo: {
      file: 'images/blue-heath.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Phyllodoce caerulea LC0329.jpg',
    },
  },
  {
    id: 'lapland-rosebay',
    latin: 'Rhododendron lapponicum',
    kind: 'flower',
    name: { fi: 'Lapinalppiruusu', sv: 'Lapsk alpros', en: 'Lapland rosebay' },
    fact: {
      fi: 'Pikkuruinen arktinen alppiruusu, joka kukkii tuntureilla heti lumen sulettua.',
      sv: 'En pytteliten arktisk rhododendron som blommar i fjällen strax efter snösmältningen.',
      en: 'A tiny Arctic rhododendron that blooms on the fells as soon as the snow melts.',
    },
    photo: {
      file: 'images/lapland-rosebay.webp',
      credit: 'Daderot, CC0',
      source: 'File:Rhododendron lapponicum serie - University of Copenhagen Botanical Garden - DSC07574.JPG',
    },
  },
  {
    id: 'common-hogweed',
    latin: 'Heracleum sphondylium',
    kind: 'flower',
    name: { fi: 'Etelänukonputki', sv: 'Björnloka', en: 'Common hogweed' },
    fact: {
      fi: 'Kookas valkosarjainen putkikasvi. Kasvineste voi yhdessä auringonvalon kanssa ärsyttää ihoa.',
      sv: 'En storväxt vit flockblomma. Saften kan reta huden i solljus.',
      en: 'A large plant with white umbels. Its sap can irritate skin in sunlight.',
    },
    photo: {
      file: 'images/common-hogweed.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:HeracleumSphondylium2.jpg',
    },
  },
  {
    id: 'caraway',
    latin: 'Carum carvi',
    kind: 'flower',
    name: { fi: 'Kumina', sv: 'Kummin', en: 'Caraway' },
    fact: {
      fi: 'Niittyjen valkokukkainen kasvi, jonka hedelmillä maustetaan leipää ja juustoa.',
      sv: 'En vitblommig ängsväxt vars frukter kryddar bröd och ost.',
      en: 'A white-flowered meadow plant whose fruits flavour bread and cheese.',
    },
    photo: {
      file: 'images/caraway.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Carum carvi 001.JPG',
    },
  },
  {
    id: 'great-masterwort',
    latin: 'Astrantia major',
    kind: 'flower',
    name: { fi: 'Isotähtiputki', sv: 'Stjärnflocka', en: 'Great masterwort' },
    fact: {
      fi: 'Putkikasvi, jonka kukintoa ympäröivät tähtimäiset suojuslehdet. Suosittu puutarhoissa.',
      sv: 'En flockblommig växt med stjärnlika svepeblad runt blommorna. Populär i trädgårdar.',
      en: 'A plant whose flower heads are ringed by star-like bracts. It is popular in gardens.',
    },
    photo: {
      file: 'images/great-masterwort.webp',
      credit: 'Audrius Meskauskas, public domain',
      source: 'File:PlantsInArvenbul1400m.jpg',
    },
  },
  {
    id: 'burnet-saxifrage',
    latin: 'Pimpinella saxifraga',
    kind: 'flower',
    name: { fi: 'Pukinjuuri', sv: 'Bockrot', en: 'Burnet-saxifrage' },
    fact: {
      fi: 'Kuivien niittyjen siro valkosarjainen kasvi, jonka juurta käytettiin ennen lääkkeenä.',
      sv: 'En nätt vitblommig växt på torra ängar vars rot förr användes som medicin.',
      en: 'A dainty white-flowered plant of dry meadows whose root was once used as medicine.',
    },
    photo: {
      file: 'images/burnet-saxifrage.webp',
      credit: '$Mathe94$, CC BY-SA 3.0',
      source: 'File:Pimpinella saxifraga G1.jpg',
    },
  },
  {
    id: 'hemlock',
    latin: 'Conium maculatum',
    kind: 'flower',
    name: { fi: 'Myrkkykatko', sv: 'Odört', en: 'Hemlock' },
    fact: {
      fi: 'Erittäin myrkyllinen putkikasvi, jonka varressa on punaisia täpliä. Filosofi Sokrates kuoli siitä tehtyyn juomaan.',
      sv: 'En mycket giftig växt med röda fläckar på stjälken. Filosofen Sokrates dog av en dryck på den.',
      en: 'A deadly poisonous plant with red blotches on its stem. The philosopher Socrates died from a drink made of it.',
    },
    photo: {
      file: 'images/hemlock.webp',
      credit: 'MPF, CC BY-SA 3.0',
      source: 'File:Conium maculatum Hauxley 2.jpg',
    },
  },
  {
    id: 'great-willowherb',
    latin: 'Epilobium hirsutum',
    kind: 'flower',
    name: { fi: 'Karvahorsma', sv: 'Rosendunört', en: 'Great willowherb' },
    fact: {
      fi: 'Kosteikkojen miehenkorkuinen karvainen horsma, jolla on suuret ruusunpunaiset kukat.',
      sv: 'En manshög luden dunört på fuktig mark med stora rosenröda blommor.',
      en: 'A tall, hairy willowherb of wet places with big rose-pink flowers.',
    },
    photo: {
      file: 'images/great-willowherb.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0',
      source: 'File:Epilobium hirsutum - karvane pajulill Keilas.jpg',
    },
  },
  {
    id: 'common-evening-primrose',
    latin: 'Oenothera biennis',
    kind: 'flower',
    name: { fi: 'Iltahelokki', sv: 'Nattljus', en: 'Common evening-primrose' },
    fact: {
      fi: 'Keltaiset kukat avautuvat illalla muutamassa minuutissa ja houkuttelevat yöperhosia.',
      sv: 'De gula blommorna öppnar sig på kvällen på några minuter och lockar nattfjärilar.',
      en: 'Its yellow flowers open in the evening within minutes and attract moths.',
    },
    photo: {
      file: 'images/common-evening-primrose.webp',
      credit: 'Georg Slickers, CC BY-SA 4.0',
      source: 'File:Oenothera biennis 20050825 962.jpg',
    },
  },
  {
    id: 'meadow-cranes-bill',
    latin: 'Geranium pratense',
    kind: 'flower',
    name: { fi: 'Kyläkurjenpolvi', sv: 'Ängsnäva', en: 'Meadow crane\'s-bill' },
    fact: {
      fi: 'Suurikukkainen sinivioletti kurjenpolvi. Hedelmä muistuttaa kurjen nokkaa.',
      sv: 'En storblommig blålila näva. Frukten liknar en tranas näbb.',
      en: 'A large-flowered violet-blue geranium. Its fruit looks like a crane\'s bill.',
    },
    photo: {
      file: 'images/meadow-cranes-bill.webp',
      credit: 'W. Bulach, CC BY-SA 4.0',
      source: 'File:00 1916 Blüten und Früchte des Wiesen-Storchschnabel.jpg',
    },
  },
  {
    id: 'common-storks-bill',
    latin: 'Erodium cicutarium',
    kind: 'flower',
    name: { fi: 'Peltokurjennokka', sv: 'Skatnäva', en: 'Common stork\'s-bill' },
    fact: {
      fi: 'Pieni vaaleanpunainen kukka, jonka siemen kiertyy korkkiruuvin tavoin maahan.',
      sv: 'En liten rosa blomma vars frö skruvar sig ner i jorden som en korkskruv.',
      en: 'A small pink flower whose seed drills itself into the soil like a corkscrew.',
    },
    photo: {
      file: 'images/common-storks-bill.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Erodium cicutarium flowers - Keila.jpg',
    },
  },
  {
    id: 'dwarf-cornel',
    latin: 'Cornus suecica',
    kind: 'berry',
    name: { fi: 'Ruohokanukka', sv: 'Hönsbär', en: 'Dwarf cornel' },
    fact: {
      fi: 'Matala rantametsien kasvi: neljä valkoista suojuslehteä ja punaiset marjat.',
      sv: 'En låg växt i strandskogar: fyra vita svepeblad och röda bär.',
      en: 'A low plant of coastal woods with four white bracts and red berries.',
    },
    photo: {
      file: 'images/dwarf-cornel.webp',
      credit: 'SiberianJay, CC BY-SA 4.0',
      source: 'File:Cornus-suecica-4298-X.jpg',
    },
  },
  {
    id: 'bush-vetch',
    latin: 'Vicia sepium',
    kind: 'flower',
    name: { fi: 'Aitovirna', sv: 'Häckvicker', en: 'Bush vetch' },
    fact: {
      fi: 'Köynnöstävä hernekasvi, jolla on likaisenvioletit kukat ja lehtien päissä kärhet.',
      sv: 'En klängande ärtväxt med smutslila blommor och klängen i bladspetsarna.',
      en: 'A climbing pea-family plant with dull purple flowers and tendrils on its leaves.',
    },
    photo: {
      file: 'images/bush-vetch.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0',
      source: 'File:Vicia sepium - aed-hiirehernes.jpg',
    },
  },
  {
    id: 'white-melilot',
    latin: 'Melilotus albus',
    kind: 'flower',
    name: { fi: 'Valkomesikkä', sv: 'Vit sötväppling', en: 'White melilot' },
    fact: {
      fi: 'Korkea valkokukkainen tienvarsikasvi, joka tuoksuu kuivuessaan makealta heinältä. Hyvä mesikasvi.',
      sv: 'En hög vitblommig vägkantsväxt som doftar sött hö när den torkar. En bra honungsväxt.',
      en: 'A tall white roadside plant that smells of sweet hay when dry. It is a good honey plant.',
    },
    photo: {
      file: 'images/white-melilot.webp',
      credit: 'Nichole Ouellette, CC BY-SA 4.0',
      source: 'File:Melilotus alba 019.jpg',
    },
  },
  {
    id: 'zigzag-clover',
    latin: 'Trifolium medium',
    kind: 'flower',
    name: { fi: 'Metsäapila', sv: 'Skogsklöver', en: 'Zigzag clover' },
    fact: {
      fi: 'Punainen metsänreunojen apila, jonka varsi mutkittelee nivelestä toiseen.',
      sv: 'En röd klöver i skogsbryn vars stjälk går i sicksack.',
      en: 'A red clover of woodland edges whose stem zigzags from joint to joint.',
    },
    photo: {
      file: 'images/zigzag-clover.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Bombus terrestris - Trifolium medium - Keila.jpg',
    },
  },
  {
    id: 'hares-foot-clover',
    latin: 'Trifolium arvense',
    kind: 'flower',
    name: { fi: 'Jänönapila', sv: 'Harklöver', en: 'Hare\'s-foot clover' },
    fact: {
      fi: 'Kuivien paikkojen apila, jonka pehmeä harmaanpunainen kukinto on kuin jäniksen käpälä.',
      sv: 'En klöver på torr mark vars mjuka gråröda blomhuvud liknar en hartass.',
      en: 'A clover of dry places whose soft greyish-pink head is like a hare\'s paw.',
    },
    photo: {
      file: 'images/hares-foot-clover.webp',
      credit: 'Marco Iocchi, CC BY 3.0',
      source: 'File:Trif arvense042.JPG',
    },
  },
  {
    id: 'black-medick',
    latin: 'Medicago lupulina',
    kind: 'flower',
    name: { fi: 'Nurmimailanen', sv: 'Humlelusern', en: 'Black medick' },
    fact: {
      fi: 'Pieni keltakukkainen hernekasvi, jonka kypsät palot ovat mustia ja munuaisen muotoisia.',
      sv: 'En liten gulblommig ärtväxt vars mogna baljor är svarta och njurformade.',
      en: 'A small yellow pea-family plant whose ripe pods are black and kidney-shaped.',
    },
    photo: {
      file: 'images/black-medick.webp',
      credit: 'The original uploader was Atubeileh at Arabic Wikipedia., CC BY-SA 2.5',
      source: 'File:Medicago lupulina.jpg',
    },
  },
  {
    id: 'wild-liquorice',
    latin: 'Astragalus glycyphyllos',
    kind: 'flower',
    name: { fi: 'Imeläkurjenherne', sv: 'Sötvedel', en: 'Wild liquorice' },
    fact: {
      fi: 'Rento, vihertävänkeltainen hernekasvi, jonka juuri ja lehdet maistuvat aluksi makeilta.',
      sv: 'En nedliggande ärtväxt med gröngula blommor vars rot och blad först smakar sött.',
      en: 'A sprawling plant with greenish-yellow flowers whose root and leaves taste sweet at first.',
    },
    photo: {
      file: 'images/wild-liquorice.webp',
      credit: 'Tigerente, CC BY 2.5',
      source: 'File:Astragalus glycyphyllos fruit.jpg',
    },
  },
  {
    id: 'dropwort',
    latin: 'Filipendula vulgaris',
    kind: 'flower',
    name: { fi: 'Sikoangervo', sv: 'Brudbröd', en: 'Dropwort' },
    fact: {
      fi: 'Kuivien niittyjen valkoinen kukka, jonka juurissa on mukuloita. Siat tonkivat niitä mielellään.',
      sv: 'En vit blomma på torra ängar med knölar på rötterna. Grisar bökar gärna upp dem.',
      en: 'A white flower of dry meadows with tubers on its roots. Pigs love digging them up.',
    },
    photo: {
      file: 'images/dropwort.webp',
      credit: 'Magnus Manske, CC BY-SA 3.0',
      source: 'File:Filipendula vulgaris \'Dropwort\' (Rosaceae) plant.JPG',
    },
  },
  {
    id: 'hoary-cinquefoil',
    latin: 'Potentilla argentea',
    kind: 'flower',
    name: { fi: 'Hopeahanhikki', sv: 'Femfingerört', en: 'Hoary cinquefoil' },
    fact: {
      fi: 'Kuivien paikkojen keltakukka, jonka lehtien alapinta on hopeanvalkoinen.',
      sv: 'En gul blomma på torr mark med silvervit undersida på bladen.',
      en: 'A yellow flower of dry places with silvery white undersides to its leaves.',
    },
    photo: {
      file: 'images/hoary-cinquefoil.webp',
      credit: 'Teun Spaans, CC BY 2.5',
      source: 'File:Viltganzerik DSCF1834.JPG',
    },
  },
  {
    id: 'european-dewberry',
    latin: 'Rubus caesius',
    kind: 'berry',
    name: { fi: 'Sinivatukka', sv: 'Blåhallon', en: 'European dewberry' },
    fact: {
      fi: 'Vatukka, jonka sinimustaa marjaa peittää vaalea vahamainen kerros. Kasvaa rannoilla.',
      sv: 'En björnbärssläkting vars blåsvarta bär täcks av ett ljust vaxlager. Växer vid stränder.',
      en: 'A relative of the blackberry whose blue-black berries have a pale waxy bloom. It grows by shores.',
    },
    photo: {
      file: 'images/european-dewberry.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Rubus caesius fruit - Keila.jpg',
    },
  },
  {
    id: 'common-cotoneaster',
    latin: 'Cotoneaster integerrimus',
    kind: 'berry',
    name: { fi: 'Euroopantuhkapensas', sv: 'Rött oxbär', en: 'Common cotoneaster' },
    fact: {
      fi: 'Matala kalliopensas, jonka lehdet ovat alta huopaiset ja marjat punaiset.',
      sv: 'En låg buske på klippor med luddiga bladundersidor och röda bär.',
      en: 'A low shrub of rocky ground with felted leaf undersides and red berries.',
    },
    photo: {
      file: 'images/common-cotoneaster.webp',
      credit: 'Isidre blanc, CC BY-SA 3.0',
      source: 'File:COTONEASTER INTEGERRIMUS - BÒFIA.JPG',
    },
  },
  {
    id: 'redcurrant',
    latin: 'Ribes rubrum',
    kind: 'berry',
    name: { fi: 'Punaherukka', sv: 'Röda vinbär', en: 'Redcurrant' },
    fact: {
      fi: 'Puutarhojen marjapensas, jonka kirkkaanpunaiset marjat kasvavat tertuissa.',
      sv: 'En bärbuske i trädgårdar vars klarröda bär växer i klasar.',
      en: 'A garden shrub whose bright red berries grow in clusters.',
    },
    photo: {
      file: 'images/redcurrant.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Redcurrant (Ribes rubrum) fruits.jpg',
    },
  },
  {
    id: 'gooseberry',
    latin: 'Ribes uva-crispa',
    kind: 'berry',
    name: { fi: 'Karviainen', sv: 'Krusbär', en: 'Gooseberry' },
    fact: {
      fi: 'Piikikäs pensas, jonka suuret karvaiset marjat ovat vihreitä tai punaisia.',
      sv: 'En taggig buske vars stora håriga bär är gröna eller röda.',
      en: 'A spiny shrub with large hairy berries that are green or red.',
    },
    photo: {
      file: 'images/gooseberry.webp',
      credit: 'Krzysztof Ziarnek, Kenraiz, CC BY-SA 4.0',
      source: 'File:Ribes uva-crispa kz04.jpg',
    },
  },
  {
    id: 'grey-willow',
    latin: 'Salix cinerea',
    kind: 'tree',
    name: { fi: 'Tuhkapaju', sv: 'Gråvide', en: 'Grey willow' },
    fact: {
      fi: 'Rantojen harmaanukkainen pensas, joka muodostaa leveitä kupumaisia pensaikkoja.',
      sv: 'En gråluden buske vid stränder som bildar breda, kupolformade snår.',
      en: 'A grey-downy shrub of shores that forms wide, dome-shaped thickets.',
    },
    photo: {
      file: 'images/grey-willow.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20150813Salix cinerea3.jpg',
    },
  },
  {
    id: 'net-leaved-willow',
    latin: 'Salix reticulata',
    name: { fi: 'Verkkolehtipaju', sv: 'Nätvide', en: 'Net-leaved willow' },
    fact: {
      fi: 'Maanmyötäinen tunturipaju, jonka pyöreissä lehdissä näkyy selvä suonten verkko.',
      sv: 'Ett krypande fjällvide med runda blad med tydligt nät av nerver.',
      en: 'A creeping mountain willow with round leaves showing a clear net of veins.',
    },
    photo: {
      file: 'images/net-leaved-willow.webp',
      credit: 'Robert Matthews, CC BY-SA 3.0',
      source: 'File:Salix reticulata - General View 2.JPG',
    },
  },
  {
    id: 'dwarf-willow',
    latin: 'Salix herbacea',
    name: { fi: 'Vaivaispaju', sv: 'Dvärgvide', en: 'Dwarf willow' },
    fact: {
      fi: 'Yksi maailman pienimmistä puista: vain muutaman senttimetrin korkuinen.',
      sv: 'Ett av världens minsta träd: bara några centimeter högt.',
      en: 'One of the world\'s smallest trees, only a few centimetres tall.',
    },
    photo: {
      file: 'images/dwarf-willow.webp',
      credit: 'El Grafo, CC BY-SA 3.0',
      source: 'File:Salix herbacea fruits.jpg',
    },
  },
  {
    id: 'white-poplar',
    latin: 'Populus alba',
    kind: 'tree',
    name: { fi: 'Hopeapoppeli', sv: 'Silverpoppel', en: 'White poplar' },
    fact: {
      fi: 'Puu, jonka lehtien alapinta on paksun valkoisen huovan peitossa.',
      sv: 'Ett träd vars bladundersidor täcks av tjock vit filt.',
      en: 'A tree whose leaf undersides are covered in thick white felt.',
    },
    photo: {
      file: 'images/white-poplar.webp',
      credit: 'Jakub Hałun, CC BY-SA 3.0',
      source: 'File:Populus alba, Czajecice, 20060812 1358.jpg',
    },
  },
  {
    id: 'wild-privet',
    latin: 'Ligustrum vulgare',
    kind: 'tree',
    name: { fi: 'Aitalikusteri', sv: 'Liguster', en: 'Wild privet' },
    fact: {
      fi: 'Aidoissa käytetty pensas, jolla on tuoksuvat valkoiset kukat ja mustat, myrkylliset marjat.',
      sv: 'En häckbuske med doftande vita blommor och svarta, giftiga bär.',
      en: 'A hedge shrub with scented white flowers and black, poisonous berries.',
    },
    photo: {
      file: 'images/wild-privet.webp',
      credit: 'Victor M. Vicente Selvas, CC BY-SA 3.0',
      source: 'File:Olivereta amb fruit verds.JPG',
    },
  },
  {
    id: 'spindle',
    latin: 'Euonymus europaeus',
    kind: 'tree',
    name: { fi: 'Euroopansorvarinpensas', sv: 'Benved', en: 'Spindle' },
    fact: {
      fi: 'Pensas, jonka vaaleanpunaisista hedelmistä pilkistävät oranssit siemenet. Myrkyllinen.',
      sv: 'En buske vars rosa frukter öppnar sig och visar orange frön. Giftig.',
      en: 'A shrub whose pink fruits open to show orange seeds. It is poisonous.',
    },
    photo: {
      file: 'images/spindle.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20131018Euonymus europaeus4.jpg',
    },
  },
  {
    id: 'common-barberry',
    latin: 'Berberis vulgaris',
    kind: 'berry',
    name: { fi: 'Ruostehappomarja', sv: 'Surtorn', en: 'Common barberry' },
    fact: {
      fi: 'Piikikäs pensas, jonka punaiset marjat ovat hyvin happamia. Levittää viljan mustaruostetta.',
      sv: 'En taggig buske med mycket sura röda bär. Sprider svartrost på säd.',
      en: 'A spiny shrub with very sour red berries. It spreads black rust disease to cereals.',
    },
    photo: {
      file: 'images/common-barberry.webp',
      credit: 'gailhampshire from Cradley, Malvern, U.K, CC BY 2.0',
      source: 'File:Berberis vulgaris berries. - Flickr - gailhampshire.jpg',
    },
  },
  {
    id: 'common-lilac',
    latin: 'Syringa vulgaris',
    kind: 'flower',
    name: { fi: 'Pihasyreeni', sv: 'Syren', en: 'Common lilac' },
    fact: {
      fi: 'Pihojen tuttu pensas, jonka violetit tai valkoiset kukat tuoksuvat alkukesällä.',
      sv: 'En välkänd trädgårdsbuske vars lila eller vita blommor doftar på försommaren.',
      en: 'A familiar garden shrub whose purple or white flowers scent early summer.',
    },
    photo: {
      file: 'images/common-lilac.webp',
      credit: 'Nedelin, CC BY 2.5',
      source: 'File:Syringa vulgaris Bulgaria 6.jpg',
    },
  },
  {
    id: 'snowberry',
    latin: 'Symphoricarpos albus',
    kind: 'berry',
    name: { fi: 'Valkolumimarja', sv: 'Snöbär', en: 'Snowberry' },
    fact: {
      fi: 'Pensas, jonka valkoiset pallomaiset marjat poksahtavat jalan alla. Ei syötävä.',
      sv: 'En buske vars vita runda bär smäller när man trampar på dem. Inte ätlig.',
      en: 'A shrub whose round white berries pop underfoot. They are not for eating.',
    },
    photo: {
      file: 'images/snowberry.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Symphoricarpos albus 003.JPG',
    },
  },
  {
    id: 'common-dogwood',
    latin: 'Cornus sanguinea',
    kind: 'tree',
    name: { fi: 'Mustamarjakanukka', sv: 'Skogskornell', en: 'Common dogwood' },
    fact: {
      fi: 'Pensas, jonka oksat ja lehdet muuttuvat syksyllä viininpunaisiksi. Marjat ovat mustia.',
      sv: 'En buske vars grenar och blad blir vinröda på hösten. Bären är svarta.',
      en: 'A shrub whose twigs and leaves turn wine red in autumn. Its berries are black.',
    },
    photo: {
      file: 'images/common-dogwood.webp',
      credit: 'Frank Vincentz, CC BY-SA 3.0',
      source: 'File:Schurenbachhalde 07 ies.jpg',
    },
  },
  {
    id: 'celery-leaved-buttercup',
    latin: 'Ranunculus sceleratus',
    kind: 'flower',
    name: { fi: 'Konnanleinikki', sv: 'Tiggarranunkel', en: 'Celery-leaved buttercup' },
    fact: {
      fi: 'Mutaisten rantojen pienikukkainen leinikki. Kasvineste polttaa ihoa ja on myrkyllistä.',
      sv: 'En småblommig smörblomma på leriga stränder. Saften är giftig och bränner huden.',
      en: 'A small-flowered buttercup of muddy shores. Its sap is poisonous and blisters the skin.',
    },
    photo: {
      file: 'images/celery-leaved-buttercup.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0',
      source: 'File:Ranunculus sceleratus - mürktulikas Keilas.jpg',
    },
  },
  {
    id: 'pond-water-crowfoot',
    latin: 'Ranunculus peltatus',
    kind: 'flower',
    name: { fi: 'Järvisätkin', sv: 'Sköldmöja', en: 'Pond water-crowfoot' },
    fact: {
      fi: 'Vesikasvi, joka peittää lammen pinnan alkukesällä valkoisilla kukilla.',
      sv: 'En vattenväxt som täcker dammens yta med vita blommor på försommaren.',
      en: 'A water plant that covers ponds with white flowers in early summer.',
    },
    photo: {
      file: 'images/pond-water-crowfoot.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:RanunculusPeltatus2.jpg',
    },
  },
  {
    id: 'sea-kale',
    latin: 'Crambe maritima',
    kind: 'flower',
    name: { fi: 'Merikaali', sv: 'Strandkål', en: 'Sea kale' },
    fact: {
      fi: 'Hiekka- ja kivikkorantojen siniharmaa kaali, jolla on valkoinen, hunajalta tuoksuva kukinto.',
      sv: 'En blågrå kålväxt på sand- och stenstränder med vita, honungsdoftande blommor.',
      en: 'A blue-grey cabbage of sandy and stony shores with white, honey-scented flowers.',
    },
    photo: {
      file: 'images/sea-kale.webp',
      credit: 'Charlesdrakew, public domain',
      source: 'File:Seakale.JPG',
    },
  },
  {
    id: 'common-scurvygrass',
    latin: 'Cochlearia officinalis',
    kind: 'flower',
    name: { fi: 'Rohtokuirimo', sv: 'Skörbjuggsört', en: 'Common scurvygrass' },
    fact: {
      fi: 'Merenrannan valkokukkainen kasvi, jonka C-vitamiinilla merimiehet torjuivat keripukkia.',
      sv: 'En vitblommig strandväxt vars C-vitamin hjälpte sjömän mot skörbjugg.',
      en: 'A white-flowered shore plant whose vitamin C helped sailors avoid scurvy.',
    },
    photo: {
      file: 'images/common-scurvygrass.webp',
      credit: 'Karelj, CC BY-SA 3.0',
      source: 'File:Cochlearia officinalis Prague 2012 1.jpg',
    },
  },
  {
    id: 'wild-radish',
    latin: 'Raphanus raphanistrum',
    kind: 'flower',
    name: { fi: 'Peltoretikka', sv: 'Åkerrättika', en: 'Wild radish' },
    fact: {
      fi: 'Peltojen vaaleankeltainen kukka, jonka litu katkeaa helminauhamaisiin osiin.',
      sv: 'En ljusgul åkerblomma vars skida bryts i pärlbandslika delar.',
      en: 'A pale yellow field flower whose pod breaks into bead-like pieces.',
    },
    photo: {
      file: 'images/wild-radish.webp',
      credit: 'MathKnight, CC BY-SA 3.0',
      source: 'File:RaphanusRaphanistrum001.jpg',
    },
  },
  {
    id: 'field-pennycress',
    latin: 'Thlaspi arvense',
    kind: 'flower',
    name: { fi: 'Peltotaskuruoho', sv: 'Penningört', en: 'Field pennycress' },
    fact: {
      fi: 'Rikkakasvi, jonka litteät pyöreät lidut muistuttavat kolikoita.',
      sv: 'Ett ogräs vars platta runda skidor liknar mynt.',
      en: 'A weed whose flat round pods look like coins.',
    },
    photo: {
      file: 'images/field-pennycress.webp',
      credit: 'Hajotthu, CC BY-SA 3.0',
      source: 'File:Acker-Hellerkraut Thlaspi arvense 5 11.jpg',
    },
  },
  {
    id: 'winter-cress',
    latin: 'Barbarea vulgaris',
    kind: 'flower',
    name: { fi: 'Peltokanankaali', sv: 'Sommargyllen', en: 'Winter-cress' },
    fact: {
      fi: 'Keltakukkainen kevätkesän kasvi pelloilla ja ojanvarsilla. Lehtiruusuke on vihreä talvellakin.',
      sv: 'En gulblommig växt på åkrar och vid diken. Bladrosetten är grön även på vintern.',
      en: 'A yellow-flowered plant of fields and ditches. Its leaf rosette stays green in winter.',
    },
    photo: {
      file: 'images/winter-cress.webp',
      credit: 'Enrico Blasutto, CC BY-SA 3.0',
      source: 'File:Barbarea vulgaris ENBLA06.jpg',
    },
  },
  {
    id: 'coralroot',
    latin: 'Cardamine bulbifera',
    kind: 'flower',
    name: { fi: 'Hammasjuuri', sv: 'Tandrot', en: 'Coralroot' },
    fact: {
      fi: 'Lehtojen vaaleanvioletti kukka, joka lisääntyy lehtihangoissa olevilla tummilla silmuilla.',
      sv: 'En ljuslila lundblomma som förökar sig med mörka groddknoppar i bladvecken.',
      en: 'A pale lilac woodland flower that spreads by dark buds in its leaf joints.',
    },
    photo: {
      file: 'images/coralroot.webp',
      credit: 'Fornax, CC BY-SA 3.0',
      source: 'File:Cardamine bulbifera W.jpg',
    },
  },
  {
    id: 'soapwort',
    latin: 'Saponaria officinalis',
    kind: 'flower',
    name: { fi: 'Suopayrtti', sv: 'Såpnejlika', en: 'Soapwort' },
    fact: {
      fi: 'Vaaleanpunakukkainen kasvi, jonka juuresta saa vedessä vaahtoavaa pesuainetta.',
      sv: 'En rosablommig växt vars rot ger ett löddrande tvättmedel i vatten.',
      en: 'A pink-flowered plant whose root makes a foaming soap in water.',
    },
    photo: {
      file: 'images/soapwort.webp',
      credit: 'Img, public domain',
      source: 'File:Saponaria officinalis15.jpg',
    },
  },
  {
    id: 'fat-hen',
    latin: 'Chenopodium album',
    name: { fi: 'Jauhosavikka', sv: 'Svinmålla', en: 'Fat-hen' },
    fact: {
      fi: 'Jauhoisen näköinen peltojen rikkakasvi, jota on syöty kivikaudelta asti.',
      sv: 'Ett mjöligt åkerogräs som har ätits sedan stenåldern.',
      en: 'A mealy-looking field weed that people have eaten since the Stone Age.',
    },
    photo: {
      file: 'images/fat-hen.webp',
      credit: 'Hugo.arg, CC BY-SA 4.0',
      source: 'File:ChenopodiumAlbum001.JPG',
    },
  },
  {
    id: 'common-glasswort',
    latin: 'Salicornia europaea',
    name: { fi: 'Suolayrtti', sv: 'Glasört', en: 'Common glasswort' },
    fact: {
      fi: 'Merenrannan mehevä kasvi, joka näyttää pieneltä kaktukselta ja maistuu suolaiselta.',
      sv: 'En saftig strandväxt som ser ut som en liten kaktus och smakar salt.',
      en: 'A fleshy seashore plant that looks like a small cactus and tastes salty.',
    },
    photo: {
      file: 'images/common-glasswort.webp',
      credit: 'Marco Schmidt [1], CC BY-SA 2.5',
      source: 'File:Salicornia europaea MS 0802.JPG',
    },
  },
  {
    id: 'mountain-sorrel',
    latin: 'Oxyria digyna',
    name: { fi: 'Tunturihapro', sv: 'Fjällsyra', en: 'Mountain sorrel' },
    fact: {
      fi: 'Tunturien munuaislehtinen kasvi, jonka happamissa lehdissä on paljon C-vitamiinia.',
      sv: 'En fjällväxt med njurformade, syrliga blad som är rika på C-vitamin.',
      en: 'A mountain plant with kidney-shaped, sour leaves rich in vitamin C.',
    },
    photo: {
      file: 'images/mountain-sorrel.webp',
      credit: 'Victor M. Vicente Selvas, CC BY-SA 3.0',
      source: 'File:Oxyria dygina Barents.JPG',
    },
  },
  {
    id: 'yellow-saxifrage',
    latin: 'Saxifraga aizoides',
    kind: 'flower',
    name: { fi: 'Kultarikko', sv: 'Gullbräcka', en: 'Yellow saxifrage' },
    fact: {
      fi: 'Tunturipurojen varsilla mattoina kasvava kasvi, jolla on keltaiset, punapilkkuiset kukat.',
      sv: 'Växer i mattor vid fjällbäckar och har gula blommor med röda prickar.',
      en: 'It grows in mats by mountain streams and has yellow flowers with red dots.',
    },
    photo: {
      file: 'images/yellow-saxifrage.webp',
      credit: 'Tigerente, CC BY 4.0',
      source: 'File:Saxifraga aizoides Warscheneck Totes Gebirge 20260809a.jpg',
    },
  },
  {
    id: 'alternate-leaved-golden-saxifrage',
    latin: 'Chrysosplenium alternifolium',
    kind: 'flower',
    name: { fi: 'Kevätlinnunsilmä', sv: 'Gullpudra', en: 'Alternate-leaved golden-saxifrage' },
    fact: {
      fi: 'Purojen varsien varhainen kevätkasvi, jonka ylimmät lehdet hehkuvat kullankeltaisina.',
      sv: 'En tidig vårväxt vid bäckar vars översta blad lyser guldgula.',
      en: 'An early spring plant of stream sides whose top leaves glow golden yellow.',
    },
    photo: {
      file: 'images/alternate-leaved-golden-saxifrage.webp',
      credit: 'Florian Grossir, CC BY-SA 3.0',
      source: 'File:Chrysosplenium alternifolium (Retournemer).JPG',
    },
  },
  {
    id: 'orpine',
    latin: 'Hylotelephium telephium',
    kind: 'flower',
    name: { fi: 'Isomaksaruoho', sv: 'Kärleksört', en: 'Orpine' },
    fact: {
      fi: 'Mehevälehtinen kallioiden kasvi. Tärkeä joillekin harvinaisille perhosille.',
      sv: 'En växt med saftiga blad på klippor. Viktig för vissa sällsynta fjärilar.',
      en: 'A fleshy-leaved plant of rocky ground. It is important to some rare butterflies.',
    },
    photo: {
      file: 'images/orpine.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Sedum telephium 210805.jpg',
    },
  },
  {
    id: 'sweet-flag',
    latin: 'Acorus calamus',
    name: { fi: 'Kalmojuuri', sv: 'Kalmus', en: 'Sweet flag' },
    fact: {
      fi: 'Rantakasvi, jonka juurakko tuoksuu mausteiselta. Tuotu Eurooppaan 1500-luvulla lääkekasviksi.',
      sv: 'En strandväxt vars jordstam doftar kryddigt. Kom till Europa på 1500-talet som läkeväxt.',
      en: 'A waterside plant whose rootstock smells spicy. It came to Europe in the 1500s as a medicine.',
    },
    photo: {
      file: 'images/sweet-flag.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:AcorusCalamus.jpg',
    },
  },
  {
    id: 'lesser-bulrush',
    latin: 'Typha angustifolia',
    name: { fi: 'Kapeaosmankäämi', sv: 'Smalkaveldun', en: 'Lesser bulrush' },
    fact: {
      fi: 'Rantakasvi, jonka kapeassa ruskeassa tähkässä on väli emi- ja hedekukkien välillä.',
      sv: 'En strandväxt med smal brun kolv och ett mellanrum mellan hon- och hanblommorna.',
      en: 'A waterside plant whose slim brown spike has a gap between female and male flowers.',
    },
    photo: {
      file: 'images/lesser-bulrush.webp',
      credit: 'Le.Loup.Gris, CC BY-SA 3.0',
      source: 'File:Typha angustifolia (habitus) 1.jpg',
    },
  },
  {
    id: 'common-club-rush',
    latin: 'Schoenoplectus lacustris',
    name: { fi: 'Järvikaisla', sv: 'Säv', en: 'Common club-rush' },
    fact: {
      fi: 'Pyöreävartinen järvien kasvi, josta on punottu mattoja ja tuolien istuimia.',
      sv: 'En rundstråig sjöväxt som man har flätat mattor och stolsitsar av.',
      en: 'A round-stemmed lake plant that has been woven into mats and chair seats.',
    },
    photo: {
      file: 'images/common-club-rush.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20180725Schoenoplectus lacustris3.jpg',
    },
  },
  {
    id: 'branched-bur-reed',
    latin: 'Sparganium erectum',
    name: { fi: 'Haarapalpakko', sv: 'Stor igelknopp', en: 'Branched bur-reed' },
    fact: {
      fi: 'Rantakasvi, jonka hedelmät muodostavat piikikkäitä palloja kuin pieniä siilejä.',
      sv: 'En strandväxt vars frukter bildar taggiga bollar som små igelkottar.',
      en: 'A waterside plant whose fruits form spiky balls like tiny hedgehogs.',
    },
    photo: {
      file: 'images/branched-bur-reed.webp',
      credit: 'Hugo.arg, CC BY-SA 4.0',
      source: 'File:Vandens augalas01.JPG',
    },
  },
  {
    id: 'timothy',
    latin: 'Phleum pratense',
    name: { fi: 'Timotei', sv: 'Timotej', en: 'Timothy' },
    fact: {
      fi: 'Yleinen heinäkasvi, jolla on tiivis lieriömäinen tähkä. Tärkeä karjan rehu.',
      sv: 'Ett vanligt gräs med tätt cylindriskt ax. Viktigt foder för boskap.',
      en: 'A common grass with a dense, cylinder-shaped spike. It is important cattle feed.',
    },
    photo: {
      file: 'images/timothy.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Poaceae. - Phleum pratense.JPG',
    },
  },
  {
    id: 'cocksfoot',
    latin: 'Dactylis glomerata',
    name: { fi: 'Koiranheinä', sv: 'Hundäxing', en: 'Cocksfoot' },
    fact: {
      fi: 'Tuuhea heinä, jonka röyhyn osat muistuttavat kukon varpaita.',
      sv: 'Ett tuvigt gräs vars vippa liknar en tupps fot.',
      en: 'A tufted grass whose flower head looks like a cockerel\'s foot.',
    },
    photo: {
      file: 'images/cocksfoot.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20170517Dactylis glomerata2.jpg',
    },
  },
  {
    id: 'lyme-grass',
    latin: 'Leymus arenarius',
    name: { fi: 'Rantavehnä', sv: 'Strandråg', en: 'Lyme grass' },
    fact: {
      fi: 'Siniharmaa hiekkarantojen heinä, jonka juuret sitovat dyynejä paikoilleen.',
      sv: 'Ett blågrått gräs på sandstränder vars rötter binder dynerna.',
      en: 'A blue-grey grass of sandy shores whose roots hold dunes in place.',
    },
    photo: {
      file: 'images/lyme-grass.webp',
      credit: 'Sten Porse, CC BY-SA 3.0',
      source: 'File:Leymus-arenarius.JPG',
    },
  },
  {
    id: 'hard-fern',
    latin: 'Struthiopteris spicant',
    name: { fi: 'Kampasaniainen', sv: 'Kambräken', en: 'Hard fern' },
    fact: {
      fi: 'Saniainen, jolla on kahdenlaisia lehtiä: vihreitä lepääviä ja kapeita pystyjä itiölehtiä.',
      sv: 'En ormbunke med två slags blad: gröna liggande och smala upprätta sporblad.',
      en: 'A fern with two kinds of leaves: green spreading ones and narrow upright ones with spores.',
    },
    photo: {
      file: 'images/hard-fern.webp',
      credit: 'SABENCIA Guillermo César Ruiz, CC BY-SA 4.0',
      source: 'File:Struthiopteris spicant. Sardina.jpg',
    },
  },
  {
    id: 'royal-fern',
    latin: 'Osmunda regalis',
    name: { fi: 'Kuningassaniainen', sv: 'Safsa', en: 'Royal fern' },
    fact: {
      fi: 'Euroopan suurimpia saniaisia. Latvassa on ruskeita, kukintoa muistuttavia itiöpesäkkeitä.',
      sv: 'En av Europas största ormbunkar. I toppen sitter bruna sporsamlingar som liknar blommor.',
      en: 'One of Europe\'s largest ferns. Brown spore clusters at its tip look like flowers.',
    },
    photo: {
      file: 'images/royal-fern.webp',
      credit: 'Zeynel Cebeci, CC BY-SA 4.0',
      source: 'File:Osmunda regalis - Royal fern 01.jpg',
    },
  },
  {
    id: 'moonwort',
    latin: 'Botrychium lunaria',
    name: { fi: 'Ketonoidanlukko', sv: 'Låsbräken', en: 'Moonwort' },
    fact: {
      fi: 'Pieni saniainen, jonka lehden liuskat ovat puolikuun muotoisia. Uskottiin avaavan lukkoja.',
      sv: 'En liten ormbunke med halvmåneformade bladflikar. Troddes kunna öppna lås.',
      en: 'A tiny fern with half-moon leaf segments. People believed it could open locks.',
    },
    photo: {
      file: 'images/moonwort.webp',
      credit: 'Abalg, CC BY-SA 4.0',
      source: 'File:Botrychium lunaria (Vanoise).JPG',
    },
  },
  {
    id: 'harts-tongue-fern',
    latin: 'Asplenium scolopendrium',
    name: { fi: 'Hirvenkieli', sv: 'Hjorttunga', en: 'Hart\'s-tongue fern' },
    fact: {
      fi: 'Saniainen, jonka lehdet ovat ehyitä ja kielimäisiä. Kasvaa varjoisilla kalkkikallioilla.',
      sv: 'En ormbunke med hela, tunglika blad. Växer på skuggiga kalkklippor.',
      en: 'A fern with undivided, tongue-like leaves. It grows on shady limestone rocks.',
    },
    photo: {
      file: 'images/harts-tongue-fern.webp',
      credit: 'MPF, CC BY 2.5',
      source: 'File:Asplenium scolopendrium.jpg',
    },
  },
  {
    id: 'magellanic-bogmoss',
    latin: 'Sphagnum magellanicum',
    name: { fi: 'Punarahkasammal', sv: 'Praktvitmossa', en: 'Magellanic bogmoss' },
    fact: {
      fi: 'Punainen rahkasammal, joka imee vettä monikymmenkertaisesti painoonsa nähden ja muodostaa turvetta.',
      sv: 'En röd vitmossa som suger upp många gånger sin egen vikt i vatten och bildar torv.',
      en: 'A red bog moss that soaks up many times its own weight in water and forms peat.',
    },
    photo: {
      file: 'images/magellanic-bogmoss.webp',
      credit: 'Leonhard Lenz, CC0',
      source: 'File:Sphagnum magellanicum at Sphagnum cultivation at Universität Greifswald 2023-06-11 03.jpg',
    },
  },
  {
    id: 'juniper-haircap',
    latin: 'Polytrichum juniperinum',
    name: { fi: 'Kangaskarhunsammal', sv: 'Enbjörnmossa', en: 'Juniper haircap' },
    fact: {
      fi: 'Kuivien kankaiden sammal, joka näyttää pieniltä katajanoksilta. Lehdet sulkeutuvat kuivassa.',
      sv: 'En mossa på torra hedar som liknar små enkvistar. Bladen sluter sig när det är torrt.',
      en: 'A moss of dry heaths that looks like tiny juniper sprigs. Its leaves close up when it is dry.',
    },
    photo: {
      file: 'images/juniper-haircap.webp',
      credit: 'E Wusk, CC BY-SA 4.0',
      source: 'File:Polytrichum juniperinum in the Blean.jpg',
    },
  },
  {
    id: 'ostrich-plume-feathermoss',
    latin: 'Ptilium crista-castrensis',
    name: { fi: 'Sulkasammal', sv: 'Kammossa', en: 'Ostrich-plume feathermoss' },
    fact: {
      fi: 'Kuusimetsien sammal, jonka versot ovat kuin säännöllisiä vihreitä sulkia.',
      sv: 'En mossa i granskog vars skott ser ut som regelbundna gröna fjädrar.',
      en: 'A spruce forest moss whose shoots look like neat green feathers.',
    },
    photo: {
      file: 'images/ostrich-plume-feathermoss.webp',
      credit: 'MPorciusCato, CC BY-SA 3.0',
      source: 'File:Ptilium crista-castrensis.jpg',
    },
  },
  {
    id: 'common-liverwort',
    latin: 'Marchantia polymorpha',
    name: { fi: 'Keuhkosammal', sv: 'Lungmossa', en: 'Common liverwort' },
    fact: {
      fi: 'Lehtimäinen maksasammal, jolla on pieniä sateenvarjoja. Kasvaa kosteilla paikoilla ja palaneella maalla.',
      sv: 'En bladlik levermossa med små paraplyer. Växer på fuktig och bränd mark.',
      en: 'A flat, leafy liverwort with tiny umbrellas. It grows on damp and burnt ground.',
    },
    photo: {
      file: 'images/common-liverwort.webp',
      credit: 'Manfred Morgner (ka-em-zwei-ein), CC BY-SA 3.0',
      source: 'File:Moos 5772.jpg',
    },
  },
  {
    id: 'bladderwrack',
    latin: 'Fucus vesiculosus',
    name: { fi: 'Rakkohauru', sv: 'Blåstång', en: 'Bladderwrack' },
    fact: {
      fi: 'Itämeren tärkeä ruskolevä, jota ilmarakot kannattelevat pystyssä. Monen eläimen koti.',
      sv: 'En viktig brunalg i Östersjön som hålls upprätt av luftblåsor. Hem för många djur.',
      en: 'A key brown seaweed of the Baltic, held upright by air bladders. It is home to many animals.',
    },
    photo: {
      file: 'images/bladderwrack.webp',
      credit: 'Chris_Parfitt from East Grinstead, West Sussex, England, CC BY 2.0',
      source: 'File:Devon seaweed.jpg',
    },
  },
  {
    id: 'monks-hood-lichen',
    latin: 'Hypogymnia physodes',
    name: { fi: 'Sormipaisukarve', sv: 'Blåslav', en: 'Monk\'s-hood lichen' },
    fact: {
      fi: 'Harmaa lehtijäkälä puiden rungoilla. Kestää ilmansaasteita paremmin kuin useimmat muut.',
      sv: 'En grå bladlav på trädstammar. Tål luftföroreningar bättre än de flesta andra.',
      en: 'A grey leafy lichen on tree trunks. It copes with air pollution better than most others.',
    },
    photo: {
      file: 'images/monks-hood-lichen.webp',
      credit: 'Dendrofil, CC BY-SA 3.0',
      source: 'File:Terčovka bublinatá.jpg',
    },
  },
  {
    id: 'oakmoss',
    latin: 'Evernia prunastri',
    name: { fi: 'Valkohankajäkälä', sv: 'Slånlav', en: 'Oakmoss' },
    fact: {
      fi: 'Vaaleanvihreä, litteähaarainen jäkälä, josta saadaan tuoksuainetta hajuvesiin.',
      sv: 'En ljusgrön lav med platta grenar som ger doftämnen till parfym.',
      en: 'A pale green, flat-branched lichen used as a scent in perfumes.',
    },
    photo: {
      file: 'images/oakmoss.webp',
      credit: 'Jason Hollinger, CC BY 2.0',
      source: 'File:Evernia prunastri - Flickr - pellaea.jpg',
    },
  },
  {
    id: 'dog-lichen',
    latin: 'Peltigera canina',
    name: { fi: 'Huopanahkajäkälä', sv: 'Filtlav', en: 'Dog lichen' },
    fact: {
      fi: 'Suuri harmaanruskea lehtijäkälä, jonka alapinnan juurimaiset säikeet muistuttavat hampaita.',
      sv: 'En stor gråbrun bladlav med rottrådar på undersidan som liknar tänder.',
      en: 'A large grey-brown leafy lichen with root-like threads below that look like teeth.',
    },
    photo: {
      file: 'images/dog-lichen.webp',
      credit: 'Anneli Salo, CC BY-SA 3.0',
      source: 'File:Peltigera canina Huopanahkajäkälä C V08 H4107.jpg',
    },
  },
  {
    id: 'easter-foam-lichen',
    latin: 'Stereocaulon paschale',
    name: { fi: 'Kangastinajäkälä', sv: 'Påskrislav', en: 'Easter foam lichen' },
    fact: {
      fi: 'Harmaa, kuohkea jäkälä, joka kasvaa mattoina kuivilla kankailla ja hiekalla.',
      sv: 'En grå, luftig lav som växer i mattor på torra hedar och sand.',
      en: 'A grey, foamy lichen that grows in mats on dry heaths and sand.',
    },
    photo: {
      file: 'images/easter-foam-lichen.webp',
      credit: 'Jerzy Opioła, CC BY-SA 4.0',
      source: 'File:Stereocaulon paschaleT87 (3).JPG',
    },
  },
  {
    id: 'charcoal-burner',
    latin: 'Russula cyanoxantha',
    kind: 'fungus',
    name: { fi: 'Kyyhkyhapero', sv: 'Brokkremla', en: 'Charcoal burner' },
    fact: {
      fi: 'Violetin ja vihreän kirjava hapero, jonka heltat tuntuvat rasvaisilta.',
      sv: 'En kremla i violett och grönt vars skivor känns feta.',
      en: 'A brittlegill mottled in purple and green whose gills feel greasy.',
    },
    photo: {
      file: 'images/charcoal-burner.webp',
      credit: 'Björn S..., CC BY-SA 2.0',
      source: 'File:Russula cyanoxantha (44290996435).jpg',
    },
  },
  {
    id: 'green-brittlegill',
    latin: 'Russula aeruginea',
    kind: 'fungus',
    name: { fi: 'Koivuhapero', sv: 'Grönkremla', en: 'Green brittlegill' },
    fact: {
      fi: 'Vihreälakkinen hapero, joka kasvaa koivun seurassa. Älä sekoita vihreään kärpässieneen.',
      sv: 'En grönhattad kremla som växer med björk. Får inte förväxlas med lömsk flugsvamp.',
      en: 'A green-capped brittlegill that grows with birch. It must not be confused with the death cap.',
    },
    photo: {
      file: 'images/green-brittlegill.webp',
      credit: 'Irene Andersson (irenea), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2005-08-18 Russula aeruginea 14354 mod.jpg',
    },
  },
  {
    id: 'blackening-brittlegill',
    latin: 'Russula nigricans',
    kind: 'fungus',
    name: { fi: 'Mustahapero', sv: 'Svartkremla', en: 'Blackening brittlegill' },
    fact: {
      fi: 'Suuri paksuhelttainen hapero, jonka malto punastuu ja sitten mustuu.',
      sv: 'En stor kremla med tjocka skivor vars kött först rodnar och sedan svartnar.',
      en: 'A big thick-gilled brittlegill whose flesh turns red and then black.',
    },
    photo: {
      file: 'images/blackening-brittlegill.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Dickblättrige Schwärz-Täubling Russula nigricans.jpg',
    },
  },
  {
    id: 'summer-bolete',
    latin: 'Boletus reticulatus',
    kind: 'fungus',
    name: { fi: 'Tammenherkkutatti', sv: 'Finluden stensopp', en: 'Summer bolete' },
    fact: {
      fi: 'Tammimetsien herkkutatti, jonka jalkaa peittää verkkomainen kuvio.',
      sv: 'En stensopp i ekskog med nätmönster på foten.',
      en: 'A bolete of oak woods with a net-like pattern on its stem.',
    },
    photo: {
      file: 'images/summer-bolete.webp',
      credit: 'Rude, CC BY-SA 3.0',
      source: 'File:Boletus.JPG',
    },
  },
  {
    id: 'pine-bolete',
    latin: 'Boletus pinophilus',
    kind: 'fungus',
    name: { fi: 'Männynherkkutatti', sv: 'Rödbrun stensopp', en: 'Pine bolete' },
    fact: {
      fi: 'Kuivien mäntykankaiden punaruskealakkinen herkkutatti.',
      sv: 'En stensopp med rödbrun hatt på torra tallhedar.',
      en: 'A bolete with a reddish-brown cap that grows on dry pine heaths.',
    },
    photo: {
      file: 'images/pine-bolete.webp',
      credit: 'Paffka, CC BY-SA 3.0',
      source: 'File:Boletus pinophilus3.JPG',
    },
  },
  {
    id: 'scarletina-bolete',
    latin: 'Neoboletus luridiformis',
    kind: 'fungus',
    name: { fi: 'Veritatti', sv: 'Blodsopp', en: 'Scarletina bolete' },
    fact: {
      fi: 'Tatti, jolla on punaiset pillinsuut ja jonka malto muuttuu leikattaessa heti tummansiniseksi.',
      sv: 'En sopp med röda porer vars kött genast blir mörkblått när man skär i det.',
      en: 'A bolete with red pores whose flesh turns dark blue at once when cut.',
    },
    photo: {
      file: 'images/scarletina-bolete.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Boletus erythropus 2010 G3.jpg',
    },
  },
  {
    id: 'pigs-ear',
    latin: 'Gomphus clavatus',
    kind: 'fungus',
    name: { fi: 'Pölkkysieni', sv: 'Violgubbe', en: 'Pig\'s ear' },
    fact: {
      fi: 'Harvinainen vanhojen kuusimetsien violetinruskea sieni, jonka lakki on katkaistun näköinen.',
      sv: 'En sällsynt violettbrun svamp i gammal granskog som ser avhuggen ut.',
      en: 'A rare purplish-brown fungus of old spruce forests that looks cut off at the top.',
    },
    photo: {
      file: 'images/pigs-ear.webp',
      credit: 'Vavrin, CC BY-SA 3.0',
      source: 'File:Gomphus clavatus II Totes Gebirge.jpg',
    },
  },
  {
    id: 'giant-club',
    latin: 'Clavariadelphus pistillaris',
    kind: 'fungus',
    name: { fi: 'Isonuijakas', sv: 'Stor klubbsvamp', en: 'Giant club' },
    fact: {
      fi: 'Nuijan muotoinen kellanruskea sieni, joka kasvaa lehtimetsissä kalkkimaalla.',
      sv: 'En klubbformad gulbrun svamp som växer i lövskog på kalkmark.',
      en: 'A club-shaped yellow-brown fungus of broadleaf woods on limy soil.',
    },
    photo: {
      file: 'images/giant-club.webp',
      credit: 'Francisco J. Díez Martín, CC BY-SA 2.5',
      source: 'File:Clavariadelphus-pistillaris.jpg',
    },
  },
  {
    id: 'fairy-inkcap',
    latin: 'Coprinellus disseminatus',
    kind: 'fungus',
    name: { fi: 'Parvimustesieni', sv: 'Stubbläcksvamp', en: 'Fairy inkcap' },
    fact: {
      fi: 'Pikkuruisia vaaleita sieniä, jotka kasvavat satojen parvina lahoilla kannoilla.',
      sv: 'Pyttesmå ljusa svampar som växer i hundratal på murkna stubbar.',
      en: 'Tiny pale mushrooms that grow by the hundred on rotting stumps.',
    },
    photo: {
      file: 'images/fairy-inkcap.webp',
      credit: 'Alan Rockefeller, CC BY 4.0',
      source: 'File:Coprinellus disseminatus group.jpg',
    },
  },
  {
    id: 'the-prince',
    latin: 'Agaricus augustus',
    kind: 'fungus',
    name: { fi: 'Upeaherkkusieni', sv: 'Kungschampinjon', en: 'The prince' },
    fact: {
      fi: 'Suuri kullanruskeasuomuinen herkkusieni, joka tuoksuu mantelilta.',
      sv: 'En stor champinjon med guldbruna fjäll som doftar mandel.',
      en: 'A large mushroom with golden-brown scales that smells of almonds.',
    },
    photo: {
      file: 'images/the-prince.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Agaricus augustus 2011 G1.jpg',
    },
  },
  {
    id: 'yellow-stainer',
    latin: 'Agaricus xanthodermus',
    kind: 'fungus',
    name: { fi: 'Myrkkyherkkusieni', sv: 'Karbolchampinjon', en: 'Yellow stainer' },
    fact: {
      fi: 'Herkkusienen myrkyllinen kaksoisolento: jalan tyvi muuttuu leikattaessa keltaiseksi ja haisee musteelta.',
      sv: 'Champinjonens giftiga dubbelgångare: fotens bas gulnar när man skär i den och luktar bläck.',
      en: 'The poisonous double of the field mushroom: its stem base turns yellow when cut and smells of ink.',
    },
    photo: {
      file: 'images/yellow-stainer.webp',
      credit: 'Copyright ©2011 Byrain, Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2011-10-13 Agaricus xanthodermus Genev 181971.jpg',
    },
  },
  {
    id: 'jewelled-amanita',
    latin: 'Amanita gemmata',
    kind: 'fungus',
    name: { fi: 'Narsissikärpässieni', sv: 'Gul flugsvamp', en: 'Jewelled amanita' },
    fact: {
      fi: 'Vaaleankeltainen kärpässieni, jonka lakissa on valkoisia laikkuja. Myrkyllinen.',
      sv: 'En ljusgul flugsvamp med vita fläckar på hatten. Giftig.',
      en: 'A pale yellow relative of the fly agaric with white patches on its cap. It is poisonous.',
    },
    photo: {
      file: 'images/jewelled-amanita.webp',
      credit: 'Andreas Kunze, CC BY-SA 3.0',
      source: 'File:2009-07-21 Amanita gemmata.jpg',
    },
  },
  {
    id: 'snowy-waxcap',
    latin: 'Cuphophyllus virgineus',
    kind: 'fungus',
    name: { fi: 'Neidonvahakas', sv: 'Vit vaxskivling', en: 'Snowy waxcap' },
    fact: {
      fi: 'Niittyjen valkoinen, kosteanhohtoinen pikkusieni, jolla on harvat heltat.',
      sv: 'En liten vit svamp på ängar med fuktig glans och glesa skivor.',
      en: 'A small white, moist-looking meadow mushroom with widely spaced gills.',
    },
    photo: {
      file: 'images/snowy-waxcap.webp',
      credit: 'Andreas Kunze, CC BY-SA 3.0',
      source: 'File:2007-10-20 Cuphophyllus virgineus.jpg',
    },
  },
  {
    id: 'golden-waxcap',
    latin: 'Hygrocybe chlorophana',
    kind: 'fungus',
    name: { fi: 'Keltavahakas', sv: 'Gul vaxskivling', en: 'Golden waxcap' },
    fact: {
      fi: 'Kirkkaankeltainen limainen sieni vanhoilla laidunniityillä.',
      sv: 'En klargul slemmig svamp på gamla betesmarker.',
      en: 'A bright yellow, slimy mushroom of old pastures.',
    },
    photo: {
      file: 'images/golden-waxcap.webp',
      credit: 'Dan Molter (shroomydan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2011-09-29 Hygrocybe chlorophana (Fr.) Wunsche 196493.jpg',
    },
  },
  {
    id: 'parrot-waxcap',
    latin: 'Gliophorus psittacinus',
    kind: 'fungus',
    name: { fi: 'Papukaijavahakas', sv: 'Papegojvaxskivling', en: 'Parrot waxcap' },
    fact: {
      fi: 'Limainen sieni, joka on nuorena vihreä ja muuttuu iän myötä keltaiseksi tai vaaleanpunaiseksi.',
      sv: 'En slemmig svamp som är grön som ung och blir gul eller rosa med åldern.',
      en: 'A slimy mushroom that is green when young and turns yellow or pink with age.',
    },
    photo: {
      file: 'images/parrot-waxcap.webp',
      credit: 'Alan Rockefeller, CC BY 4.0',
      source: 'File:Gliophorus psittacinus 169570360.jpg',
    },
  },
  {
    id: 'aniseed-funnel',
    latin: 'Clitocybe odora',
    kind: 'fungus',
    name: { fi: 'Vihertuoksumalikka', sv: 'Grön trattskivling', en: 'Aniseed funnel' },
    fact: {
      fi: 'Sinivihreä sieni, jonka voimakas aniksen tuoksu kertoo siitä jo matkan päästä.',
      sv: 'En blågrön svamp vars starka anisdoft känns på avstånd.',
      en: 'A blue-green mushroom whose strong smell of aniseed gives it away from a distance.',
    },
    photo: {
      file: 'images/aniseed-funnel.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Clitocybe-odora.jpg',
    },
  },
  {
    id: 'birch-knight',
    latin: 'Tricholoma fulvum',
    kind: 'fungus',
    name: { fi: 'Täplähelttavalmuska', sv: 'Fläckmusseron', en: 'Birch knight' },
    fact: {
      fi: 'Koivujen seurassa kasvava punaruskea sieni, jonka keltaisiin helttoihin tulee ruskeita täpliä.',
      sv: 'En rödbrun svamp under björkar vars gula skivor får bruna fläckar.',
      en: 'A reddish-brown mushroom under birches whose yellow gills develop brown spots.',
    },
    photo: {
      file: 'images/birch-knight.webp',
      credit: 'Strobilomyces, CC BY-SA 3.0',
      source: 'File:Tricholoma fulvum 041031w.jpg',
    },
  },
  {
    id: 'sulphur-knight',
    latin: 'Tricholoma sulphureum',
    kind: 'fungus',
    name: { fi: 'Rikkivalmuska', sv: 'Svavelmusseron', en: 'Sulphur knight' },
    fact: {
      fi: 'Rikinkeltainen sieni, joka haisee kaasulta. Ei syötävä.',
      sv: 'En svavelgul svamp som luktar gas. Inte ätlig.',
      en: 'A sulphur-yellow mushroom that smells of gas. It is not edible.',
    },
    photo: {
      file: 'images/sulphur-knight.webp',
      credit: 'Andreas Kunze, CC BY-SA 3.0',
      source: 'File:2010-09-17 Tricholoma sulphureum.jpg',
    },
  },
  {
    id: 'shaggy-scalycap',
    latin: 'Pholiota squarrosa',
    kind: 'fungus',
    name: { fi: 'Pörhösuomuhelokka', sv: 'Fjällig tofsskivling', en: 'Shaggy scalycap' },
    fact: {
      fi: 'Oljenkeltainen pystysuomuinen sieni, joka kasvaa kimppuina puiden tyvellä.',
      sv: 'En halmgul svamp med uppstående fjäll som växer i knippen vid trädens bas.',
      en: 'A straw-yellow mushroom with upright scales that grows in clumps at the base of trees.',
    },
    photo: {
      file: 'images/shaggy-scalycap.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:Pholiota squarrosa JPG2.jpg',
    },
  },
  {
    id: 'plums-and-custard',
    latin: 'Tricholomopsis rutilans',
    kind: 'fungus',
    name: { fi: 'Purppuralahovalmuska', sv: 'Prickmusseron', en: 'Plums and custard' },
    fact: {
      fi: 'Havupuiden kannoilla kasvava sieni: purppuranpunainen lakki ja keltaiset heltat.',
      sv: 'En svamp på barrträdsstubbar: purpurröd hatt och gula skivor.',
      en: 'A mushroom of conifer stumps with a plum-red cap and custard-yellow gills.',
    },
    photo: {
      file: 'images/plums-and-custard.webp',
      credit: 'Strobilomyces; derivative work: Ak ccm, CC BY-SA 3.0',
      source: 'File:2007-09-25 Tricholomopsis rutilans crop.jpg',
    },
  },
  {
    id: 'lilac-bonnet',
    latin: 'Mycena pura',
    kind: 'fungus',
    name: { fi: 'Sinipunahiippo', sv: 'Rättikhätta', en: 'Lilac bonnet' },
    fact: {
      fi: 'Pieni vaaleanvioletti sieni, joka haisee retiisiltä. Myrkyllinen.',
      sv: 'En liten ljuslila svamp som luktar rädisa. Giftig.',
      en: 'A small lilac mushroom that smells of radish. It is poisonous.',
    },
    photo: {
      file: 'images/lilac-bonnet.webp',
      credit: 'Aleksandar Đukić, CC BY-SA 4.0',
      source: 'File:Mycena pura 11.jpg',
    },
  },
  {
    id: 'collared-earthstar',
    latin: 'Geastrum triplex',
    kind: 'fungus',
    name: { fi: 'Kaulusmaatähti', sv: 'Kragjordstjärna', en: 'Collared earthstar' },
    fact: {
      fi: 'Maatähti, jonka itiöpallo istuu kuin kulhossa kauluksen päällä.',
      sv: 'En jordstjärna vars sporboll sitter som i en skål på en krage.',
      en: 'An earthstar whose spore ball sits on a collar as if in a bowl.',
    },
    photo: {
      file: 'images/collared-earthstar.webp',
      credit: 'JJ Harrison, CC BY-SA 4.0',
      source: 'File:Geastrum triplex - Bola Creek.jpg',
    },
  },
  {
    id: 'sessile-earthstar',
    latin: 'Geastrum fimbriatum',
    kind: 'fungus',
    name: { fi: 'Ripsimaatähti', sv: 'Fransig jordstjärna', en: 'Sessile earthstar' },
    fact: {
      fi: 'Kuusimetsien pieni maatähti, jonka itiöt pöllähtävät sadepisaran osuessa palloon.',
      sv: 'En liten jordstjärna i granskog vars sporer pustar ut när en regndroppe träffar bollen.',
      en: 'A small earthstar of spruce woods that puffs out spores when a raindrop hits its ball.',
    },
    photo: {
      file: 'images/sessile-earthstar.webp',
      credit: 'Andreas Kunze, CC BY-SA 3.0',
      source: 'File:2007-10-13 Geastrum fimbriatum.jpg',
    },
  },
  {
    id: 'common-birds-nest',
    latin: 'Crucibulum laeve',
    kind: 'fungus',
    name: { fi: 'Leipäkorisieni', sv: 'Gul brödkorgssvamp', en: 'Common bird\'s nest' },
    fact: {
      fi: 'Pikkuruinen kuppi, jossa on "munia". Sadepisarat sinkoavat itiöpaketit ulos.',
      sv: 'En pytteliten skål med "ägg". Regndroppar skjuter ut sporpaketen.',
      en: 'A tiny cup holding "eggs". Raindrops splash the spore packets out.',
    },
    photo: {
      file: 'images/common-birds-nest.webp',
      credit: 'Gilles San Martin, CC BY-SA 2.0',
      source: 'File:Crucibulum laeve - Vieux-Sautour2.jpg',
    },
  },
  {
    id: 'willow-bracket',
    latin: 'Phellinus igniarius',
    kind: 'fungus',
    name: { fi: 'Arinakääpä', sv: 'Eldticka', en: 'Willow bracket' },
    fact: {
      fi: 'Kivikova harmaa kääpä pajujen ja koivujen rungoilla. Voi elää vuosikymmeniä.',
      sv: 'En stenhård grå ticka på sälg och björk. Kan leva i årtionden.',
      en: 'A rock-hard grey bracket fungus on willows and birches. It can live for decades.',
    },
    photo: {
      file: 'images/willow-bracket.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Phellinus igniarius Oak 2009 G1.jpg',
    },
  },
  {
    id: 'dryads-saddle',
    latin: 'Cerioporus squamosus',
    kind: 'fungus',
    name: { fi: 'Suomukääpä', sv: 'Fjällticka', en: 'Dryad\'s saddle' },
    fact: {
      fi: 'Viuhkamainen suuri kääpä, jonka pinnalla on tummia suomuja. Tuoksuu kurkulta.',
      sv: 'En stor solfjäderformad ticka med mörka fjäll. Doftar gurka.',
      en: 'A large fan-shaped bracket with dark scales. It smells of cucumber.',
    },
    photo: {
      file: 'images/dryads-saddle.webp',
      credit: 'Dan Molter, CC BY-SA 3.0',
      source: 'File:Polyporus squamosus Molter.jpg',
    },
  },
  {
    id: 'cinnabar-polypore',
    latin: 'Pycnoporus cinnabarinus',
    kind: 'fungus',
    name: { fi: 'Punakääpä', sv: 'Cinnoberticka', en: 'Cinnabar polypore' },
    fact: {
      fi: 'Kirkkaan oranssinpunainen kääpä kuolleilla lehtipuilla. Antaa oranssia väriä.',
      sv: 'En klart orangeröd ticka på döda lövträd. Ger orange färg.',
      en: 'A bright orange-red bracket on dead broadleaf trees. It gives an orange dye.',
    },
    photo: {
      file: 'images/cinnabar-polypore.webp',
      credit: 'Nathan Wilson (nathan), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Pycnoporus cinnabarinus (Jacq.) P. Karst 153.jpg',
    },
  },
  {
    id: 'hairy-curtain-crust',
    latin: 'Stereum hirsutum',
    kind: 'fungus',
    name: { fi: 'Karvanahakka', sv: 'Raggskinn', en: 'Hairy curtain crust' },
    fact: {
      fi: 'Keltaoranssi, karvapintainen kääväkäs, joka kasvaa limittäin kuolleilla oksilla.',
      sv: 'En gulorange, luden skinnsvamp som växer i lager på döda grenar.',
      en: 'A yellow-orange, hairy crust fungus that grows in layers on dead branches.',
    },
    photo: {
      file: 'images/hairy-curtain-crust.webp',
      credit: 'tomasz przechlewski from Sopot, Poland, CC BY 2.0',
      source: 'File:Stereum hirsutum - False Turkey Tail.jpg',
    },
  },
  {
    id: 'jelly-tooth',
    latin: 'Pseudohydnum gelatinosum',
    kind: 'fungus',
    name: { fi: 'Orahytykkä', sv: 'Gelétagging', en: 'Jelly tooth' },
    fact: {
      fi: 'Läpikuultava hyytelömäinen sieni, jonka alapinnalla on pehmeitä piikkejä.',
      sv: 'En genomskinlig geléliknande svamp med mjuka taggar på undersidan.',
      en: 'A see-through, jelly-like fungus with soft spines underneath.',
    },
    photo: {
      file: 'images/jelly-tooth.webp',
      credit: 'Alan Rockefeller, CC BY-SA 3.0',
      source: 'File:Pseudohydnum gelatinosum.jpg',
    },
  },
  {
    id: 'jelly-baby',
    latin: 'Leotia lubrica',
    kind: 'fungus',
    name: { fi: 'Rustonupikka', sv: 'Slemmurkling', en: 'Jelly baby' },
    fact: {
      fi: 'Pieni oliivinkeltainen, limapäinen sieni, joka kasvaa ryhminä metsän sammalikossa.',
      sv: 'En liten olivgul svamp med slemmigt huvud som växer i grupper i mossan.',
      en: 'A small olive-yellow fungus with a slimy head that grows in groups in moss.',
    },
    photo: {
      file: 'images/jelly-baby.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Grüngelbes Gallertkäppchen Leotia lubrica.JPG',
    },
  },
  {
    id: 'black-bulgar',
    latin: 'Bulgaria inquinans',
    kind: 'fungus',
    name: { fi: 'Pikiliimakka', sv: 'Limsvamp', en: 'Black bulgar' },
    fact: {
      fi: 'Mustia kumimaisia nappeja vasta kaatuneen tammen tai pyökin kuorella.',
      sv: 'Svarta gummiaktiga knappar på barken av nyfälld ek eller bok.',
      en: 'Black rubbery buttons on the bark of freshly fallen oak or beech.',
    },
    photo: {
      file: 'images/black-bulgar.webp',
      credit: 'Pethan at Dutch Wikipedia, CC BY-SA 3.0',
      source: 'File:Bulgaria inquinans volwassen.jpg',
    },
  },
  {
    id: 'dead-mans-fingers',
    latin: 'Xylaria polymorpha',
    kind: 'fungus',
    name: { fi: 'Nuijasarvisieni', sv: 'Tjockhorn', en: 'Dead man\'s fingers' },
    fact: {
      fi: 'Kannon tyvestä nousevia mustia, turvonneita "sormia". Näky on hieman aavemainen.',
      sv: 'Svarta, svullna "fingrar" som sticker upp vid en stubbe. En lite kuslig syn.',
      en: 'Black, swollen "fingers" that rise from the base of a stump. It is a slightly eerie sight.',
    },
    photo: {
      file: 'images/dead-mans-fingers.webp',
      credit: 'Michael Gäbler, CC BY 3.0',
      source: 'File:Dead man\'s fingers Xylaria polymorpha.jpg',
    },
  },
  {
    id: 'hooded-false-morel',
    latin: 'Gyromitra infula',
    kind: 'fungus',
    name: { fi: 'Piispanhiippa', sv: 'Biskopsmössa', en: 'Hooded false morel' },
    fact: {
      fi: 'Syksyinen korvasienen sukulainen, jonka ruskea lakki on satulan muotoinen. Myrkyllinen.',
      sv: 'En höstlig släkting till stenmurklan med sadelformad brun hatt. Giftig.',
      en: 'An autumn relative of the false morel with a saddle-shaped brown cap. It is poisonous.',
    },
    photo: {
      file: 'images/hooded-false-morel.webp',
      credit: 'Sasata, CC BY-SA 3.0',
      source: 'File:Gyromitra infula Sasata.jpg',
    },
  },
  {
    id: 'bloodroot',
    latin: 'Sanguinaria canadensis',
    kind: 'flower',
    name: { fi: 'Lumikki', sv: 'Blodört', en: 'Bloodroot' },
    fact: {
      fi: 'Valkoinen kevätkukka, jonka juuresta vuotaa verenpunaista nestettä.',
      sv: 'En vit vårblomma vars rot blöder blodröd saft.',
      en: 'A white spring flower whose root bleeds blood-red sap.',
    },
    photo: {
      file: 'images/bloodroot.webp',
      credit: 'UpstateNYer, CC BY-SA 3.0',
      source: 'File:Bloodroot (Sanguinaria canadensis).jpeg',
    },
  },
  {
    id: 'dutchmans-breeches',
    latin: 'Dicentra cucullaria',
    kind: 'flower',
    name: { fi: 'Valkosydän', sv: 'Sjömanshjärta', en: 'Dutchman\'s breeches' },
    unverified: ['fi'],
    fact: {
      fi: 'Valkoiset kukat roikkuvat varressa kuin housut pyykkinarulla.',
      sv: 'De vita blommorna hänger på stjälken som byxor på en tvättlina.',
      en: 'Its white flowers hang from the stem like trousers on a washing line.',
    },
    photo: {
      file: 'images/dutchmans-breeches.webp',
      credit: 'Holly Cheng, public domain',
      source: 'File:Dicentra cucullaria.JPG',
    },
  },
  {
    id: 'scarlet-beebalm',
    latin: 'Monarda didyma',
    kind: 'flower',
    name: { fi: 'Punaväriminttu', sv: 'Röd temynta', en: 'Scarlet beebalm' },
    fact: {
      fi: 'Punainen, rönsyilevä kukka, joka tuoksuu mintulta. Lehdistä on keitetty teetä.',
      sv: 'En röd, yvig blomma som doftar mynta. Av bladen har man kokat te.',
      en: 'A shaggy red flower that smells of mint. Its leaves have been used for tea.',
    },
    photo: {
      file: 'images/scarlet-beebalm.webp',
      credit: 'Joe Schneid, Louisville, Kentucky, CC BY 3.0',
      source: 'File:RubyThroatedHummingbird(Crop).jpg',
    },
  },
  {
    id: 'new-england-aster',
    latin: 'Symphyotrichum novae-angliae',
    kind: 'flower',
    name: { fi: 'Tuoksuasteri', sv: 'Luktaster', en: 'New England aster' },
    fact: {
      fi: 'Syksyllä kukkiva violetti asteri, jonka keskusta on keltainen. Tärkeä mesikasvi vaeltaville perhosille.',
      sv: 'En lila aster med gul mitt som blommar på hösten. Viktig för flyttande fjärilar.',
      en: 'A purple aster with a yellow centre that blooms in autumn. It feeds migrating butterflies.',
    },
    photo: {
      file: 'images/new-england-aster.webp',
      credit: 'Andrew Sebastian, CC BY 4.0',
      source: 'File:Symphyotrichum novae-angliae flower (24).jpg',
    },
  },
  {
    id: 'canada-goldenrod',
    latin: 'Solidago canadensis',
    kind: 'flower',
    name: { fi: 'Kanadanpiisku', sv: 'Kanadensiskt gullris', en: 'Canada goldenrod' },
    fact: {
      fi: 'Korkea keltakukkainen kasvi, joka on levinnyt puutarhoista Eurooppaan haitaksi asti.',
      sv: 'En hög gulblommig växt som spritt sig från trädgårdar i Europa och blivit ett problem.',
      en: 'A tall yellow-flowered plant that has escaped from gardens in Europe and become a problem.',
    },
    photo: {
      file: 'images/canada-goldenrod.webp',
      credit: 'Georg Slickers, CC BY-SA 4.0',
      source: 'File:Solidago canadensis 20050815 248.jpg',
    },
  },
  {
    id: 'mayapple',
    latin: 'Podophyllum peltatum',
    kind: 'flower',
    name: { fi: 'Amerikanjalkalehti', sv: 'Amerikanskt fotblad', en: 'Mayapple' },
    unverified: ['sv'],
    fact: {
      fi: 'Metsänpohjan kasvi, jolla on kaksi sateenvarjomaista lehteä ja niiden haarassa yksi valkoinen kukka.',
      sv: 'En skogsväxt med två paraplylika blad och en enda vit blomma i vecket.',
      en: 'A woodland plant with two umbrella-like leaves and a single white flower in the fork.',
    },
    photo: {
      file: 'images/mayapple.webp',
      credit: 'Velocicaptor, public domain',
      source: 'File:PoisonousMayApple099.jpg',
    },
  },
  {
    id: 'american-pokeweed',
    latin: 'Phytolacca americana',
    kind: 'berry',
    name: { fi: 'Lännenkermesmarja', sv: 'Amerikanskt kermesbär', en: 'American pokeweed' },
    fact: {
      fi: 'Korkea kasvi, jolla on punainen varsi ja mustat, myrkylliset marjat. Marjoista on saatu mustetta.',
      sv: 'En hög växt med röd stjälk och svarta, giftiga bär. Av bären har man gjort bläck.',
      en: 'A tall plant with a red stem and black, poisonous berries. The berries have been used for ink.',
    },
    photo: {
      file: 'images/american-pokeweed.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Phytolacca americana 004.JPG',
    },
  },
  {
    id: 'saskatoon-serviceberry',
    latin: 'Amelanchier alnifolia',
    kind: 'berry',
    name: { fi: 'Marjatuomipihlaja', sv: 'Sen häggmispel', en: 'Saskatoon serviceberry' },
    fact: {
      fi: 'Pensas, jonka makeat sinimustat marjat olivat tärkeitä preerioiden alkuperäiskansoille.',
      sv: 'En buske vars söta blåsvarta bär var viktiga för präriens urfolk.',
      en: 'A shrub whose sweet blue-black berries were important to the native peoples of the prairies.',
    },
    photo: {
      file: 'images/saskatoon-serviceberry.webp',
      credit: 'Lazarus000, CC BY-SA 4.0',
      source: 'File:Amelanchier alnifolia, Castle Provincial Park.jpg',
    },
  },
  {
    id: 'highbush-blueberry',
    latin: 'Vaccinium corymbosum',
    kind: 'berry',
    name: { fi: 'Pensasmustikka', sv: 'Amerikanskt blåbär', en: 'Highbush blueberry' },
    fact: {
      fi: 'Kaupan pensasmustikan kantamuoto. Marja on sisältä vaalea, toisin kuin metsämustikka.',
      sv: 'Stamformen till butikens blåbär. Bäret är ljust inuti, till skillnad från skogsblåbär.',
      en: 'The ancestor of shop blueberries. Its berries are pale inside, unlike the wild European bilberry.',
    },
    photo: {
      file: 'images/highbush-blueberry.webp',
      credit: 'Meggar at English Wikipedia, CC BY-SA 3.0',
      source: 'File:Vaccinium corymbosum 1.jpg',
    },
  },
  {
    id: 'shagbark-hickory',
    latin: 'Carya ovata',
    kind: 'tree',
    name: { fi: 'Valkohikkori', sv: 'Skidhickory', en: 'Shagbark hickory' },
    fact: {
      fi: 'Puu, jonka kuori irtoaa rungosta pitkinä rosoisina liuskoina. Pähkinät ovat syötäviä.',
      sv: 'Ett träd vars bark lossnar i långa ruggiga remsor. Nötterna är ätliga.',
      en: 'A tree whose bark peels off in long shaggy strips. Its nuts are edible.',
    },
    photo: {
      file: 'images/shagbark-hickory.webp',
      credit: 'Ar rouz, CC BY-SA 4.0',
      source: 'File:Carya ovata Noyer blanc.jpg',
    },
  },
  {
    id: 'pecan',
    latin: 'Carya illinoinensis',
    kind: 'tree',
    name: { fi: 'Pekaanipähkinä', sv: 'Pekanträd', en: 'Pecan' },
    fact: {
      fi: 'Teksasin osavaltiopuu, jonka pähkinöistä leivotaan pekaanipiirakkaa.',
      sv: 'Texas delstatsträd vars nötter används i pekanpaj.',
      en: 'The state tree of Texas, whose nuts go into pecan pie.',
    },
    photo: {
      file: 'images/pecan.webp',
      credit: 'James St. John, CC BY 2.0',
      source: 'File:Carya illinoinensis (pecan tree) 1 (24790682337).jpg',
    },
  },
  {
    id: 'eastern-red-cedar',
    latin: 'Juniperus virginiana',
    kind: 'tree',
    name: { fi: 'Kynäkataja', sv: 'Blyerts-en', en: 'Eastern red cedar' },
    fact: {
      fi: 'Kataja, jonka tuoksuvasta punaisesta puusta on tehty lyijykyniä.',
      sv: 'En en vars doftande röda trä har använts till blyertspennor.',
      en: 'A juniper whose scented red wood has been used for pencils.',
    },
    photo: {
      file: 'images/eastern-red-cedar.webp',
      credit: 'Greg Hume, CC BY-SA 3.0',
      source: 'File:Juniperus virginiana near Oxford, Ohio.jpg',
    },
  },
  {
    id: 'sugar-pine',
    latin: 'Pinus lambertiana',
    kind: 'tree',
    name: { fi: 'Sokerimänty', sv: 'Sockertall', en: 'Sugar pine' },
    fact: {
      fi: 'Maailman korkein mänty, jonka kävyt voivat kasvaa puolen metrin pituisiksi.',
      sv: 'Världens högsta tall, vars kottar kan bli en halvmeter långa.',
      en: 'The world\'s tallest pine, with cones that can grow half a metre long.',
    },
    photo: {
      file: 'images/sugar-pine.webp',
      credit: 'Mitch from Costa Mesa, CA, USA, CC BY-SA 2.0',
      source: 'File:Pinus lambertiana cones Cucamonga Peak.jpg',
    },
  },
  {
    id: 'engelmann-spruce',
    latin: 'Picea engelmannii',
    kind: 'tree',
    name: { fi: 'Engelmanninkuusi', sv: 'Engelmannsgran', en: 'Engelmann spruce' },
    fact: {
      fi: 'Kalliovuorten korkeiden rinteiden kuusi. Puu kaikuu hyvin, ja siitä tehdään kitaroita.',
      sv: 'En gran på Klippiga bergens höga sluttningar. Träet klingar väl och används till gitarrer.',
      en: 'A spruce of high slopes in the Rocky Mountains. Its wood resonates well and is used for guitars.',
    },
    photo: {
      file: 'images/engelmann-spruce.webp',
      credit: 'Famartin, CC BY-SA 3.0',
      source: 'File:2013-07-14 11 03 15 Immature Engelmann Spruce cones along the Wheeler Peak Summit Trail.jpg',
    },
  },
  {
    id: 'blue-spruce',
    latin: 'Picea pungens',
    kind: 'tree',
    name: { fi: 'Okakuusi', sv: 'Blågran', en: 'Blue spruce' },
    fact: {
      fi: 'Kalliovuorten kuusi, jonka neulaset ovat hopeansinisiä ja teräviä. Suosittu pihapuu.',
      sv: 'En gran från Klippiga bergen med silverblå, vassa barr. Ett populärt trädgårdsträd.',
      en: 'A Rocky Mountain spruce with sharp, silvery-blue needles. It is a popular garden tree.',
    },
    photo: {
      file: 'images/blue-spruce.webp',
      credit: 'JustTooLazy, CC BY 2.0',
      source: 'File:Picea pungens foliage Pecos Wilderness.jpg',
    },
  },
  {
    id: 'western-hemlock',
    latin: 'Tsuga heterophylla',
    kind: 'tree',
    name: { fi: 'Lännenhemlokki', sv: 'Jättehemlock', en: 'Western hemlock' },
    fact: {
      fi: 'Länsirannikon sademetsien jättipuu, jonka latva nuokkuu. Ei myrkyllinen kuten samanniminen kasvi.',
      sv: 'Ett jätteträd i västkustens regnskogar med hängande topp. Inte giftigt som växten hemlock.',
      en: 'A giant of the west coast rainforests with a drooping tip. It is not poisonous like the plant called hemlock.',
    },
    photo: {
      file: 'images/western-hemlock.webp',
      credit: 'Peter Stevens from Seattle, CC BY 2.0',
      source: 'File:Tsuga heterophylla cone Mt Washington.jpg',
    },
  },
  {
    id: 'staghorn-sumac',
    latin: 'Rhus typhina',
    kind: 'tree',
    name: { fi: 'Samettisumakki', sv: 'Rönnsumak', en: 'Staghorn sumac' },
    fact: {
      fi: 'Pikkupuu, jonka samettiset oksat muistuttavat hirven sarvia ja lehdet hehkuvat syksyllä punaisina.',
      sv: 'Ett litet träd med sammetslena grenar som hjorthorn och röda höstlöv.',
      en: 'A small tree with velvety branches like deer antlers and glowing red autumn leaves.',
    },
    photo: {
      file: 'images/staghorn-sumac.webp',
      credit: 'The original uploader was Muggwort17 at English Wikipedia., public domain',
      source: 'File:Rhty 002 lhp.jpg',
    },
  },
  {
    id: 'ocotillo',
    latin: 'Fouquieria splendens',
    kind: 'flower',
    name: { fi: 'Hehkuokotillo', sv: 'Ocotillo', en: 'Ocotillo' },
    unverified: ['sv'],
    fact: {
      fi: 'Aavikon piikikäs pensas, joka näyttää kuolleelta, kunnes sade tuo lehdet muutamassa päivässä.',
      sv: 'En taggig ökenbuske som ser död ut tills regn ger den blad på några dagar.',
      en: 'A spiny desert shrub that looks dead until rain brings out leaves within days.',
    },
    photo: {
      file: 'images/ocotillo.webp',
      credit: 'DiverDave, CC BY-SA 3.0',
      source: 'File:Fouquieria splendens-02.JPG',
    },
  },
  {
    id: 'fishhook-barrel-cactus',
    latin: 'Ferocactus wislizeni',
    kind: 'flower',
    name: { fi: 'Kalankoukkutynnyrikaktus', sv: 'Guldtoppskaktus', en: 'Fishhook barrel cactus' },
    unverified: ['fi'],
    fact: {
      fi: 'Tynnyrimäinen kaktus, jonka piikit ovat kalakoukun muotoisia. Kallistuu usein etelään.',
      sv: 'En tunnformad kaktus med taggar som fiskkrokar. Lutar ofta mot söder.',
      en: 'A barrel-shaped cactus with fish-hook spines. It often leans towards the south.',
    },
    photo: {
      file: 'images/fishhook-barrel-cactus.webp',
      credit: 'Matthew Robinson from Santa Monica, USA, CC BY 2.0',
      source: 'File:Ferocactus wislizeni338980330.jpg',
    },
  },
  {
    id: 'creosote-bush',
    latin: 'Larrea tridentata',
    kind: 'flower',
    name: { fi: 'Kreosoottipensas', sv: 'Kreosotbuske', en: 'Creosote bush' },
    fact: {
      fi: 'Aavikon pensas, joka tuoksuu sateen jälkeen. Yksi kasvusto on arviolta 11 700 vuotta vanha.',
      sv: 'En ökenbuske som doftar efter regn. Ett bestånd uppskattas vara 11 700 år gammalt.',
      en: 'A desert shrub with a strong scent after rain. One stand is thought to be 11,700 years old.',
    },
    photo: {
      file: 'images/creosote-bush.webp',
      credit: 'Eric in SF, CC BY-SA 3.0',
      source: 'File:Larrea tridentata Furnace Creek.jpg',
    },
  },
  {
    id: 'mountain-ash',
    latin: 'Eucalyptus regnans',
    kind: 'tree',
    name: { fi: 'Kuningaseukalyptus', sv: 'Jätteeukalyptus', en: 'Mountain ash' },
    fact: {
      fi: 'Maailman korkein kukkiva kasvi: yksi tasmanialainen puu on noin sata metriä korkea.',
      sv: 'Världens högsta blommande växt: ett träd på Tasmanien är omkring hundra meter högt.',
      en: 'The world\'s tallest flowering plant: one tree in Tasmania stands about a hundred metres high.',
    },
    photo: {
      file: 'images/mountain-ash.webp',
      credit: 'Allthingsnative, CC BY 4.0',
      source: 'File:Eucalyptus regnans foliage.jpg',
    },
  },
  {
    id: 'albany-pitcher-plant',
    latin: 'Cephalotus follicularis',
    name: { fi: 'Maarulehti', sv: 'Säckfälla', en: 'Albany pitcher plant' },
    fact: {
      fi: 'Pieni lihansyöjäkasvi, jonka kannumaiset lehdet hukuttavat muurahaisia. Kasvaa vain Lounais-Australiassa.',
      sv: 'En liten köttätande växt vars kannor dränker myror. Finns bara i sydvästra Australien.',
      en: 'A small meat-eating plant whose pitchers drown ants. It grows only in south-western Australia.',
    },
    photo: {
      file: 'images/albany-pitcher-plant.webp',
      credit: 'Holger Hennern, CC BY-SA 3.0',
      source: 'File:Cephalotus follicularis Hennern 3.jpg',
    },
  },
  {
    id: 'common-hawthorn',
    latin: 'Crataegus monogyna',
    kind: 'tree',
    name: { fi: 'Tylppöorapihlaja', sv: 'Trubbhagtorn', en: 'Common hawthorn' },
    fact: {
      fi: 'Piikikäs pensas, jolla on valkoiset kukat keväällä ja punaiset marjat syksyllä.',
      sv: 'En taggig buske med vita blommor på våren och röda bär på hösten.',
      en: 'A thorny shrub with white flowers in spring and red berries in autumn.',
    },
    photo: {
      file: 'images/common-hawthorn.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 4.0',
      source: 'File:Crataegus monogyna (subsp. monogyna) sl30.jpg',
    },
  },
  {
    id: 'common-buckthorn',
    latin: 'Rhamnus cathartica',
    kind: 'tree',
    name: { fi: 'Orapaatsama', sv: 'Getapel', en: 'Common buckthorn' },
    fact: {
      fi: 'Piikikäs pensas, jonka mustat marjat ovat myrkyllisiä. Sitruunaperhosen toukkien ravintoa.',
      sv: 'En taggig buske med svarta, giftiga bär. Mat åt citronfjärilens larver.',
      en: 'A thorny shrub with black, poisonous berries. Caterpillars of the brimstone butterfly eat its leaves.',
    },
    photo: {
      file: 'images/common-buckthorn.webp',
      credit: 'Franz Xaver, CC BY-SA 3.0',
      source: 'File:Rhamnus cathartica 1.jpg',
    },
  },
  {
    id: 'eastern-hemlock',
    latin: 'Tsuga canadensis',
    kind: 'tree',
    name: { fi: 'Kanadanhemlokki', sv: 'Hemlock', en: 'Eastern hemlock' },
    fact: {
      fi: 'Varjoisten metsien havupuu, jolla on pehmeät lyhyet neulaset. Voi elää yli 500-vuotiaaksi.',
      sv: 'Ett barrträd i skuggiga skogar med mjuka korta barr. Kan bli över 500 år.',
      en: 'A conifer of shady forests with short soft needles. It can live more than 500 years.',
    },
    photo: {
      file: 'images/eastern-hemlock.webp',
      credit: 'Robert H. Mohlenbrock, USDA-NRCS PLANTS Database, public domain',
      source: 'File:Tsuga canadensis cones.jpg',
    },
  },
  {
    id: 'red-maple',
    latin: 'Acer rubrum',
    kind: 'tree',
    name: { fi: 'Punavaahtera', sv: 'Rödlönn', en: 'Red maple' },
    unverified: ['sv'],
    fact: {
      fi: 'Itärannikon vaahtera, jonka kukat, lehtiruodit ja syyslehdet ovat punaisia.',
      sv: 'En lönn på östkusten vars blommor, bladskaft och höstlöv är röda.',
      en: 'A maple of the East whose flowers, leaf stalks and autumn leaves are red.',
    },
    photo: {
      file: 'images/red-maple.webp',
      credit: 'Nichole Ouellette, CC BY-SA 4.0',
      source: 'File:Acer rubrum 042.jpg',
    },
  },
  {
    id: 'silver-maple',
    latin: 'Acer saccharinum',
    kind: 'tree',
    name: { fi: 'Hopeavaahtera', sv: 'Silverlönn', en: 'Silver maple' },
    fact: {
      fi: 'Vaahtera, jonka syväliuskaisten lehtien alapinta on hopeanvalkoinen.',
      sv: 'En lönn med djupt flikade blad som är silvervita undertill.',
      en: 'A maple with deeply cut leaves that are silvery white underneath.',
    },
    photo: {
      file: 'images/silver-maple.webp',
      credit: 'renee_mcgurk, CC BY 2.0',
      source: 'File:Acer saccharinum Grimes Farm 1.jpg',
    },
  },
  {
    id: 'lords-and-ladies',
    latin: 'Arum maculatum',
    kind: 'flower',
    name: { fi: 'Täplämunkinhuppu', sv: 'Fläckig munkhätta', en: 'Lords-and-ladies' },
    fact: {
      fi: 'Kasvi, jonka huppumainen kukinto lämpenee ja vangitsee kärpäsiä yöksi. Punaiset marjat ovat myrkyllisiä.',
      sv: 'En växt vars huvlika blomställning blir varm och fångar flugor över natten. De röda bären är giftiga.',
      en: 'A plant whose hooded flower warms up and traps flies overnight. Its red berries are poisonous.',
    },
    photo: {
      file: 'images/lords-and-ladies.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20190424Arum maculatum1.jpg',
    },
  },
  {
    id: 'common-water-plantain',
    latin: 'Alisma plantago-aquatica',
    kind: 'flower',
    name: { fi: 'Ratamosarpio', sv: 'Svalting', en: 'Common water-plantain' },
    fact: {
      fi: 'Rantaveden kasvi, jolla on lusikkamaiset lehdet ja harsomainen pienten kukkien pilvi.',
      sv: 'En växt i grunt vatten med skedformade blad och ett luftigt moln av små blommor.',
      en: 'A plant of shallow water with spoon-shaped leaves and an airy cloud of tiny flowers.',
    },
    photo: {
      file: 'images/common-water-plantain.webp',
      credit: 'Aiwok, CC BY-SA 3.0',
      source: 'File:Alisma plantago-aquatica flos1 (cropped).JPG',
    },
  },
  {
    id: 'greater-bladderwort',
    latin: 'Utricularia vulgaris',
    kind: 'flower',
    name: { fi: 'Isovesiherne', sv: 'Vattenbläddra', en: 'Greater bladderwort' },
    fact: {
      fi: 'Juureton lihansyöjä, jonka rakkulat imaisevat vesikirput sekunnin murto-osassa.',
      sv: 'En rotlös köttätare vars blåsor suger in vattenloppor på en bråkdel av en sekund.',
      en: 'A rootless meat-eater whose bladders suck in water fleas in a fraction of a second.',
    },
    photo: {
      file: 'images/greater-bladderwort.webp',
      credit: 'Leonhard Lenz, CC BY-SA 4.0',
      source: 'File:Close up of Utricularia vulgaris flowers in the Teufelsbruch swamp 07.jpg',
    },
  },
  {
    id: 'alpine-butterwort',
    latin: 'Pinguicula alpina',
    kind: 'flower',
    name: { fi: 'Valkoyökönlehti', sv: 'Fjälltätört', en: 'Alpine butterwort' },
    fact: {
      fi: 'Valkokukkainen lihansyöjäkasvi, jonka tahmeisiin lehtiin pikkuhyönteiset takertuvat.',
      sv: 'En vitblommig köttätande växt vars klibbiga blad fångar småinsekter.',
      en: 'A white-flowered meat-eating plant whose sticky leaves catch tiny insects.',
    },
    photo: {
      file: 'images/alpine-butterwort.webp',
      credit: 'Filip Dominec, public domain',
      source: 'File:Pinguicula alpina - Slovenia.jpg',
    },
  },
  {
    id: 'wall-rue',
    latin: 'Asplenium ruta-muraria',
    name: { fi: 'Seinäraunioinen', sv: 'Murruta', en: 'Wall-rue' },
    fact: {
      fi: 'Pikkuruinen saniainen, joka kasvaa muurien ja kalkkikallioiden raoissa.',
      sv: 'En pytteliten ormbunke som växer i springor i murar och kalkklippor.',
      en: 'A tiny fern that grows in cracks in walls and limestone rocks.',
    },
    photo: {
      file: 'images/wall-rue.webp',
      credit: 'Petr Filippov, CC BY-SA 3.0',
      source: 'File:Aspenium ruta-muraria2.JPG',
    },
  },
  {
    id: 'water-horsetail',
    latin: 'Equisetum fluviatile',
    name: { fi: 'Järvikorte', sv: 'Sjöfräken', en: 'Water horsetail' },
    fact: {
      fi: 'Rantavesien korte, jonka onttoa vartta voi vetää nivelistä irti kuin putkia.',
      sv: 'En fräken i strandvatten vars ihåliga stjälk går att dra isär i lederna.',
      en: 'A horsetail of shallow water whose hollow stem pulls apart at the joints.',
    },
    photo: {
      file: 'images/water-horsetail.webp',
      credit: 'Dariusz Kowalczyk, CC BY-SA 4.0',
      source: 'File:Equisetum fluviatile central hollow.jpg',
    },
  },
  {
    id: 'sea-aster',
    latin: 'Tripolium pannonicum',
    kind: 'flower',
    name: { fi: 'Meriasteri', sv: 'Strandaster', en: 'Sea aster' },
    fact: {
      fi: 'Merenrantojen vaaleanvioletti asteri, joka sietää suolavettä.',
      sv: 'En ljuslila aster på havsstränder som tål saltvatten.',
      en: 'A pale purple aster of seashores that puts up with salt water.',
    },
    photo: {
      file: 'images/sea-aster.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 3.0',
      source: 'File:Tripolium pannonicum sl5.jpg',
    },
  },
  {
    id: 'copper-brittlegill',
    latin: 'Russula decolorans',
    kind: 'fungus',
    name: { fi: 'Kangashapero', sv: 'Tegelkremla', en: 'Copper brittlegill' },
    fact: {
      fi: 'Mäntykankaiden kuparinoranssi hapero, jonka malto harmaantuu vanhetessaan.',
      sv: 'En kopparorange kremla på tallhedar vars kött grånar med åldern.',
      en: 'A copper-orange brittlegill of pine heaths whose flesh turns grey with age.',
    },
    photo: {
      file: 'images/copper-brittlegill.webp',
      credit: 'Anna Baykalova (anna_ru), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:2008-08-26 Russula decolorans Fr 90606.jpg',
    },
  },
  {
    id: 'velvet-rollrim',
    latin: 'Tapinella atrotomentosa',
    kind: 'fungus',
    name: { fi: 'Samettijalka', sv: 'Sammetsfotad pluggskivling', en: 'Velvet rollrim' },
    fact: {
      fi: 'Havupuun kannoilla kasvava ruskea sieni, jonka paksu jalka on tumman sametin peitossa.',
      sv: 'En brun svamp på barrträdsstubbar vars tjocka fot täcks av mörk sammet.',
      en: 'A brown mushroom of conifer stumps whose thick stem is covered in dark velvet.',
    },
    photo: {
      file: 'images/velvet-rollrim.webp',
      credit: 'Holger Krisp, CC BY 3.0',
      source: 'File:Samtfuß-Holzkrempling Tapinella atrotomentosa.jpg',
    },
  },
  {
    id: 'bovine-bolete',
    latin: 'Suillus bovinus',
    kind: 'fungus',
    name: { fi: 'Nummitatti', sv: 'Örsopp', en: 'Bovine bolete' },
    fact: {
      fi: 'Mäntyjen seurassa kasvava kumimaisen taipuisa oranssinruskea tatti.',
      sv: 'En gummiartat böjlig, orangebrun sopp som växer med tall.',
      en: 'A rubbery, bendy orange-brown bolete that grows with pine.',
    },
    photo: {
      file: 'images/bovine-bolete.webp',
      credit: '松岡明芳, CC BY-SA 3.0',
      source: 'File:Suillus bovinus & Gomphidius roseus (アミタケとオウギタケ)篠山市盃ヶ岳 DSCF9456.JPG',
    },
  },
  {
    id: 'blood-red-webcap',
    latin: 'Cortinarius sanguineus',
    kind: 'fungus',
    name: { fi: 'Veriseitikki', sv: 'Blodspindling', en: 'Blood-red webcap' },
    fact: {
      fi: 'Kauttaaltaan verenpunainen pieni sieni, jolla on värjätty lankoja. Ei syötävä.',
      sv: 'En helt blodröd liten svamp som använts till att färga garn. Inte ätlig.',
      en: 'A small blood-red mushroom that has been used to dye yarn. It is not edible.',
    },
    photo: {
      file: 'images/blood-red-webcap.webp',
      credit: 'John Tann from Sydney, Australia, CC BY 2.0',
      source: 'File:Mushroom under-view (8676773193).jpg',
    },
  },
  {
    id: 'blue-fleabane',
    latin: 'Erigeron acris',
    kind: 'flower',
    name: { fi: 'Karvaskallioinen', sv: 'Gråbinka', en: 'Blue fleabane' },
    fact: {
      fi: 'Kuivien paikkojen kasvi, jonka vaaleanvioletit kukat jäävät puoliavoimiksi.',
      sv: 'En växt på torr mark vars ljuslila blommor förblir halvöppna.',
      en: 'A plant of dry places whose pale lilac flowers stay half closed.',
    },
    photo: {
      file: 'images/blue-fleabane.webp',
      credit: 'Anneli Salo, CC BY-SA 3.0',
      source: 'File:Erigeron acer Karvaskallioinen H7872 C.jpg',
    },
  },
  {
    id: 'common-lousewort',
    latin: 'Pedicularis sylvatica',
    kind: 'flower',
    name: { fi: 'Nummikuusio', sv: 'Granspira', en: 'Common lousewort' },
    fact: {
      fi: 'Matala puoliloinen, jolla on vaaleanpunaiset huulikukat. Kasvaa kosteilla nummilla.',
      sv: 'En låg halvparasit med rosa läppblommor. Växer på fuktiga hedar.',
      en: 'A low half-parasite with pink lipped flowers. It grows on damp heaths.',
    },
    photo: {
      file: 'images/common-lousewort.webp',
      credit: 'Bernd Haynold, CC BY 2.5',
      source: 'File:Pedicularis sylvatica 280407a.jpg',
    },
  },
  {
    id: 'crack-willow',
    latin: 'Salix fragilis',
    kind: 'tree',
    name: { fi: 'Salava', sv: 'Knäckepil', en: 'Crack willow' },
    fact: {
      fi: 'Rantojen paju, jonka oksat katkeavat tyvestään napsahtaen ja juurtuvat uuteen paikkaan.',
      sv: 'Ett videträd vid vatten vars kvistar knäcks med ett knäpp och rotar sig på nya platser.',
      en: 'A waterside willow whose twigs snap off with a crack and take root elsewhere.',
    },
    photo: {
      file: 'images/crack-willow.webp',
      credit: 'Andreas Eichler, CC BY-SA 4.0',
      source: 'File:2015.07.07.-16-Mulde Eilenburg--Bruch-Weide.jpg',
    },
  },
  {
    id: 'orange-jelly-spot',
    latin: 'Dacrymyces stillatus',
    kind: 'fungus',
    name: { fi: 'Lahotipakka', sv: 'Vedplätt', en: 'Orange jelly spot' },
    fact: {
      fi: 'Kostealla lahopuulla näkyviä pieniä oransseja hyytelötippoja, jotka kutistuvat kuivina lähes näkymättömiin.',
      sv: 'Små orange geléklumpar på fuktigt murket trä som krymper till nästan ingenting i torka.',
      en: 'Tiny orange jelly blobs on damp rotting wood that shrink to almost nothing when dry.',
    },
    photo: {
      file: 'images/orange-jelly-spot.webp',
      credit: 'Paul Derbyshire (Twizzler), Mushroom Observer, CC BY-SA 3.0',
      source: 'File:Dacrymyces stillatus Nees 63238.jpg',
    },
  },
  {
    id: 'loblolly-pine',
    latin: 'Pinus taeda',
    kind: 'tree',
    name: { fi: 'Loblollymänty', sv: 'Loblollytall', en: 'Loblolly pine' },
    fact: {
      fi: 'Kaakkoisen Yhdysvaltain yleisin mänty. Sen siemenet ovat käyneet Kuussa Apollo 14:n mukana.',
      sv: 'Den vanligaste tallen i sydöstra USA. Dess frön har följt med Apollo 14 till månen.',
      en: 'The commonest pine of the south-eastern United States. Its seeds flew to the Moon on Apollo 14.',
    },
    photo: {
      file: 'images/loblolly-pine.webp',
      credit: 'Woodlot, CC BY-SA 3.0',
      source: 'File:Loblolly Pines South Mississippi.JPG',
    },
  },
  {
    id: 'bracken',
    latin: 'Pteridium aquilinum',
    name: { fi: 'Lännensananjalka', sv: 'Örnbräken', en: 'Bracken' },
    fact: {
      fi: 'Suuri saniainen, joka voi peittää laajoja alueita. Juurakko voi olla satoja vuosia vanha.',
      sv: 'En stor ormbunke som kan täcka vida områden. Jordstammen kan bli hundratals år.',
      en: 'A large fern that can cover wide areas. Its underground stem can be hundreds of years old.',
    },
    photo: {
      file: 'images/bracken.webp',
      credit: 'Stefan.lefnaer, CC BY-SA 4.0',
      source: 'File:Pteridium aquilinum (subsp. aquilinum) sl48.jpg',
    },
  },
  {
    id: 'white-ash',
    latin: 'Fraxinus americana',
    kind: 'tree',
    name: { fi: 'Valkosaarni', sv: 'Vitask', en: 'White ash' },
    fact: {
      fi: 'Kova ja sitkeä puu, josta on valmistettu pesäpallomailoja.',
      sv: 'Ett träd med hårt och segt virke som använts till basebollträn.',
      en: 'A tree with hard, springy wood that has been used for baseball bats.',
    },
    photo: {
      file: 'images/white-ash.webp',
      credit: 'Virens (Latin for greening) from South Royalton, Vermont, USA, CC BY 2.0',
      source: 'File:Fraxinus americana - White Ash leaves, New York 1.jpg',
    },
  },
  {
    id: 'northern-milkcap',
    latin: 'Lactarius trivialis',
    kind: 'fungus',
    name: { fi: 'Haaparousku', sv: 'Skogsriska', en: 'Northern milkcap' },
    fact: {
      fi: 'Kosteiden havumetsien suuri limapintainen rousku. Syödään vasta huolellisen keittämisen jälkeen.',
      sv: 'En stor slemmig riska i fuktig barrskog. Äts bara efter noggrann förvällning.',
      en: 'A big slimy milkcap of damp conifer forests. It is eaten only after thorough boiling.',
    },
    photo: {
      file: 'images/northern-milkcap.webp',
      credit: 'Andreas Kunze, CC BY-SA 3.0',
      source: 'File:2006-09-09 Lactarius trivialis.jpg',
    },
  },
  {
    id: 'devils-bit-scabious',
    latin: 'Succisa pratensis',
    kind: 'flower',
    name: { fi: 'Purtojuuri', sv: 'Ängsvädd', en: 'Devil\'s-bit scabious' },
    fact: {
      fi: 'Loppukesän tummansiniset, pallomaiset kukinnot. Juurakko näyttää poikki purrulta.',
      sv: 'Mörkblå, klotrunda blomhuvuden på sensommaren. Jordstammen ser avbiten ut.',
      en: 'Dark blue, button-like flower heads in late summer. Its rootstock looks as if bitten off.',
    },
    photo: {
      file: 'images/devils-bit-scabious.webp',
      credit: 'AnRo0002, CC0',
      source: 'File:20170901Succisa pratensis5.jpg',
    },
  },
  {
    id: 'alsike-clover',
    latin: 'Trifolium hybridum',
    kind: 'flower',
    name: { fi: 'Alsikeapila', sv: 'Alsikeklöver', en: 'Alsike clover' },
    fact: {
      fi: 'Apila, jonka kukinto on alhaalta vaaleanpunainen ja ylhäältä valkoinen. Nimi tulee ruotsalaisesta Alsiken pitäjästä.',
      sv: 'En klöver vars blomhuvud är rosa nedtill och vitt upptill. Uppkallad efter Alsike socken i Uppland.',
      en: 'A clover whose flower head is pink below and white above. It is named after the parish of Alsike in Sweden.',
    },
    photo: {
      file: 'images/alsike-clover.webp',
      credit: 'Ivar Leidus, CC BY-SA 3.0',
      source: 'File:Trifolium hybridum - roosa (rootsi) ristik.jpg',
    },
  },
  {
    id: 'sea-rocket',
    latin: 'Cakile maritima',
    kind: 'flower',
    name: { fi: 'Merisinappi', sv: 'Marviol', en: 'Sea rocket' },
    fact: {
      fi: 'Hiekkarantojen mehevälehtinen kasvi, jolla on vaaleanvioletit tuoksuvat kukat. Hedelmät leviävät merivirtojen mukana.',
      sv: 'En köttig växt på sandstränder med ljuslila doftande blommor. Frukterna sprids med havsströmmar.',
      en: 'A fleshy plant of sandy shores with pale lilac scented flowers. Its fruits spread with sea currents.',
    },
    photo: {
      file: 'images/sea-rocket.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Roquette de mer (Cakile maritima).jpg',
    },
  },
  {
    id: 'pear-shaped-puffball',
    latin: 'Apioperdon pyriforme',
    kind: 'fungus',
    name: { fi: 'Ryhmätuhkelo', sv: 'Gyttrad röksvamp', en: 'Pear-shaped puffball' },
    fact: {
      fi: 'Päärynänmuotoisia tuhkeloita tiheinä ryhminä lahopuulla.',
      sv: 'Päronformade röksvampar i täta grupper på murken ved.',
      en: 'Pear-shaped puffballs in dense groups on rotting wood.',
    },
    photo: {
      file: 'images/pear-shaped-puffball.webp',
      credit: 'mangoblatt, CC0',
      source: 'File:Apioperdon pyriforme 171561415.jpg',
    },
  },
  {
    id: 'mezereon',
    latin: 'Daphne mezereum',
    kind: 'flower',
    name: { fi: 'Näsiä', sv: 'Tibast', en: 'Mezereon' },
    fact: {
      fi: 'Pensas, jonka tuoksuvat vaaleanpunaiset kukat avautuvat ennen lehtiä. Punaiset marjat ovat tappavan myrkyllisiä.',
      sv: 'En buske vars doftande rosa blommor slår ut före bladen. De röda bären är dödligt giftiga.',
      en: 'A shrub whose scented pink flowers open before the leaves. The red berries are deadly poisonous.',
    },
    photo: {
      file: 'images/mezereon.webp',
      credit: 'H. Zell, CC BY-SA 3.0',
      source: 'File:Daphne mezereum 004.JPG',
    },
  },
  {
    id: 'giant-hogweed',
    latin: 'Heracleum mantegazzianum',
    kind: 'flower',
    name: { fi: 'Kaukasianjättiputki', sv: 'Jätteloka', en: 'Giant hogweed' },
    fact: {
      fi: 'Jopa neljä metriä korkea vieraslaji. Neste aiheuttaa auringossa pahoja palovammoja: älä koske.',
      sv: 'En upp till fyra meter hög invasiv art. Saften ger svåra brännskador i solljus: rör den inte.',
      en: 'An invasive plant up to four metres tall. Its sap causes severe burns in sunlight: do not touch.',
    },
    photo: {
      file: 'images/giant-hogweed.webp',
      credit: 'anastasiiamerkulova, CC BY 4.0',
      source: 'File:0 Heracleum mantegazzianum, native, Zelenchuksky District, Karachay-Cherkessia, Caucasus Mts, Russia 1.jpg',
    },
  },
  {
    id: 'paper-birch',
    latin: 'Betula papyrifera',
    kind: 'tree',
    name: { fi: 'Paperikoivu', sv: 'Pappersbjörk', en: 'Paper birch' },
    fact: {
      fi: 'Pohjois-Amerikan koivu, jonka valkoinen tuohi irtoaa paperimaisina kaistaleina. Siitä rakennettiin kanootteja.',
      sv: 'En nordamerikansk björk vars vita näver lossnar i papperstunna remsor. Den användes till kanoter.',
      en: 'A North American birch whose white bark peels off in papery strips. It was used to build canoes.',
    },
    photo: {
      file: 'images/paper-birch.webp',
      credit: 'Walter Siegmund, CC BY-SA 3.0',
      source: 'File:Betula papyrifera 8853.JPG',
    },
  },
  {
    id: 'alpine-bistort',
    latin: 'Bistorta vivipara',
    kind: 'flower',
    name: { fi: 'Nurmitatar', sv: 'Ormrot', en: 'Alpine bistort' },
    fact: {
      fi: 'Pieni kasvi, jonka valkoisen kukkatähkän alaosassa on itusilmuja. Riekon ja poron ravintoa.',
      sv: 'En liten växt vars vita blomax har groddknoppar nedtill. Föda för ripor och renar.',
      en: 'A small plant whose white flower spike carries bulbils in its lower part. It is food for ptarmigan and reindeer.',
    },
    photo: {
      file: 'images/alpine-bistort.webp',
      credit: 'Bjoertvedt, CC BY-SA 3.0',
      source: 'File:Bistorta viviparum IMG 7352 harerug pyramiden.jpg',
    },
  },
  {
    id: 'greater-plantain',
    latin: 'Plantago major',
    kind: 'flower',
    name: { fi: 'Piharatamo', sv: 'Groblad', en: 'Greater plantain' },
    fact: {
      fi: 'Polkujen ja pihojen kasvi, joka kestää tallausta. Lehdet ovat leveät ja suonikkaat, kukinto kapea vihreä tähkä.',
      sv: 'En växt på stigar och gårdar som tål tramp. Breda, ådrade blad och ett smalt grönt ax.',
      en: 'A plant of paths and yards that survives trampling. It has broad, ribbed leaves and a narrow green spike.',
    },
    photo: {
      file: 'images/greater-plantain.webp',
      credit: 'Alepistoia, CC BY-SA 4.0',
      source: 'File:Llanten02.jpg',
    },
  },
];
