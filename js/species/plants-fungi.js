/* Plants and fungi. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */
/* Uses: bg, bilberry, chanterelle, dandelion, fireweed, flower, flyAgaric, harebell, heather, hepatica, leaf, lilyOfTheValley, lingonberry, oxeyeDaisy, rnd, scotsPine, silverBirch, spruceTree, stem, wildStrawberry, woodAnemone (draw.js) */

const PLANTS_FUNGI = [
  {
    id: 'lily-of-the-valley',
    latin: 'Convallaria majalis',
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
    name: { fi: 'Kärpässieni', sv: 'Röd flugsvamp', en: 'Fly agaric' },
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
];
