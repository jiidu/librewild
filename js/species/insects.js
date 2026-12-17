/* Insects. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */
/* Uses: FW, HW, beetle, bg, brimstone, bumblebee, dots, dragonfly, fly, honeyBee, ladybird, peacockButterfly, redAdmiral, rim, roseChafer, smallTortoiseshell, swallowtail, uid, woodAnt (draw.js) */

const INSECTS = [
  {
    id: 'small-tortoiseshell',
    latin: 'Aglais urticae',
    kind: 'butterfly',
    name: { fi: 'Nokkosperhonen', sv: 'Nässelfjäril', en: 'Small tortoiseshell' },
    fact: {
      fi: 'Oranssi perhonen, jonka siipien etureunassa on mustia ja keltaisia laikkuja ja reunoilla sinisiä täpliä.',
      sv: 'En orange fjäril med svarta och gula fläckar på vingarnas framkant och blå fläckar längs kanterna.',
      en: 'An orange butterfly with black and yellow patches on the front edge of the wings and blue spots along the edges.',
    },
    photo: {
      file: 'images/small-tortoiseshell.webp',
      credit: 'Böhringer Friedrich, CC BY-SA 2.5',
      source: 'File:Kleiner Fuchs, Aglais urticae.JPG',
    },
    draw: function smallTortoiseshell() {
      const f = `<ellipse cx="214" cy="160" rx="32" ry="26" fill="#3a2a20"/><rect x="232" y="72" width="22" height="34" fill="#1f1a17" transform="rotate(-20 243 89)"/><rect x="270" y="58" width="20" height="30" fill="#1f1a17" transform="rotate(-20 280 73)"/><rect x="306" y="50" width="20" height="28" fill="#1f1a17" transform="rotate(-15 316 64)"/><circle cx="262" cy="80" r="9" fill="#f2d14a"/><circle cx="296" cy="66" r="8" fill="#f2d14a"/><circle cx="342" cy="66" r="6" fill="#fff"/><circle cx="252" cy="128" r="8" fill="#1f1a17"/><circle cx="282" cy="122" r="7" fill="#1f1a17"/>` + rim(FW, '#2b1d16', 16) + dots([[350, 96], [340, 120], [322, 140], [296, 155]], '#3d7fd6', 3.5);
      const h = `<ellipse cx="228" cy="192" rx="42" ry="48" fill="#3a2a20"/>` + rim(HW, '#2b1d16', 18) + dots([[306, 212], [298, 236], [278, 252], [252, 256], [230, 248]], '#3d7fd6', 3.5);
      return fly(['#e2591e', '#e2591e'], f, h);
    },
  },
  {
    id: 'common-brimstone',
    latin: 'Gonepteryx rhamni',
    kind: 'butterfly',
    name: { fi: 'Sitruunaperhonen', sv: 'Citronfjäril', en: 'Common brimstone' },
    fact: {
      fi: 'Koiras on sitruunankeltainen, ja jokaisessa siivessä on pieni oranssi täplä. Lentää ensimmäisenä keväällä.',
      sv: 'Hanen är citrongul med en liten orange fläck på varje vinge. Den första fjärilen som flyger på våren.',
      en: 'The male is lemon yellow with a small orange spot on each wing. The first butterfly to fly in spring.',
    },
    photo: {
      file: 'images/common-brimstone.webp',
      credit: 'Thomas Bresson, CC BY 2.0',
      source: 'File:Gonepteryx rhamni - Citron-1.jpg',
    },
    draw: function brimstone() {
      const v = `<path d="M206,150 L340,70 M206,155 L330,120 M210,158 L300,150" stroke="#d7c41e" stroke-width="1.5" fill="none"/>`;
      return fly(['#f4e640', '#efe24a'], v + `<circle cx="282" cy="112" r="5" fill="#e88a1a"/>`, `<path d="M208,170 L300,220 M210,175 L260,250" stroke="#d7c41e" stroke-width="1.5"/><circle cx="262" cy="206" r="5" fill="#e88a1a"/>`);
    },
  },
  {
    id: 'european-peacock',
    latin: 'Aglais io',
    kind: 'butterfly',
    name: { fi: 'Neitoperhonen', sv: 'Påfågelöga', en: 'European peacock' },
    fact: {
      fi: 'Punaruskeat siivet, joissa on suuret silmätäplät.',
      sv: 'Rödbruna vingar med stora ögonfläckar.',
      en: 'Red-brown wings with large eyespots.',
    },
    photo: {
      file: 'images/european-peacock.webp',
      credit: 'Korall, CC BY-SA 3.0',
      source: 'File:Inachis io Lill-Jansskogen.JPG',
    },
    draw: function peacockButterfly() {
      const f = rim(FW, '#5a3a2e', 10) + `<ellipse cx="316" cy="86" rx="28" ry="24" fill="#f1d773"/><ellipse cx="316" cy="86" rx="20" ry="16" fill="#2a1a1a"/><circle cx="310" cy="82" r="5" fill="#7fb7ef"/><circle cx="324" cy="90" r="4" fill="#7fb7ef"/><circle cx="318" cy="76" r="3" fill="#fff"/><ellipse cx="290" cy="74" rx="8" ry="5" fill="#2a1a1a"/>`;
      const h = rim(HW, '#5a3a2e', 14) + `<ellipse cx="270" cy="216" rx="28" ry="26" fill="#9aa0a6"/><ellipse cx="270" cy="216" rx="22" ry="20" fill="#1a1414"/>` + dots([[262, 210], [278, 220], [268, 226]], '#5fa0e8', 4);
      return fly(['#a8261f', '#9c241f'], f, h);
    },
  },
  {
    id: 'red-admiral',
    latin: 'Vanessa atalanta',
    kind: 'butterfly',
    name: { fi: 'Amiraali', sv: 'Amiral', en: 'Red admiral' },
    fact: {
      fi: 'Musta perhonen, jonka siivissä on punainen vyö ja kärjissä valkoisia täpliä.',
      sv: 'En svart fjäril med ett rött band och vita fläckar i vingspetsarna.',
      en: 'A black butterfly with a red band and white spots at the wing tips.',
    },
    photo: {
      file: 'images/red-admiral.webp',
      credit: 'Toni Wöhrl, CC BY-SA 4.0',
      source: 'File:Red Admiral near Lerik Hirkan National Park WDPA ID 313470.jpg',
    },
    draw: function redAdmiral() {
      const f = `<path d="M244,86 Q276,118 302,154" stroke="#e03a22" stroke-width="20" fill="none"/>` + dots([[326, 70], [342, 88], [312, 92], [338, 108]], '#fff', 5);
      const h = rim(HW, '#e03a22', 26) + dots([[292, 220], [278, 240], [258, 246]], '#1c1a1a', 3) + `<circle cx="236" cy="244" r="6" fill="#3d6fd6"/>`;
      return fly(['#1d1b1b', '#1d1b1b'], f, h);
    },
  },
  {
    id: 'old-world-swallowtail',
    latin: 'Papilio machaon',
    kind: 'butterfly',
    name: { fi: 'Ritariperhonen', sv: 'Makaonfjäril', en: 'Old World swallowtail' },
    fact: {
      fi: 'Iso keltamusta perhonen. Takasiiven pyrstöjen vieressä on sininen vyö ja punainen silmätäplä.',
      sv: 'En stor gul och svart fjäril. Ett blått band och en röd ögonfläck vid bakvingarnas spröt.',
      en: 'A large yellow and black butterfly. A blue band and a red eyespot next to the tails of the hindwings.',
    },
    photo: {
      file: 'images/old-world-swallowtail.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:Papilio Machaon JPG1a.jpg',
    },
    draw: function swallowtail() {
      const f = `<ellipse cx="214" cy="152" rx="28" ry="20" fill="#2a2420"/><path d="M228,98 l14,26 M262,74 l12,30 M296,60 l8,26" stroke="#2a2420" stroke-width="10"/>` + rim(FW, '#2a2420', 22) + dots([[352, 74], [350, 100], [338, 124], [318, 142], [290, 154]], '#f2d34f', 4);
      const h = `<path d="M210,170 L300,200 M210,180 L270,250" stroke="#2a2420" stroke-width="4"/>` + rim(HW, '#2a2420', 28) + dots([[300, 214], [290, 236], [268, 250]], '#4a7fd6', 5) + dots([[304, 202], [296, 226], [276, 246], [250, 256]], '#f2d34f', 3) + `<circle cx="226" cy="242" r="10" fill="#d8361f"/><circle cx="226" cy="242" r="4" fill="#3a5fb8"/>`;
      return fly(['#f2d34f', '#f2d34f'], f, h, `<path d="M282,252 Q296,270 300,288 Q290,282 278,258Z" fill="#2a2420"/>`);
    },
  },
  {
    id: 'seven-spot-ladybird',
    latin: 'Coccinella septempunctata',
    kind: 'beetle',
    name: { fi: 'Seitsenpistepirkko', sv: 'Sjuprickig nyckelpiga', en: 'Seven-spot ladybird' },
    fact: {
      fi: 'Punaisissa peitinsiivissä on seitsemän mustaa pistettä. Syö kirvoja.',
      sv: 'Sju svarta prickar på röda täckvingar. Äter bladlöss.',
      en: 'Seven black spots on red wing cases. Eats aphids.',
    },
    photo: {
      file: 'images/seven-spot-ladybird.webp',
      credit: 'Reytan (Wikimedia Commons), CC BY-SA 3.0',
      source: 'File:BIEDRONA.JPG',
    },
    draw: function ladybird() {
      return beetle({
        pro: '#151515', proMarks: '<ellipse cx="166" cy="100" rx="9" ry="10" fill="#fff"/><ellipse cx="234" cy="100" rx="9" ry="10" fill="#fff"/>', col: '#d6231e', ely: 'M200,118 C120,112 112,170 130,210 C150,250 250,250 270,210 C288,170 280,112 200,118Z', headDots: 1, hl: 42,
        marks: dots([[200, 124], [164, 150], [236, 150], [150, 196], [250, 196], [176, 228], [224, 228]], '#151515', 13)
      });
    },
  },
  {
    id: 'rose-chafer',
    latin: 'Cetonia aurata',
    kind: 'beetle',
    name: { fi: 'Kultakuoriainen', sv: 'Guldbagge', en: 'Rose chafer' },
    fact: {
      fi: 'Metallinvihreä kovakuoriainen, jonka siivissä on pieniä valkoisia viiruja. Viihtyy kukissa.',
      sv: 'En metallgrön skalbagge med små vita streck på vingarna. Trivs i blommor.',
      en: 'A metallic-green beetle with small white streaks on the wings. Likes flowers.',
    },
    photo: {
      file: 'images/rose-chafer.webp',
      credit: 'Chrumps, CC BY-SA 3.0',
      source: 'File:Cetonia-aurata.jpg',
    },
    draw: function roseChafer() {
      const g = uid();
      return beetle({
        pro: '#1f8a46', proW: 40, col: `url(#${g})`, hl: 38, ely: 'M200,120 C140,118 136,150 140,200 C144,240 170,256 200,256 C230,256 256,240 260,200 C264,150 260,118 200,120Z',
        marks: `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4cc46a"/><stop offset=".5" stop-color="#1f8a46"/><stop offset="1" stop-color="#0f5a3a"/></linearGradient></defs><rect x="0" y="0" width="400" height="300" fill="url(#${g})"/>` + [[170, 190], [232, 200], [180, 226], [222, 232], [162, 214], [240, 176]].map(([x, y]) => `<path d="M${x},${y} l8,-3 l2,6 l-7,2Z" fill="#f4f4f0"/>`).join('')
      });
    },
  },
  {
    id: 'buff-tailed-bumblebee',
    latin: 'Bombus terrestris',
    kind: 'bee',
    name: { fi: 'Kontukimalainen', sv: 'Mörk jordhumla', en: 'Buff-tailed bumblebee' },
    fact: {
      fi: 'Pörröinen ja pyöreä. Keltaiset vyöt ja vaalea takapää.',
      sv: 'Lurvig och rund. Gula band och ljus bakdel.',
      en: 'Furry and round. Yellow bands and a pale tail end.',
    },
    photo: {
      file: 'images/buff-tailed-bumblebee.webp',
      credit: 'Alvesgaspar, CC BY-SA 3.0',
      source: 'File:Bumblebee October 2007-3a.jpg',
    },
    sound: {
      file: 'sounds/buff-tailed-bumblebee.mp3',
      credit: 'Oona Räisänen (Mysid), public domain',
      source: 'File:Bombus buzz.ogg',
    },
    draw: function bumblebee() {
      let s = bg('bloom');
      s += `<ellipse cx="140" cy="140" rx="70" ry="28" fill="#dfe8ee" opacity=".7" transform="rotate(-25 140 140)" stroke="#9fb0bc"/><ellipse cx="260" cy="140" rx="70" ry="28" fill="#dfe8ee" opacity=".7" transform="rotate(25 260 140)" stroke="#9fb0bc"/>`;
      s += `<g stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M175,140 l-34,26 M225,140 l34,26 M178,172 l-40,30 M222,172 l40,30 M182,205 l-30,40 M218,205 l30,40"/></g>`;
      s += `<ellipse cx="200" cy="200" rx="52" ry="66" fill="#141414" stroke="#141414" stroke-width="6" stroke-dasharray="2 3"/>`;
      s += `<path d="M152,170 Q200,160 248,170 L250,192 Q200,182 150,192Z" fill="#f2c21a"/><path d="M160,236 Q200,250 240,236 Q236,262 200,266 Q164,262 160,236Z" fill="#f6f2e2"/><path d="M166,226 Q200,236 234,226 L238,238 Q200,250 162,238Z" fill="#e8b860"/>`;
      s += `<circle cx="200" cy="124" r="36" fill="#141414" stroke="#141414" stroke-width="6" stroke-dasharray="2 3"/><path d="M166,112 Q200,96 234,112 L232,128 Q200,114 168,128Z" fill="#f2c21a"/>`;
      s += `<ellipse cx="200" cy="82" rx="22" ry="17" fill="#141414"/><path d="M190,70 q-12,-24 -26,-30 M210,70 q12,-24 26,-30" stroke="#111" stroke-width="3" fill="none"/>`;
      return s;
    },
  },
  {
    id: 'western-honey-bee',
    latin: 'Apis mellifera',
    kind: 'bee',
    name: { fi: 'Tarhamehiläinen', sv: 'Honungsbi', en: 'Western honey bee' },
    fact: {
      fi: 'Hoikka, kullanruskea ja tummaraitainen. Tekee hunajaa.',
      sv: 'Smal, gyllenbrun med mörka ränder. Gör honung.',
      en: 'Slender, golden brown with dark stripes. Makes honey.',
    },
    photo: {
      file: 'images/western-honey-bee.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Apis mellifera - Cirsium arvense - Keila.jpg',
    },
    sound: {
      file: 'sounds/western-honey-bee.mp3',
      credit: 'Skinkie, CC0',
      source: 'File:Honeybee-hive.ogg',
    },
    draw: function honeyBee() {
      let s = bg('bloom');
      s += `<g stroke="#5a6a74" stroke-width="1.2"><ellipse cx="146" cy="132" rx="66" ry="22" fill="#eef4f8" opacity=".75" transform="rotate(-28 146 132)"/><ellipse cx="254" cy="132" rx="66" ry="22" fill="#eef4f8" opacity=".75" transform="rotate(28 254 132)"/><ellipse cx="160" cy="160" rx="44" ry="15" fill="#eef4f8" opacity=".75" transform="rotate(-10 160 160)"/><ellipse cx="240" cy="160" rx="44" ry="15" fill="#eef4f8" opacity=".75" transform="rotate(10 240 160)"/></g>`;
      s += `<g stroke="#2a1d12" stroke-width="4" stroke-linecap="round"><path d="M182,140 l-30,20 M218,140 l30,20 M184,160 l-36,30 M216,160 l36,30 M186,178 l-24,46 M214,178 l24,46"/></g>`;
      s += `<ellipse cx="200" cy="212" rx="32" ry="56" fill="#c8862b"/>`;
      [184, 204, 224, 244].forEach(y => s += `<path d="M170,${y} Q200,${y + 8} 230,${y}" stroke="#3a2715" stroke-width="9" fill="none"/>`);
      s += `<ellipse cx="200" cy="146" rx="28" ry="26" fill="#8a6136" stroke="#b78a52" stroke-width="5" stroke-dasharray="2 3"/><ellipse cx="200" cy="108" rx="20" ry="16" fill="#3a2715"/><ellipse cx="186" cy="104" rx="6" ry="10" fill="#1a120a"/><ellipse cx="214" cy="104" rx="6" ry="10" fill="#1a120a"/><path d="M192,94 q-10,-20 -22,-26 M208,94 q10,-20 22,-26" stroke="#2a1d12" stroke-width="3" fill="none"/>`;
      return s;
    },
  },
  {
    id: 'brown-hawker',
    latin: 'Aeshna grandis',
    kind: 'dragonfly',
    name: { fi: 'Ruskoukonkorento', sv: 'Brun mosaikslända', en: 'Brown hawker' },
    fact: {
      fi: 'Suuri sudenkorento, jolla on ruskea ruumis ja meripihkan sävyiset siivet.',
      sv: 'En stor trollslända med brun kropp och bärnstensfärgade vingar.',
      en: 'A large dragonfly with a brown body and amber-tinted wings.',
    },
    photo: {
      file: 'images/brown-hawker.webp',
      credit: 'G.-U. Tolkiehn, CC BY 2.5',
      source: 'File:Aeshna grandis f 1812.jpg',
    },
    draw: function dragonfly() {
      let s = bg('bloom');
      const w = (x, y, rx, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="16" fill="#e2a94a" opacity=".45" stroke="#8a5a20" stroke-width="1.2" transform="rotate(${a} ${x} ${y})"/><path d="M${x - rx},${y} L${x + rx},${y}" stroke="#8a5a20" stroke-width="1" transform="rotate(${a} ${x} ${y})"/>`;
      s += w(118, 96, 90, -6) + w(282, 96, 90, 6) + w(122, 132, 84, 8) + w(278, 132, 84, -8);
      s += `<rect x="193" y="138" width="14" height="148" rx="7" fill="#7a4a24"/>`;
      for (let y = 150; y < 280; y += 16)
        s += `<circle cx="196" cy="${y}" r="2.5" fill="#7fc0e8"/><circle cx="204" cy="${y}" r="2.5" fill="#f2d14a"/>`;
      s += `<ellipse cx="200" cy="112" rx="18" ry="30" fill="#7a4a24"/><path d="M190,96 l6,30 M210,96 l-6,30" stroke="#f2d14a" stroke-width="4"/>`;
      s += `<circle cx="186" cy="74" r="16" fill="#5a86b0"/><circle cx="214" cy="74" r="16" fill="#5a86b0"/><circle cx="182" cy="70" r="4" fill="#fff" opacity=".6"/><circle cx="210" cy="70" r="4" fill="#fff" opacity=".6"/>`;
      return s;
    },
  },
  {
    id: 'red-wood-ant',
    latin: 'Formica rufa',
    name: { fi: 'Kekomuurahainen', sv: 'Röd skogsmyra', en: 'Red wood ant' },
    fact: {
      fi: 'Punamusta muurahainen. Rakentaa metsään suuria havukekoja.',
      sv: 'En röd och svart myra. Bygger stora stackar av barr i skogen.',
      en: 'A red and black ant. Builds large mounds of needles in the forest.',
    },
    photo: {
      file: 'images/red-wood-ant.webp',
      credit: 'Richard Bartz, Munich Makro Freak, CC BY-SA 2.5',
      source: 'File:A Formica rufa sideview.jpg',
    },
    draw: function woodAnt() {
      let s = bg('moss');
      s += `<g stroke="#2a1a12" stroke-width="4" fill="none" stroke-linecap="round"><path d="M160,160 l-20,40 l-14,30 M175,162 l4,44 l-6,28 M188,160 l26,38 l18,30 M164,150 l-30,-30 l-20,10 M180,150 l2,-30 M190,150 l28,-24"/><path d="M96,132 l-14,-34 l-26,-6 M106,128 l-2,-38 l-22,-14"/></g>`;
      s += `<ellipse cx="108" cy="146" rx="28" ry="24" fill="#3a1e14"/><ellipse cx="104" cy="152" rx="20" ry="14" fill="#a8452a"/><circle cx="96" cy="140" r="5" fill="#111"/><path d="M82,158 l-12,4 M84,164 l-10,8" stroke="#2a1a12" stroke-width="3"/>`;
      s += `<ellipse cx="172" cy="152" rx="34" ry="16" fill="#b04e2c"/><ellipse cx="180" cy="144" rx="14" ry="7" fill="#3a1e14"/><ellipse cx="214" cy="152" rx="8" ry="12" fill="#a8452a"/>`;
      s += `<ellipse cx="266" cy="160" rx="54" ry="38" fill="#1d1715"/><ellipse cx="250" cy="146" rx="22" ry="9" fill="#fff" opacity=".18"/>`;
      return s;
    },
  },
  {
    id: 'camberwell-beauty',
    latin: 'Nymphalis antiopa',
    kind: 'butterfly',
    name: { fi: 'Suruvaippa', sv: 'Sorgmantel', en: 'Camberwell beauty' },
    fact: {
      fi: 'Iso tummanruskea perhonen, jonka siipien reunassa on vaalea reunus ja sen sisäpuolella sinisiä täpliä.',
      sv: 'En stor mörkbrun fjäril med ljus bård längs vingkanten och blå fläckar innanför den.',
      en: 'A large dark brown butterfly with a pale border along the wing edges and blue spots inside it.',
    },
    photo: {
      file: 'images/camberwell-beauty.webp',
      credit: 'Pavel Kirillov from St.Petersburg, Russia, CC BY-SA 2.0',
      source: 'File:The Mourning Cloak (23369139485).jpg',
    },
  },
  {
    id: 'orange-tip',
    latin: 'Anthocharis cardamines',
    kind: 'butterfly',
    name: { fi: 'Auroraperhonen', sv: 'Aurorafjäril', en: 'Orange tip' },
    fact: {
      fi: 'Valkoinen kevätperhonen. Koiraan etusiipien kärjet ovat kirkkaan oranssit, siipien alapinta vihreäkirjava.',
      sv: 'En vit vårfjäril. Hanens framvingespetsar är klart orange, och vingarnas undersida är grönspräcklig.',
      en: 'A white spring butterfly. The male\'s forewing tips are bright orange, and the underside of the wings is mottled green.',
    },
    photo: {
      file: 'images/orange-tip.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Orange tip (Anthocharis cardamines) male Geiranger.jpg',
    },
  },
  {
    id: 'green-veined-white',
    latin: 'Pieris napi',
    kind: 'butterfly',
    name: { fi: 'Lanttuperhonen', sv: 'Rapsfjäril', en: 'Green-veined white' },
    fact: {
      fi: 'Valkoinen perhonen, jonka takasiipien alapinnalla suonet ovat vihertävän harmaat.',
      sv: 'En vit fjäril vars bakvingar har grönaktigt grå ådror på undersidan.',
      en: 'A white butterfly whose hindwings have greenish-grey veins on the underside.',
    },
    photo: {
      file: 'images/green-veined-white.webp',
      credit: 'Charles J. Sharp, CC BY-SA 3.0',
      source: 'File:Green-veined white butterfly (Pieris napi) topside.JPG',
    },
  },
  {
    id: 'common-blue',
    latin: 'Polyommatus icarus',
    kind: 'butterfly',
    name: { fi: 'Hohtosinisiipi', sv: 'Puktörneblåvinge', en: 'Common blue' },
    fact: {
      fi: 'Pieni perhonen niityillä. Koiraan siivet ovat kirkkaan siniset, alapinnalla on mustia ja oransseja pilkkuja.',
      sv: 'En liten fjäril på ängar. Hanens vingar är klarblå, och undersidan har svarta och orange prickar.',
      en: 'A small butterfly of meadows. The male\'s wings are bright blue, and the underside has black and orange spots.',
    },
    photo: {
      file: 'images/common-blue.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Common blue (Polyommatus icarus) male Turna.jpg',
    },
  },
  {
    id: 'elephant-hawk-moth',
    latin: 'Deilephila elpenor',
    kind: 'butterfly',
    name: { fi: 'Horsmakiitäjä', sv: 'Större snabelsvärmare', en: 'Elephant hawk-moth' },
    fact: {
      fi: 'Iltaisin lentävä yöperhonen, joka on oliivinvihreä ja kirkkaan vaaleanpunainen. Imee mettä lennosta.',
      sv: 'En nattfjäril som flyger på kvällen, olivgrön och klarrosa. Suger nektar i flykten.',
      en: 'A moth that flies at dusk, olive green and bright pink. It sips nectar while hovering.',
    },
    photo: {
      file: 'images/elephant-hawk-moth.webp',
      credit: 'Jean Pierre Hamon, CC BY-SA 3.0',
      source: 'File:Deilephila elpenor 04.jpg',
    },
  },
  {
    id: 'common-wasp',
    latin: 'Vespula vulgaris',
    kind: 'bee',
    name: { fi: 'Piha-ampiainen', sv: 'Vanlig geting', en: 'Common wasp' },
    fact: {
      fi: 'Keltamustaraidallinen pistiäinen, jolla on kapea "ampiaisvyötärö". Rakentaa pesänsä paperimaisesta massasta.',
      sv: 'En gul- och svartrandig stekel med smal "getingmidja". Bygger sitt bo av pappersliknande massa.',
      en: 'A yellow and black striped insect with a narrow "wasp waist". It builds its nest from a paper-like pulp.',
    },
    photo: {
      file: 'images/common-wasp.webp',
      credit: 'Frank Vassen from Brussels, Belgium, CC BY 2.0',
      source: 'File:Guêpe commune (Vespula vulgaris) ♀, Parc de Woluwe, Bruxelles (52272964040).jpg',
    },
  },
  {
    id: 'banded-demoiselle',
    latin: 'Calopteryx splendens',
    kind: 'dragonfly',
    name: { fi: 'Immenkorento', sv: 'Blåbandad jungfruslända', en: 'Banded demoiselle' },
    fact: {
      fi: 'Hoikka sudenkorento virtaavien vesien varsilla. Koiras on metallinsininen, ja sen siivissä on tumma vyö.',
      sv: 'En smal trollslända vid rinnande vatten. Hanen är metallblå och har ett mörkt band över vingarna.',
      en: 'A slender damselfly of flowing waters. The male is metallic blue with a dark band across the wings.',
    },
    photo: {
      file: 'images/banded-demoiselle.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Banded demoiselle damselfly (Calopteryx splendens) male 4.jpg',
    },
  },
  {
    id: 'painted-lady',
    latin: 'Vanessa cardui',
    kind: 'butterfly',
    name: { fi: 'Ohdakeperhonen', sv: 'Tistelfjäril', en: 'Painted lady' },
    fact: {
      fi: 'Oranssinruskea perhonen, jonka etusiipien kärjet ovat mustavalkoiset. Vaeltaa Suomeen keväällä Afrikasta asti.',
      sv: 'En orangebrun fjäril med svartvita framvingespetsar. Flyttar till Finland på våren ända från Afrika.',
      en: 'An orange-brown butterfly with black-and-white forewing tips. In spring it migrates to Finland all the way from Africa.',
    },
    photo: {
      file: 'images/painted-lady.webp',
      credit: 'Jean-Pol GRANDMONT, CC BY 3.0',
      source: 'File:0 Belle-dame (Vanessa cardui) - Echinacea purpurea - Havré (3).jpg',
    },
  },
  {
    id: 'comma',
    latin: 'Polygonia c-album',
    kind: 'butterfly',
    name: { fi: 'Herukkaperhonen', sv: 'Vinbärsfuks', en: 'Comma' },
    fact: {
      fi: 'Oranssi perhonen, jonka siipien reunat ovat repaleiset. Takasiiven alapinnalla on pieni valkoinen C-kirjain.',
      sv: 'En orange fjäril med flikiga vingkanter. På bakvingens undersida finns ett litet vitt C.',
      en: 'An orange butterfly with ragged wing edges. There is a small white C on the underside of the hindwing.',
    },
    photo: {
      file: 'images/comma.webp',
      credit: 'Quartl, CC BY-SA 3.0',
      source: 'File:Polygonia c-album qtl2.jpg',
    },
  },
  {
    id: 'scarce-copper',
    latin: 'Lycaena virgaureae',
    kind: 'butterfly',
    name: { fi: 'Loistokultasiipi', sv: 'Vitfläckig guldvinge', en: 'Scarce copper' },
    fact: {
      fi: 'Pieni perhonen, jonka koiraan siivet hehkuvat tulisen oranssina ja niissä on kapea musta reunus.',
      sv: 'En liten fjäril vars hanes vingar lyser eldorange med en smal svart kant.',
      en: 'A small butterfly whose male has fiery orange wings with a narrow black border.',
    },
    photo: {
      file: 'images/scarce-copper.webp',
      credit: 'Algirdas, CC BY-SA 3.0',
      source: 'File:Lycaena virgaureae.JPG',
    },
  },
  {
    id: 'dor-beetle',
    latin: 'Anoplotrupes stercorosus',
    kind: 'beetle',
    name: { fi: 'Metsäsittiäinen', sv: 'Skogstordyvel', en: 'Dor beetle' },
    fact: {
      fi: 'Kiiltävän musta, sinisenä hohtava kuoriainen metsäpoluilla. Kaivaa maahan käytäviä ja vie niihin lantaa ja lehtiä.',
      sv: 'En blanksvart, blåskimrande skalbagge på skogsstigar. Gräver gångar i marken och drar ner gödsel och löv.',
      en: 'A shiny black beetle with a blue sheen, seen on forest paths. It digs tunnels and drags dung and leaves into them.',
    },
    photo: {
      file: 'images/dor-beetle.webp',
      credit: 'Hectonichus, CC BY-SA 3.0',
      source: 'File:Geotrupidae - Anoplotrupes stercorosus.JPG',
    },
  },
  {
    id: 'northern-dune-tiger-beetle',
    latin: 'Cicindela hybrida',
    kind: 'beetle',
    name: { fi: 'Hietikkokiitäjäinen', sv: 'Brun sandjägare', en: 'Northern dune tiger beetle' },
    fact: {
      fi: 'Nopea, ruskeanvihreä kuoriainen hiekkakankailla, ja sen peitinsiivissä on valkoisia kuvioita. Saalistaa juoksemalla.',
      sv: 'En snabb, brungrön skalbagge på sandhedar, med vita teckningar på täckvingarna. Jagar genom att springa.',
      en: 'A fast, brownish-green beetle of sandy heaths with white markings on its wing cases. It hunts by running.',
    },
    photo: {
      file: 'images/northern-dune-tiger-beetle.webp',
      credit: 'Andreas Eichler, CC BY-SA 4.0',
      source: 'File:2015.07.07.-07-Mulde Eilenburg--Duenen-Sandlaufkaefer.jpg',
    },
  },
  {
    id: 'large-white',
    latin: 'Pieris brassicae',
    kind: 'butterfly',
    name: { fi: 'Kaaliperhonen', sv: 'Kålfjäril', en: 'Large white' },
    fact: {
      fi: 'Iso valkoinen perhonen, jonka etusiipien kärjet ovat leveästi mustat. Toukat syövät kaalia.',
      sv: 'En stor vit fjäril med breda svarta framvingespetsar. Larverna äter kål.',
      en: 'A large white butterfly with broad black forewing tips. Its caterpillars eat cabbage.',
    },
    photo: {
      file: 'images/large-white.webp',
      credit: 'gailhampshire from Cradley, Malvern, U.K, CC BY 2.0',
      source: 'File:Large White. Pieris brassicae - Flickr - gailhampshire (1).jpg',
    },
  },
  {
    id: 'small-white',
    latin: 'Pieris rapae',
    kind: 'butterfly',
    name: { fi: 'Naurisperhonen', sv: 'Rovfjäril', en: 'Small white' },
    fact: {
      fi: 'Pieni valkoinen perhonen, jonka etusiiven kärki on harmahtava. Alapinnalla suonet eivät ole tummat.',
      sv: 'En liten vit fjäril med gråaktig framvingespets. Ådrorna på undersidan är inte mörka.',
      en: 'A small white butterfly with a greyish forewing tip. The veins on the underside are not dark.',
    },
    photo: {
      file: 'images/small-white.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Cabbage white (Pieris rapae) Campbell River.jpg',
    },
  },
  {
    id: 'silver-studded-blue',
    latin: 'Plebejus argus',
    kind: 'butterfly',
    name: { fi: 'Kangassinisiipi', sv: 'Ljungblåvinge', en: 'Silver-studded blue' },
    fact: {
      fi: 'Pieni sininen perhonen kanervakankailla. Siipien reunassa on leveä musta reunus, ja alapinnalla on hopeisia täpliä.',
      sv: 'En liten blå fjäril på ljunghedar. Vingarna har en bred svart kant, och undersidan har silverfläckar.',
      en: 'A small blue butterfly of heather heaths. The wings have a broad black border, and the underside has silver spots.',
    },
    photo: {
      file: 'images/silver-studded-blue.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Silver-studded blue (Plebeius argus) male.jpg',
    },
  },
  {
    id: 'silver-washed-fritillary',
    latin: 'Argynnis paphia',
    kind: 'butterfly',
    name: { fi: 'Keisarinviitta', sv: 'Silverstreckad pärlemorfjäril', en: 'Silver-washed fritillary' },
    fact: {
      fi: 'Iso oranssi perhonen, jossa on mustia täpliä. Takasiiven alapinnalla on hopeanhohtoisia juovia.',
      sv: 'En stor orange fjäril med svarta fläckar. Bakvingens undersida har silverglänsande strimmor.',
      en: 'A large orange butterfly with black spots. The underside of the hindwing has silvery streaks.',
    },
    photo: {
      file: 'images/silver-washed-fritillary.webp',
      credit: 'Uoaei1, CC BY-SA 4.0',
      source: 'File:Argynnis paphia Mitterbach 01.jpg',
    },
  },
  {
    id: 'apollo',
    latin: 'Parnassius apollo',
    kind: 'butterfly',
    name: { fi: 'Isoapollo', sv: 'Apollofjäril', en: 'Apollo' },
    fact: {
      fi: 'Iso valkoinen perhonen, jonka takasiivissä on punaiset, mustareunaiset silmätäplät. Rauhoitettu ja uhanalainen.',
      sv: 'En stor vit fjäril med röda, svartkantade ögonfläckar på bakvingarna. Fridlyst och hotad.',
      en: 'A large white butterfly with red, black-ringed eyespots on its hindwings. Protected and endangered.',
    },
    photo: {
      file: 'images/apollo.webp',
      credit: 'Hinox, CC BY-SA 3.0',
      source: 'File:Parnassius apollo Pirineus.JPG',
    },
  },
  {
    id: 'meadow-brown',
    latin: 'Maniola jurtina',
    kind: 'butterfly',
    name: { fi: 'Tummahäränsilmä', sv: 'Slåttergräsfjäril', en: 'Meadow brown' },
    fact: {
      fi: 'Ruskea niittyjen perhonen. Etusiiven kärjessä on musta silmätäplä, jossa on valkoinen piste.',
      sv: 'En brun ängsfjäril. Framvingens spets har en svart ögonfläck med en vit prick.',
      en: 'A brown meadow butterfly. The forewing tip has a black eyespot with a white dot.',
    },
    photo: {
      file: 'images/meadow-brown.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Meadow brown butterfly (Maniola jurtina) female.jpg',
    },
  },
  {
    id: 'ringlet',
    latin: 'Aphantopus hyperantus',
    kind: 'butterfly',
    name: { fi: 'Tesmaperhonen', sv: 'Luktgräsfjäril', en: 'Ringlet' },
    fact: {
      fi: 'Tummanruskea, lähes musta perhonen. Siipien alapinnalla on rivi keltareunaisia silmätäpliä.',
      sv: 'En mörkbrun, nästan svart fjäril. Vingarnas undersida har en rad gulkantade ögonfläckar.',
      en: 'A dark brown, almost black butterfly. The underside of the wings has a row of yellow-ringed eyespots.',
    },
    photo: {
      file: 'images/ringlet.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Aphantopus hyperantus - Keila.jpg',
    },
  },
  {
    id: 'red-tailed-bumblebee',
    latin: 'Bombus lapidarius',
    kind: 'bee',
    name: { fi: 'Kivikkokimalainen', sv: 'Stenhumla', en: 'Red-tailed bumblebee' },
    fact: {
      fi: 'Musta kimalainen, jonka takaruumiin pää on kirkkaan oranssinpunainen.',
      sv: 'En svart humla vars bakkroppsspets är klart orangeröd.',
      en: 'A black bumblebee with a bright orange-red tail.',
    },
    photo: {
      file: 'images/red-tailed-bumblebee.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Bombus lapidarius queen - Echium vulgare - Keila.jpg',
    },
  },
  {
    id: 'common-carder-bee',
    latin: 'Bombus pascuorum',
    kind: 'bee',
    name: { fi: 'Peltokimalainen', sv: 'Åkerhumla', en: 'Common carder bee' },
    fact: {
      fi: 'Ruskeankeltainen, pörröinen kimalainen ilman mustia raitoja. Yleinen pihoilla ja niityillä.',
      sv: 'En brungul, luden humla utan svarta band. Vanlig i trädgårdar och på ängar.',
      en: 'A fluffy, brownish-yellow bumblebee without black bands. Common in gardens and meadows.',
    },
    photo: {
      file: 'images/common-carder-bee.webp',
      credit: 'André Karwath aka Aka, CC BY-SA 2.5',
      source: 'File:Bombus pascuorum female 2 (aka).jpg',
    },
  },
  {
    id: 'stag-beetle',
    latin: 'Lucanus cervus',
    kind: 'beetle',
    name: { fi: 'Tammihärkä', sv: 'Ekoxe', en: 'Stag beetle' },
    fact: {
      fi: 'Euroopan suurimpia kuoriaisia. Koiraalla on isot, sarvia muistuttavat leuat. Toukat elävät lahoavassa tammessa.',
      sv: 'En av Europas största skalbaggar. Hanen har stora, hornliknande käkar. Larverna lever i murken ek.',
      en: 'One of Europe\'s largest beetles. The male has big, antler-like jaws. The larvae live in rotting oak.',
    },
    photo: {
      file: 'images/stag-beetle.webp',
      credit: 'Ralf Hüsges, CC BY 2.0',
      source: 'File:Hirschkäfer m - Flickr - Ralf Hüsges.jpg',
    },
  },
  {
    id: 'monarch',
    latin: 'Danaus plexippus',
    kind: 'butterfly',
    name: { fi: 'Monarkkiperhonen', sv: 'Monark', en: 'Monarch' },
    fact: {
      fi: 'Oranssi perhonen, jolla on mustat suonet ja valkopilkulliset reunat. Muuttaa tuhansia kilometrejä Meksikoon talvehtimaan.',
      sv: 'En orange fjäril med svarta ådror och vitprickiga kanter. Flyttar tusentals kilometer till Mexiko för att övervintra.',
      en: 'An orange butterfly with black veins and white-spotted edges. It migrates thousands of kilometres to Mexico for the winter.',
    },
    photo: {
      file: 'images/monarch.webp',
      credit: 'Thomas Bresson, CC BY 2.0',
      source: 'File:ComputerHotline - Danaus plexippus (by).jpg',
    },
  },
  {
    id: 'eastern-tiger-swallowtail',
    latin: 'Papilio glaucus',
    kind: 'butterfly',
    name: { fi: 'Tiikeriritariperhonen', sv: 'Tigersvalstjärt', en: 'Eastern tiger swallowtail' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso keltainen ritariperhonen, jonka siivissä on mustat tiikerijuovat ja takasiivissä pyrstöt.',
      sv: 'En stor gul riddarfjäril med svarta tigerränder på vingarna och stjärtspröt på bakvingarna.',
      en: 'A large yellow swallowtail with black tiger stripes on its wings and tails on the hindwings.',
    },
    photo: {
      file: 'images/eastern-tiger-swallowtail.webp',
      credit: 'HaarFager (en.wikipedia), CC BY-SA 3.0',
      source: 'File:Pristine Eastern Tiger Swallowtail.jpg',
    },
  },
  {
    id: 'luna-moth',
    latin: 'Actias luna',
    kind: 'butterfly',
    name: { fi: 'Kuukehrääjä', sv: 'Månspinnare', en: 'Luna moth' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso vaaleanvihreä yöperhonen, jonka takasiivet päättyvät pitkiin pyrstöihin. Siivissä on silmätäplät.',
      sv: 'En stor ljusgrön nattfjäril vars bakvingar slutar i långa spröt. Har ögonfläckar på vingarna.',
      en: 'A large pale green moth whose hindwings end in long tails. It has eyespots on its wings.',
    },
    photo: {
      file: 'images/luna-moth.webp',
      credit: 'David notMD, CC BY-SA 4.0',
      source: 'File:Actias luna-male.jpg',
    },
  },
  {
    id: 'common-eastern-firefly',
    latin: 'Photinus pyralis',
    kind: 'beetle',
    name: { fi: 'Amerikantulikärpänen', sv: 'Amerikansk eldfluga', en: 'Common eastern firefly' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Kovakuoriainen, jonka takaruumis välkkyy keltaista valoa kesäilloissa. Koiraat lentävät ja vilkuttavat naaraille.',
      sv: 'En skalbagge vars bakkropp blinkar gult ljus på sommarkvällar. Hanarna flyger och blinkar till honorna.',
      en: 'A beetle whose abdomen flashes yellow light on summer evenings. The males fly and flash to the females.',
    },
    photo: {
      file: 'images/common-eastern-firefly.webp',
      credit: 'art farmer, CC BY-SA 2.0',
      source: 'File:Photinus pyralis Firefly 3.jpg',
    },
  },
  {
    id: 'american-bumblebee',
    latin: 'Bombus pensylvanicus',
    kind: 'bee',
    name: { fi: 'Preeriakimalainen', sv: 'Amerikansk humla', en: 'American bumblebee' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Keltamusta kimalainen, jolla on pitkä kieli. Pölyttää apiloita ja preerian kukkia.',
      sv: 'En gulsvart humla med lång tunga. Pollinerar klöver och präriens blommor.',
      en: 'A yellow-and-black bumblebee with a long tongue. It pollinates clover and prairie flowers.',
    },
    photo: {
      file: 'images/american-bumblebee.webp',
      credit: 'Louise Woodrich, CC BY 4.0',
      source: 'File:Bombus pensylvanicus queen Virginia.jpg',
    },
  },
  {
    id: 'ulysses-butterfly',
    latin: 'Papilio ulysses',
    kind: 'butterfly',
    name: { fi: 'Odysseusritariperhonen', sv: 'Ulyssesfjäril', en: 'Ulysses butterfly' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso ritariperhonen, jonka siivet hohtavat kirkkaansinisinä mustien reunojen sisällä. Elää sademetsissä.',
      sv: 'En stor riddarfjäril vars vingar lyser klarblå innanför svarta kanter. Lever i regnskogar.',
      en: 'A large swallowtail whose wings shine bright blue inside black edges. It lives in rainforests.',
    },
    photo: {
      file: 'images/ulysses-butterfly.webp',
      credit: 'Willem van Aken, CSIRO, CC BY 3.0',
      source: 'File:CSIRO ScienceImage 3831 Ulysses Butterfly.jpg',
    },
  },
  {
    id: 'christmas-beetle',
    latin: 'Anoplognathus',
    kind: 'beetle',
    name: { fi: 'Joulukuoriainen', sv: 'Julskalbagge', en: 'Christmas beetle' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Kiiltävä kullanruskea kovakuoriainen, jota näkee eniten joulun aikaan Australian kesällä.',
      sv: 'En glänsande gyllenbrun skalbagge som syns mest kring jul, under den australiska sommaren.',
      en: 'A shiny golden-brown beetle seen most around Christmas, in the Australian summer.',
    },
    photo: {
      file: 'images/christmas-beetle.webp',
      credit: 'Cyron Ray Macey, CC BY 2.0',
      source: 'File:Christmas Beetle.jpg',
    },
  },
  {
    id: 'green-grocer-cicada',
    latin: 'Cyclochila australasiae',
    name: { fi: 'Vihreä laulukaskas', sv: 'Grön cikada', en: 'Green grocer cicada' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso vihreä laulukaskas, jolla on läpinäkyvät siivet. Koiraiden sirinä on yksi maailman kovimmista hyönteisäänistä.',
      sv: 'En stor grön cikada med genomskinliga vingar. Hanarnas sång är ett av världens högsta insektsljud.',
      en: 'A large green cicada with clear wings. The males\' song is one of the loudest insect sounds in the world.',
    },
    photo: {
      file: 'images/green-grocer-cicada.webp',
      credit: 'Toby Hudson, CC BY-SA 3.0 au',
      source: 'File:Cyclochila australasiae.jpg',
    },
  },
  {
    id: 'blue-banded-bee',
    latin: 'Amegilla cingulata',
    kind: 'bee',
    name: { fi: 'Sinivyömehiläinen', sv: 'Blåbandat bi', en: 'Blue-banded bee' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Mehiläinen, jonka takaruumiissa on kirkkaansiniset vyöt. Pölyttää ravistamalla siitepölyn kukista.',
      sv: 'Ett bi med klarblå band på bakkroppen. Pollinerar genom att skaka loss pollen ur blommorna.',
      en: 'A bee with bright blue bands on its abdomen. It pollinates by shaking the pollen out of flowers.',
    },
    photo: {
      file: 'images/blue-banded-bee.webp',
      credit: 'James Niland, CC BY 2.0',
      source: 'File:Amegilla cingulata 4.jpg',
    },
  },
  {
    id: 'green-tree-ant',
    latin: 'Oecophylla smaragdina',
    name: { fi: 'Kutojamuurahainen', sv: 'Vävarmyra', en: 'Green tree ant' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Muurahainen, jonka takaruumis on vihreä. Työläiset ompelevat lehtiä yhteen toukkien silkillä ja rakentavat pesiä puihin.',
      sv: 'En myra med grön bakkropp. Arbetarna syr ihop blad med larvernas silke och bygger bon i träd.',
      en: 'An ant with a green abdomen. Workers sew leaves together with silk from their larvae to build nests in trees.',
    },
    photo: {
      file: 'images/green-tree-ant.webp',
      credit: 'Lepidlizard, public domain',
      source: 'File:Green Tree Ant two times life size.JPG',
    },
  },
  {
    id: 'orchard-swallowtail',
    latin: 'Papilio aegeus',
    kind: 'butterfly',
    name: { fi: 'Australiansitrusritari', sv: 'Australisk citrusriddare', en: 'Orchard swallowtail' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Suuri perhonen, jonka toukat syövät sitruspuiden lehtiä. Koiras on musta ja valkojuovainen, naaraalla on punaista ja sinistä takasiivissä.',
      sv: 'En stor fjäril vars larver äter blad från citrusträd. Hanen är svart med vitt band, honan har rött och blått på bakvingarna.',
      en: 'A large butterfly whose caterpillars eat the leaves of citrus trees. The male is black with a white band, and the female has red and blue on her hindwings.',
    },
    photo: {
      file: 'images/orchard-swallowtail.webp',
      credit: 'Summerdrought, CC BY-SA 4.0',
      source: 'File:Papilio aegeus 7990.jpg',
    },
  },
  {
    id: 'blue-tiger',
    latin: 'Tirumala hamata',
    kind: 'butterfly',
    name: { fi: 'Sinitiikeriperhonen', sv: 'Blå tigerfjäril', en: 'Blue tiger' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Tumma perhonen, jolla on vaaleansinisiä laikkuja ja juovia. Vaeltaa itärannikolla suurina parvina.',
      sv: 'En mörk fjäril med ljusblå fläckar och streck. Vandrar i stora svärmar längs östkusten.',
      en: 'A dark butterfly with pale blue spots and streaks. It migrates along the east coast in large swarms.',
    },
    photo: {
      file: 'images/blue-tiger.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Samoan blue tiger (Tirumala hamata melittula) male underside Upolu.jpg',
    },
  },
  {
    id: 'cairns-birdwing',
    latin: 'Ornithoptera euphorion',
    kind: 'butterfly',
    name: { fi: 'Cairnsinlintusiipi', sv: 'Cairnsfågelvinge', en: 'Cairns birdwing' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Australian suurin kotoperäinen perhonen. Koiraan siivissä on vihreää, mustaa ja keltaista, naaras on suurempi ja ruskeampi.',
      sv: 'Australiens största inhemska fjäril. Hanens vingar är gröna, svarta och gula, honan är större och brunare.',
      en: 'Australia\'s largest endemic butterfly. The male\'s wings are green, black and yellow, while the female is larger and browner.',
    },
    photo: {
      file: 'images/cairns-birdwing.webp',
      credit: 'Steve Fitzgerald, CC BY-SA 4.0',
      source: 'File:Ornithoptera euphorion SF26099-6.jpg',
    },
  },
  {
    id: 'cotton-harlequin-bug',
    latin: 'Tectocoris diophthalmus',
    name: { fi: 'Puuvillakirjolude', sv: 'Bomullsskinnbagge', en: 'Cotton harlequin bug' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Metallinhohtoinen lude: naaras on oranssi sinisin laikuin, koiras enimmäkseen sininen ja punainen. Emo vartioi muniaan.',
      sv: 'En metallglänsande skinnbagge: honan är orange med blå fläckar, hanen mest blå och röd. Modern vaktar sina ägg.',
      en: 'A shiny, metallic bug: the female is orange with blue patches, the male mostly blue and red. The mother guards her eggs.',
    },
    photo: {
      file: 'images/cotton-harlequin-bug.webp',
      credit: 'Louise, CC BY 2.0',
      source: 'File:Cotton Harlequin Bugs.jpg',
    },
  },
  {
    id: 'australian-emperor',
    latin: 'Anax papuensis',
    kind: 'dragonfly',
    name: { fi: 'Australiankeisarikorento', sv: 'Australisk kejsartrollslända', en: 'Australian emperor' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso sudenkorento, jonka takaruumiissa on keltaisia ja mustia laikkuja. Lentää väsymättä lampien yllä.',
      sv: 'En stor trollslända med gula och svarta fläckar på bakkroppen. Flyger outtröttligt över dammar.',
      en: 'A large dragonfly with yellow and black markings on its abdomen. It flies tirelessly over ponds.',
    },
    photo: {
      file: 'images/australian-emperor.webp',
      credit: 'Summerdrought, CC BY-SA 4.0',
      source: 'File:Australian Emperor 6630.jpg',
    },
  },
  {
    id: 'giant-prickly-stick-insect',
    latin: 'Extatosoma tiaratum',
    name: { fi: 'Australianpiikkisauvasirkka', sv: 'Australisk spökskräcka', en: 'Giant prickly stick insect' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Piikikäs hyönteinen, joka näyttää kuivalta lehdeltä ja huojuu kuin tuulessa. Naaras on iso eikä osaa lentää.',
      sv: 'En taggig insekt som ser ut som ett torrt löv och vajar som i vinden. Honan är stor och kan inte flyga.',
      en: 'A spiny insect that looks like a dry leaf and sways as if in the wind. The female is large and cannot fly.',
    },
    photo: {
      file: 'images/giant-prickly-stick-insect.webp',
      credit: 'Rosa Pineda, CC BY-SA 3.0',
      source: 'File:Australian Walking Stick.jpg',
    },
  },
  {
    id: 'great-green-bush-cricket',
    latin: 'Tettigonia viridissima',
    name: { fi: 'Lehtohepokatti', sv: 'Grön vårtbitare', en: 'Great green bush-cricket' },
    fact: {
      fi: 'Iso vihreä hepokatti, jonka tuntosarvet ovat ruumista pidemmät. Sirittää kovaa loppukesän iltoina.',
      sv: 'En stor grön vårtbitare med antenner som är längre än kroppen. Spelar högt under sensommarkvällar.',
      en: 'A large green bush-cricket with antennae longer than its body. It sings loudly on late summer evenings.',
    },
    photo: {
      file: 'images/great-green-bush-cricket.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:(MHNT) Tettigonia viridissima on Avena fatua.jpg',
    },
  },
  {
    id: 'common-pond-skater',
    latin: 'Gerris lacustris',
    name: { fi: 'Juovavesimittari', sv: 'Allmän skräddare', en: 'Common pond skater' },
    fact: {
      fi: 'Hoikka lude, joka juoksee pitkillä jaloillaan veden pinnalla. Pintajännitys kantaa sen.',
      sv: 'En smal skinnbagge som springer på vattenytan med sina långa ben. Ytspänningen bär den.',
      en: 'A slender bug that runs across the surface of the water on its long legs. Surface tension holds it up.',
    },
    photo: {
      file: 'images/common-pond-skater.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Gerris lacustris (landing).jpg',
    },
  },
  {
    id: 'garden-tiger-moth',
    latin: 'Arctia caja',
    kind: 'butterfly',
    name: { fi: 'Isosiilikäs', sv: 'Brun björnspinnare', en: 'Garden tiger moth' },
    fact: {
      fi: 'Yöperhonen, jolla on ruskeavalkoiset etusiivet. Häiritsijälle se väläyttää oranssinpunaisia takasiipiään. Toukka on pitkäkarvainen.',
      sv: 'En nattfjäril med brunvita framvingar. Om den störs visar den sina orangeröda bakvingar. Larven är långhårig.',
      en: 'A moth with brown and white forewings. If disturbed, it flashes its orange-red hindwings. The caterpillar is long-haired.',
    },
    photo: {
      file: 'images/garden-tiger-moth.webp',
      credit: 'B. Schoenmakers, CC BY 3.0',
      source: 'File:Arctia caja (Erebidae) - (imago), Lamoille (VT), United States.jpg',
    },
  },
  {
    id: 'common-buckeye',
    latin: 'Junonia coenia',
    kind: 'butterfly',
    name: { fi: 'Amerikansilmätäpläperhonen', sv: 'Amerikansk ögonfjäril', en: 'Common buckeye' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Ruskea perhonen, jonka siivissä on isoja silmätäpliä ja oransseja juovia. Täplät pelottavat lintuja.',
      sv: 'En brun fjäril med stora ögonfläckar och orange band på vingarna. Fläckarna skrämmer fåglar.',
      en: 'A brown butterfly with large eyespots and orange bars on its wings. The spots scare off birds.',
    },
    photo: {
      file: 'images/common-buckeye.webp',
      credit: 'Rhododendrites, CC BY-SA 4.0',
      source: 'File:Common buckeye (35663).jpg',
    },
  },
  {
    id: 'eastern-hercules-beetle',
    latin: 'Dynastes tityus',
    kind: 'beetle',
    name: { fi: 'Idänherkuleskuoriainen', sv: 'Östlig herkulesbagge', en: 'Eastern Hercules beetle' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Yksi Yhdysvaltojen suurimmista kovakuoriaisista. Vihertävänkeltainen ja mustatäpläinen, ja koiraalla on sarvet.',
      sv: 'En av USA:s största skalbaggar. Gröngul med svarta fläckar, och hanen har horn.',
      en: 'One of the largest beetles in the United States. It is greenish yellow with black spots, and the male has horns.',
    },
    photo: {
      file: 'images/eastern-hercules-beetle.webp',
      credit: 'David Hill, CC BY 2.0',
      source: 'File:Dynastes tityus SC.jpg',
    },
  },
  {
    id: 'periodical-cicada',
    latin: 'Magicicada septendecim',
    name: { fi: 'Seitsemäntoistavuotiskaskas', sv: 'Sjuttonårscikada', en: 'Periodical cicada' },
    unverified: ['fi'],
    fact: {
      fi: 'Punasilmäinen kaskas, joka elää maan alla 17 vuotta. Sitten miljoonat yksilöt nousevat esiin samana keväänä.',
      sv: 'En rödögd cikada som lever under jorden i 17 år. Sedan kommer miljontals fram samma vår.',
      en: 'A red-eyed cicada that lives underground for 17 years. Then millions of them come out in the same spring.',
    },
    photo: {
      file: 'images/periodical-cicada.webp',
      credit: 'peterwchen, CC BY 4.0',
      source: 'File:Magicicada septendecim-female ventral.jpg',
    },
  },
  {
    id: 'botany-bay-weevil',
    latin: 'Chrysolopus spectabilis',
    kind: 'beetle',
    name: { fi: 'Timanttikärsäkäs', sv: 'Diamantvivel', en: 'Botany Bay weevil' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Musta kärsäkäs, jolla on kimaltavia vihreitä tai sinisiä suomuja. Ensimmäisiä Australiasta tieteelle kuvattuja hyönteisiä.',
      sv: 'En svart vivel med glittrande gröna eller blå fjäll. En av de första insekterna från Australien som beskrevs för vetenskapen.',
      en: 'A black weevil with glittering green or blue scales. It was one of the first Australian insects described by science.',
    },
    photo: {
      file: 'images/botany-bay-weevil.webp',
      credit: 'Quartl, CC BY-SA 3.0',
      source: 'File:Diamond Weevil Side.JPG',
    },
  },
  {
    id: 'hercules-moth',
    latin: 'Coscinocera hercules',
    kind: 'butterfly',
    name: { fi: 'Herkuleskehrääjä', sv: 'Herkulesspinnare', en: 'Hercules moth' },
    fact: {
      fi: 'Australian suurin yöperhonen, jonka siipien kärkiväli voi olla 27 senttiä. Aikuinen ei syö mitään ja elää vain muutaman päivän.',
      sv: 'Australiens största nattfjäril, med ett vingspann på upp till 27 centimeter. Den vuxna äter inget och lever bara några dagar.',
      en: 'Australia\'s largest moth, with a wingspan of up to 27 centimetres. The adult does not eat and lives for only a few days.',
    },
    photo: {
      file: 'images/hercules-moth.webp',
      credit: 'Kai Squires, CC BY 4.0',
      source: 'File:Coscinocera hercules - Kai Squires - 582475542.jpeg',
    },
  },
  {
    id: 'four-spotted-chaser',
    latin: 'Libellula quadrimaculata',
    kind: 'dragonfly',
    name: { fi: 'Ruskohukankorento', sv: 'Fyrfläckad trollslända', en: 'Four-spotted chaser' },
    fact: {
      fi: 'Ruskea, leveäruumiinen sudenkorento, jonka jokaisen siiven etureunan keskellä on tumma täplä.',
      sv: 'En brun, bredkroppad trollslända med en mörk fläck mitt på framkanten av varje vinge.',
      en: 'A brown, broad-bodied dragonfly with a dark spot in the middle of the front edge of each wing.',
    },
    photo: {
      file: 'images/four-spotted-chaser.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Four-spotted chaser dragonfly (Libellula quadrimaculata) male.jpg',
    },
  },
  {
    id: 'hummingbird-hawk-moth',
    latin: 'Macroglossum stellatarum',
    kind: 'butterfly',
    name: { fi: 'Etelänpäiväkiitäjä', sv: 'Större dagsvärmare', en: 'Hummingbird hawk-moth' },
    fact: {
      fi: 'Päivällä lentävä kiitäjä, joka lepattaa kukan edessä kuin kolibri ja imee mettä pitkällä imukärsällään.',
      sv: 'En dagaktiv svärmare som ryttlar framför blommor som en kolibri och suger nektar med sin långa snabel.',
      en: 'A day-flying moth that hovers in front of flowers like a hummingbird and sips nectar with its long tongue.',
    },
    photo: {
      file: 'images/hummingbird-hawk-moth.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Hummingbird hawk moth (Macroglossum stellatarum) in flight.jpg',
    },
  },
  {
    id: 'map-butterfly',
    latin: 'Araschnia levana',
    kind: 'butterfly',
    name: { fi: 'Karttaperhonen', sv: 'Kartfjäril', en: 'Map butterfly' },
    fact: {
      fi: 'Keväällä oranssi ja tummatäpläinen, kesällä musta ja valkojuovainen. Siipien alapinta näyttää kartalta.',
      sv: 'Orange med mörka fläckar på våren, svart med vita band på sommaren. Vingarnas undersida liknar en karta.',
      en: 'Orange with dark spots in spring, black with white bands in summer. The underside of its wings looks like a map.',
    },
    photo: {
      file: 'images/map-butterfly.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Araschnia levana LC0263.jpg',
    },
  },
  {
    id: 'small-emperor-moth',
    latin: 'Saturnia pavonia',
    kind: 'butterfly',
    name: { fi: 'Pikkuriikinkukkokehrääjä', sv: 'Mindre påfågelsspinnare', en: 'Small emperor moth' },
    fact: {
      fi: 'Suuri yöperhonen, jonka jokaisessa siivessä on silmätäplä. Koiras haistaa naaraan jopa kilometrien päästä.',
      sv: 'En stor nattfjäril med en ögonfläck på varje vinge. Hanen kan känna doften av en hona på flera kilometers håll.',
      en: 'A large moth with an eyespot on each wing. The male can smell a female from kilometres away.',
    },
    photo: {
      file: 'images/small-emperor-moth.webp',
      credit: 'jean-pierre Hamon, CC BY-SA 3.0',
      source: 'File:20 petit paon de nuit.jpg',
    },
  },
  {
    id: 'common-earwig',
    latin: 'Forficula auricularia',
    name: { fi: 'Isopihtihäntä', sv: 'Vanlig tvestjärt', en: 'Common earwig' },
    fact: {
      fi: 'Ruskea hyönteinen, jonka takaruumiin päässä on pihdit. Naaras hoitaa muniaan ja poikasiaan.',
      sv: 'En brun insekt med en tång längst bak på kroppen. Honan vårdar sina ägg och ungar.',
      en: 'A brown insect with pincers at the end of its body. The female looks after her eggs and young.',
    },
    photo: {
      file: 'images/common-earwig.webp',
      credit: 'Rhododendrites, CC BY-SA 4.0',
      source: 'File:European earwig (81241).jpg',
    },
  },
  {
    id: 'six-spot-burnet',
    latin: 'Zygaena filipendulae',
    kind: 'butterfly',
    name: { fi: 'Maitepunatäplä', sv: 'Sexfläckig bastardsvärmare', en: 'Six-spot burnet' },
    fact: {
      fi: 'Päivällä lentävä perhonen, jonka kiiltävänmustissa etusiivissä on kuusi punaista täplää. Väri varoittaa myrkystä.',
      sv: 'En dagaktiv fjäril med sex röda fläckar på de glänsande svarta framvingarna. Färgen varnar för gift.',
      en: 'A day-flying moth with six red spots on its glossy black forewings. The colours warn that it is poisonous.',
    },
    photo: {
      file: 'images/six-spot-burnet.webp',
      credit: 'Harald Süpfle, CC BY-SA 2.5',
      source: 'File:Zygaena filipendulae - Sechsfleck-Widderchen 01 (HS).jpg',
    },
  },
  {
    id: 'common-cockchafer',
    latin: 'Melolontha melolontha',
    kind: 'beetle',
    name: { fi: 'Saksanturilas', sv: 'Ollonborre', en: 'Common cockchafer' },
    fact: {
      fi: 'Iso ruskea kovakuoriainen, jolla on viuhkamaiset tuntosarvet. Aikuiset lentävät toukokuun iltoina.',
      sv: 'En stor brun skalbagge med solfjäderslika antenner. De vuxna flyger på kvällarna i maj.',
      en: 'A large brown beetle with fan-like antennae. The adults fly on May evenings.',
    },
    photo: {
      file: 'images/common-cockchafer.webp',
      credit: 'Frank Vassen, CC BY 2.0',
      source: 'File:Hanneton commun (Melolontha melolontha) ♀, Parc de Woluwé, Bruxelles (51222810874).jpg',
    },
  },
  {
    id: 'european-rhinoceros-beetle',
    latin: 'Oryctes nasicornis',
    kind: 'beetle',
    name: { fi: 'Sarvikuonokas', sv: 'Noshornsbagge', en: 'European rhinoceros beetle' },
    fact: {
      fi: 'Kiiltävän punaruskea jättikuoriainen. Koiraalla on päässään taaksepäin kaartuva sarvi. Toukat elävät komposteissa.',
      sv: 'En glänsande rödbrun jätteskalbagge. Hanen har ett bakåtböjt horn på huvudet. Larverna lever i komposter.',
      en: 'A big, glossy reddish-brown beetle. The male has a horn that curves back over its head. The larvae live in compost heaps.',
    },
    photo: {
      file: 'images/european-rhinoceros-beetle.webp',
      credit: 'Hectonichus, CC BY-SA 3.0',
      source: 'File:Oryctes nasicornis-002.jpg',
    },
  },
  {
    id: 'colorado-potato-beetle',
    latin: 'Leptinotarsa decemlineata',
    kind: 'beetle',
    name: { fi: 'Koloradonkuoriainen', sv: 'Coloradoskalbagge', en: 'Colorado potato beetle' },
    fact: {
      fi: 'Keltainen kuoriainen, jonka peitinsiivissä on kymmenen mustaa raitaa. Perunan pahimpia tuholaisia.',
      sv: 'En gul skalbagge med tio svarta ränder på täckvingarna. En av potatisens värsta skadegörare.',
      en: 'A yellow beetle with ten black stripes on its wing cases. It is one of the worst pests of potatoes.',
    },
    photo: {
      file: 'images/colorado-potato-beetle.webp',
      credit: 'Scott Bauer, USDA ARS, public domain',
      source: 'File:Colorado potato beetle.jpg',
    },
  },
  {
    id: 'small-copper',
    latin: 'Lycaena phlaeas',
    kind: 'butterfly',
    name: { fi: 'Pikkukultasiipi', sv: 'Mindre guldvinge', en: 'Small copper' },
    fact: {
      fi: 'Pieni perhonen, jonka etusiivet hohtavat kuparinoranssina ja niissä on mustia täpliä.',
      sv: 'En liten fjäril vars framvingar lyser kopparorange med svarta prickar.',
      en: 'A small butterfly whose forewings glow copper-orange with black spots.',
    },
    photo: {
      file: 'images/small-copper.webp',
      credit: 'Adrian Tync, CC BY-SA 4.0',
      source: 'File:Lycaena phlaeas male Bytom.jpg',
    },
  },
  {
    id: 'dark-green-fritillary',
    latin: 'Speyeria aglaja',
    kind: 'butterfly',
    name: { fi: 'Orvokkihopeatäplä', sv: 'Ängspärlemorfjäril', en: 'Dark green fritillary' },
    fact: {
      fi: 'Oranssi, mustatäpläinen perhonen, jonka takasiipien alapinnalla on hopeisia täpliä vihertävällä pohjalla.',
      sv: 'En orange, svartfläckig fjäril med silverfläckar på grönaktig botten på bakvingarnas undersida.',
      en: 'An orange, black-spotted butterfly with silver spots on a greenish ground under its hindwings.',
    },
    photo: {
      file: 'images/dark-green-fritillary.webp',
      credit: 'Hectonichus, CC BY-SA 3.0',
      source: 'File:Nymphalidae - Argynnis aglaja.JPG',
    },
  },
  {
    id: 'poplar-admiral',
    latin: 'Limenitis populi',
    kind: 'butterfly',
    name: { fi: 'Haapaperhonen', sv: 'Aspfjäril', en: 'Poplar admiral' },
    fact: {
      fi: 'Iso tumma perhonen, jolla on valkoiset laikut ja oranssit reunatäplät. Koiraat imevät suolaa tieltä ja jopa lannasta.',
      sv: 'En stor mörk fjäril med vita fläckar och orange kantfläckar. Hanarna suger salt från vägar och till och med gödsel.',
      en: 'A large dark butterfly with white patches and orange edge spots. Males suck salt from roads and even dung.',
    },
    photo: {
      file: 'images/poplar-admiral.webp',
      credit: '夏仲归, CC BY 4.0',
      source: 'File:Limenitis populi 695773654.jpg',
    },
  },
  {
    id: 'purple-emperor',
    latin: 'Apatura iris',
    kind: 'butterfly',
    name: { fi: 'Häiveperhonen', sv: 'Sälgskimmerfjäril', en: 'Purple emperor' },
    fact: {
      fi: 'Koiraan ruskeat siivet hohtavat valon osuessa purppuransinisinä. Lentää korkealla puiden latvoissa.',
      sv: 'Hanens bruna vingar skimrar purpurblått när ljuset faller rätt. Flyger högt i trädtopparna.',
      en: 'The male\'s brown wings flash purple-blue in the light. It flies high in the treetops.',
    },
    photo: {
      file: 'images/purple-emperor.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Purple emperor (Apatura iris) female.jpg',
    },
  },
  {
    id: 'cinnabar-moth',
    latin: 'Tyria jacobaeae',
    kind: 'butterfly',
    name: { fi: 'Jaakonsiilikäs', sv: 'Karminspinnare', en: 'Cinnabar moth' },
    fact: {
      fi: 'Mustan ja punaisen kirjava yöperhonen, joka lentää päivällä. Toukat ovat keltamustaraitaisia ja myrkyllisiä.',
      sv: 'En svart och röd nattfjäril som flyger på dagen. Larverna är gul- och svartrandiga och giftiga.',
      en: 'A black-and-red moth that flies by day. Its caterpillars are striped yellow and black and are poisonous.',
    },
    photo: {
      file: 'images/cinnabar-moth.webp',
      credit: 'Svdmolen, CC BY 2.5',
      source: 'File:Tyria jacobaeae-04 (xndr).jpg',
    },
  },
  {
    id: 'puss-moth',
    latin: 'Cerura vinula',
    kind: 'butterfly',
    name: { fi: 'Isohangokas', sv: 'Större gaffelsvans', en: 'Puss moth' },
    fact: {
      fi: 'Valkoinen, pörröinen yöperhonen. Toukka nostaa uhattuna punaisen naamansa ja kaksi piiskaa takapäästään.',
      sv: 'En vit, luden nattfjäril. Larven reser när den hotas sitt röda ansikte och två piskor på bakänden.',
      en: 'A white, fluffy moth. When threatened its caterpillar rears up its red face and two whips on its tail end.',
    },
    photo: {
      file: 'images/puss-moth.webp',
      credit: 'Mark Fosh, CC BY 2.0',
      source: 'File:Puss Moth 1.jpg',
    },
  },
  {
    id: 'red-underwing',
    latin: 'Catocala nupta',
    kind: 'butterfly',
    name: { fi: 'Kulmaritariyökkönen', sv: 'Vinkelbandat ordensfly', en: 'Red underwing' },
    fact: {
      fi: 'Harmaa yöperhonen, jonka etusiivet sulautuvat kaarnaan. Lentoon lähtiessä paljastuvat kirkkaanpunaiset takasiivet.',
      sv: 'En grå nattfjäril vars framvingar smälter in i barken. När den lyfter visas de klarröda bakvingarna.',
      en: 'A grey moth whose forewings blend into bark. When it takes off it reveals bright red hindwings.',
    },
    photo: {
      file: 'images/red-underwing.webp',
      credit: 'John de Haura, CC BY-SA 3.0',
      source: 'File:Catocala.nupta-moth7-30.07.06.jpg',
    },
  },
  {
    id: 'musk-beetle',
    latin: 'Aromia moschata',
    kind: 'beetle',
    name: { fi: 'Myskijäärä', sv: 'Myskbock', en: 'Musk beetle' },
    fact: {
      fi: 'Metallinvihreä jäärä, jolla on pitkät tuntosarvet. Erittää myskin tai ruusun tuoksuista ainetta.',
      sv: 'En metallgrön långhorning med långa antenner. Avger ett ämne som doftar mysk eller ros.',
      en: 'A metallic green longhorn beetle with long antennae. It gives off a scent like musk or roses.',
    },
    photo: {
      file: 'images/musk-beetle.webp',
      credit: 'Sinikka Halme, CC BY-SA 4.0',
      source: 'File:Aromia moschata on Heracleum sphondylium 01.jpg',
    },
  },
  {
    id: 'scarlet-lily-beetle',
    latin: 'Lilioceris lilii',
    kind: 'beetle',
    name: { fi: 'Liljakukko', sv: 'Liljebagge', en: 'Scarlet lily beetle' },
    fact: {
      fi: 'Kirkkaanpunainen kuoriainen, joka syö puutarhojen liljoja. Kosketettaessa se sirittää.',
      sv: 'En klarröd skalbagge som äter trädgårdens liljor. När man rör den gnisslar den.',
      en: 'A bright red beetle that eats garden lilies. It squeaks when touched.',
    },
    photo: {
      file: 'images/scarlet-lily-beetle.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Scarlet lily beetles (Lilioceris lilii) mating.jpg',
    },
  },
  {
    id: 'european-hornet',
    latin: 'Vespa crabro',
    kind: 'bee',
    name: { fi: 'Herhiläinen', sv: 'Bålgeting', en: 'European hornet' },
    fact: {
      fi: 'Euroopan suurin ampiainen, ruskean ja keltaisen kirjava. Rauhallisempi kuin pienemmät sukulaisensa.',
      sv: 'Europas största geting, brun och gul. Lugnare än sina mindre släktingar.',
      en: 'Europe\'s largest wasp, brown and yellow. It is calmer than its smaller relatives.',
    },
    photo: {
      file: 'images/european-hornet.webp',
      credit: 'Accipiter (R. Altenkamp, Berlin), CC BY 3.0',
      source: 'File:Vespa crabro 80708.jpg',
    },
  },
  {
    id: 'tree-bumblebee',
    latin: 'Bombus hypnorum',
    kind: 'bee',
    name: { fi: 'Kartanokimalainen', sv: 'Hushumla', en: 'Tree bumblebee' },
    fact: {
      fi: 'Kimalainen, jolla on ruskea rintakehä, musta takaruumis ja valkoinen pyrstö. Pesii mielellään linnunpönttöihin.',
      sv: 'En humla med brun mellankropp, svart bakkropp och vit bakända. Bygger gärna bo i fågelholkar.',
      en: 'A bumblebee with a brown thorax, a black abdomen and a white tail. It likes to nest in bird boxes.',
    },
    photo: {
      file: 'images/tree-bumblebee.webp',
      credit: 'André Karwath aka Aka, CC BY-SA 2.5',
      source: 'File:Bombus hypnorum male - side (aka).jpg',
    },
  },
  {
    id: 'marmalade-hoverfly',
    latin: 'Episyrphus balteatus',
    name: { fi: 'Parvikirvari', sv: 'Flyttblomfluga', en: 'Marmalade hoverfly' },
    fact: {
      fi: 'Oranssin ja mustan raidallinen kukkakärpänen, joka näyttää ampiaiselta mutta ei pistä. Toukat syövät kirvoja.',
      sv: 'En orange- och svartrandig blomfluga som liknar en geting men inte sticks. Larverna äter bladlöss.',
      en: 'An orange-and-black striped hoverfly that looks like a wasp but does not sting. Its larvae eat aphids.',
    },
    photo: {
      file: 'images/marmalade-hoverfly.webp',
      credit: 'Alvesgaspar, CC BY-SA 3.0',
      source: 'File:Hoverfly December 2007-8.jpg',
    },
  },
  {
    id: 'beautiful-demoiselle',
    latin: 'Calopteryx virgo',
    kind: 'dragonfly',
    name: { fi: 'Neidonkorento', sv: 'Blå jungfruslända', en: 'Beautiful demoiselle' },
    fact: {
      fi: 'Koiraan ruumis on metallinsininen ja siivet tummansiniset. Lentää perhosmaisesti virtaavien purojen varsilla.',
      sv: 'Hanens kropp är metallblå och vingarna mörkblå. Flyger fjärilslikt längs strömmande bäckar.',
      en: 'The male has a metallic blue body and dark blue wings. It flutters like a butterfly along flowing streams.',
    },
    photo: {
      file: 'images/beautiful-demoiselle.webp',
      credit: 'Nicolas Sanchez, CC BY-SA 3.0',
      source: 'File:ColapteryxVirgo.jpg',
    },
  },
  {
    id: 'field-grasshopper',
    latin: 'Chorthippus brunneus',
    name: { fi: 'Ketoheinäsirkka', sv: 'Backgräshoppa', en: 'Field grasshopper' },
    fact: {
      fi: 'Ruskea heinäsirkka, joka sirittää hankaamalla takajalkojaan siipiään vasten. Elää kuivilla kedoilla.',
      sv: 'En brun gräshoppa som spelar genom att gnida bakbenen mot vingarna. Lever på torra backar.',
      en: 'A brown grasshopper that chirps by rubbing its hind legs against its wings. It lives in dry grassland.',
    },
    photo: {
      file: 'images/field-grasshopper.webp',
      credit: 'Alvesgaspar, CC BY-SA 3.0',
      source: 'File:Grasshopper April 2008-3.jpg',
    },
  },
  {
    id: 'firebug',
    latin: 'Pyrrhocoris apterus',
    name: { fi: 'Tulilude', sv: 'Eldlus', en: 'Firebug' },
    fact: {
      fi: 'Punamusta, siivetön lude, joka kerääntyy suuriksi joukoiksi lehmusten juurelle. Kuvio muistuttaa naamaa.',
      sv: 'En rödsvart, vinglös skinnbagge som samlas i stora grupper vid lindarnas fot. Mönstret liknar ett ansikte.',
      en: 'A red-and-black, wingless bug that gathers in large groups at the foot of lime trees. Its pattern looks like a face.',
    },
    photo: {
      file: 'images/firebug.webp',
      credit: 'hedera.baltica from Wrocław, Poland, CC BY-SA 2.0',
      source: 'File:Firebugs (52509971860).jpg',
    },
  },
  {
    id: 'green-shield-bug',
    latin: 'Palomena prasina',
    name: { fi: 'Viherlude', sv: 'Grön bärfis', en: 'Green shield bug' },
    fact: {
      fi: 'Kilven muotoinen vihreä lude, joka muuttuu syksyllä ruskeaksi. Hätääntyessään se erittää pahanhajuista nestettä.',
      sv: 'En sköldformad grön bärfis som blir brun på hösten. När den störs avger den en illaluktande vätska.',
      en: 'A shield-shaped green bug that turns brown in autumn. When disturbed it releases a foul-smelling liquid.',
    },
    photo: {
      file: 'images/green-shield-bug.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:Palomena prasina MHNT Léguevin Blanc.jpg',
    },
  },
  {
    id: 'antlion',
    latin: 'Myrmeleon formicarius',
    name: { fi: 'Aitomuurahaiskorento', sv: 'Myrlejonslända', en: 'Antlion' },
    fact: {
      fi: 'Toukka kaivaa hiekkaan suppilon ja odottaa sen pohjalla, että muurahainen liukuu sisään. Aikuinen muistuttaa korentoa.',
      sv: 'Larven gräver en tratt i sanden och väntar på botten tills en myra glider ner. Den vuxna liknar en trollslända.',
      en: 'The larva digs a funnel in sand and waits at the bottom for an ant to slide in. The adult looks like a dragonfly.',
    },
    photo: {
      file: 'images/antlion.webp',
      credit: 'Gower, CC BY-SA 4.0',
      source: 'File:Myrmeleon formicarius Bytom.jpg',
    },
  },
  {
    id: 'black-swallowtail',
    latin: 'Papilio polyxenes',
    kind: 'butterfly',
    name: { fi: 'Mustaritariperhonen (tarkistettavana)', sv: 'Svart makaonfjäril (under granskning)', en: 'Black swallowtail' },
    fact: {
      fi: 'Musta ritariperhonen, jonka siivissä on keltaisia täplärivejä ja sinistä. Toukat syövät porkkanan ja tillin lehtiä.',
      sv: 'En svart makaonfjäril med rader av gula prickar och blått på vingarna. Larverna äter morots- och dillblad.',
      en: 'A black swallowtail with rows of yellow spots and blue on its wings. Its caterpillars eat carrot and dill leaves.',
    },
    photo: {
      file: 'images/black-swallowtail.webp',
      credit: 'Kenneth Dwain Harrelson at en.wikipedia, CC BY-SA 3.0',
      source: 'File:Pristine Black Swallowtail.jpg',
    },
  },
  {
    id: 'giant-swallowtail',
    latin: 'Papilio cresphontes',
    kind: 'butterfly',
    name: { fi: 'Jättiritariperhonen (tarkistettavana)', sv: 'Jättemakaonfjäril (under granskning)', en: 'Giant swallowtail' },
    fact: {
      fi: 'Pohjois-Amerikan suurin perhonen, musta ja keltainen. Toukka näyttää linnun ulosteelta.',
      sv: 'Nordamerikas största fjäril, svart och gul. Larven ser ut som fågelspillning.',
      en: 'North America\'s largest butterfly, black and yellow. Its caterpillar looks like a bird dropping.',
    },
    photo: {
      file: 'images/giant-swallowtail.webp',
      credit: 'Cary Bass, CC BY-SA 3.0',
      source: 'File:Giant swallowtail.jpeg',
    },
  },
  {
    id: 'zebra-swallowtail',
    latin: 'Eurytides marcellus',
    kind: 'butterfly',
    name: { fi: 'Seepraritariperhonen (tarkistettavana)', sv: 'Zebramakaonfjäril (under granskning)', en: 'Zebra swallowtail' },
    fact: {
      fi: 'Mustavalkoraitainen ritariperhonen, jolla on pitkät pyrstöt takasiivissä.',
      sv: 'En svartvitrandig makaonfjäril med långa stjärtspröt på bakvingarna.',
      en: 'A black-and-white striped swallowtail with long tails on its hindwings.',
    },
    photo: {
      file: 'images/zebra-swallowtail.webp',
      credit: 'Megan McCarty, CC BY 3.0',
      source: 'File:Zebra Swallowtail, Megan McCarty69.jpg',
    },
  },
  {
    id: 'viceroy',
    latin: 'Limenitis archippus',
    kind: 'butterfly',
    name: { fi: 'Varakuningas (tarkistettavana)', sv: 'Vicekung (under granskning)', en: 'Viceroy' },
    fact: {
      fi: 'Oranssi ja musta perhonen, joka näyttää monarkkiperhoselta. Takasiipien poikki kulkee musta juova, jota monarkilla ei ole.',
      sv: 'En orange och svart fjäril som liknar monarkfjärilen. Ett svart band går tvärs över bakvingarna, vilket monarken saknar.',
      en: 'An orange-and-black butterfly that looks like the monarch. A black line crosses its hindwings, which the monarch lacks.',
    },
    photo: {
      file: 'images/viceroy.webp',
      credit: 'Judy Gallagher, CC BY 2.0',
      source: 'File:Viceroy - Limenitis archippus, Julie Metz Wetlands, Woodbridge, Virginia.jpg',
    },
  },
  {
    id: 'io-moth',
    latin: 'Automeris io',
    kind: 'butterfly',
    name: { fi: 'Iokehrääjä (tarkistettavana)', sv: 'Iospinnare (under granskning)', en: 'Io moth' },
    fact: {
      fi: 'Keltainen yöperhonen, jonka takasiivissä on suuret silmätäplät. Toukan piikit polttavat kuin nokkonen.',
      sv: 'En gul nattfjäril med stora ögonfläckar på bakvingarna. Larvens taggar bränns som nässlor.',
      en: 'A yellow moth with large eyespots on its hindwings. Its caterpillar\'s spines sting like nettles.',
    },
    photo: {
      file: 'images/io-moth.webp',
      credit: 'Patrick Coin (Patrick Coin), CC BY-SA 2.5',
      source: 'File:Automeris ioFMPCCA20040704-2974B1.jpg',
    },
  },
  {
    id: 'rosy-maple-moth',
    latin: 'Dryocampa rubicunda',
    kind: 'butterfly',
    name: { fi: 'Ruusuvaahterakehrääjä (tarkistettavana)', sv: 'Rosa lönnspinnare (under granskning)', en: 'Rosy maple moth' },
    fact: {
      fi: 'Pörröinen pieni yöperhonen, joka on vaaleanpunainen ja keltainen kuin karkki. Toukat syövät vaahteran lehtiä.',
      sv: 'En luden liten nattfjäril som är rosa och gul som godis. Larverna äter lönnblad.',
      en: 'A fluffy little moth that is pink and yellow like candy. Its caterpillars eat maple leaves.',
    },
    photo: {
      file: 'images/rosy-maple-moth.webp',
      credit: 'Svdmolen, CC BY-SA 3.0',
      source: 'File:Rosy Maple Moth.png',
    },
  },
  {
    id: 'carolina-mantis',
    latin: 'Stagmomantis carolina',
    name: { fi: 'Karolinanrukoilijasirkka (tarkistettavana)', sv: 'Karolinabönsyrsa (under granskning)', en: 'Carolina mantis' },
    fact: {
      fi: 'Harmaa tai vihreä rukoilijasirkka, joka odottaa saalista liikkumatta etujalat koukussa.',
      sv: 'En grå eller grön bönsyrsa som väntar orörligt på byten med frambenen böjda.',
      en: 'A grey or green praying mantis that waits motionless for prey with its front legs folded.',
    },
    photo: {
      file: 'images/carolina-mantis.webp',
      credit: 'Kaldari, public domain',
      source: 'File:Stagmomantis carolina Kaldari 05 cropped.jpg',
    },
  },
  {
    id: 'eastern-lubber-grasshopper',
    latin: 'Romalea microptera',
    name: { fi: 'Idänkömpelösirkka (tarkistettavana)', sv: 'Östlig lubbergräshoppa (under granskning)', en: 'Eastern lubber grasshopper' },
    fact: {
      fi: 'Iso, kömpelö ja huonosti lentävä heinäsirkka, joka on keltainen, musta ja punainen. Uhattuna se sihisee ja vaahtoaa.',
      sv: 'En stor, klumpig gräshoppa som flyger dåligt, gul, svart och röd. När den hotas väser den och löddrar.',
      en: 'A big, clumsy grasshopper that flies poorly, coloured yellow, black and red. When threatened it hisses and froths.',
    },
    photo: {
      file: 'images/eastern-lubber-grasshopper.webp',
      credit: 'Doug Janson (birdphotos.com), CC BY 3.0',
      source: 'File:Two eastern Lubber grasshopers (Romalea microptera), mating.jpg',
    },
  },
  {
    id: 'ebony-jewelwing',
    latin: 'Calopteryx maculata',
    kind: 'dragonfly',
    name: { fi: 'Mustaneidonkorento (tarkistettavana)', sv: 'Ebenholtsjungfruslända (under granskning)', en: 'Ebony jewelwing' },
    fact: {
      fi: 'Neidonkorento, jolla on mustat siivet ja metallinvihreä ruumis. Lepattaa varjoisten purojen varsilla.',
      sv: 'En jungfruslända med svarta vingar och metallgrön kropp. Fladdrar längs skuggiga bäckar.',
      en: 'A damselfly with black wings and a metallic green body. It flutters along shady streams.',
    },
    photo: {
      file: 'images/ebony-jewelwing.webp',
      credit: 'Greg5030, CC BY 2.5',
      source: 'File:Jewelwing.jpg',
    },
  },
  {
    id: 'red-imported-fire-ant',
    latin: 'Solenopsis invicta',
    name: { fi: 'Tulimuurahainen', sv: 'Röd eldmyra', en: 'Red imported fire ant' },
    fact: {
      fi: 'Punaruskea muurahainen, jonka pisto polttaa kuin tuli. Tulvan tullen pesän muurahaiset kelluvat lauttana.',
      sv: 'En rödbrun myra vars stick bränns som eld. Vid översvämning flyter boets myror som en flotte.',
      en: 'A red-brown ant whose sting burns like fire. In a flood the whole colony floats together as a raft.',
    },
    photo: {
      file: 'images/red-imported-fire-ant.webp',
      credit: 'Saperaud~commonswiki, public domain',
      source: 'File:Fire ants02.jpg',
    },
  },
  {
    id: 'richmond-birdwing',
    latin: 'Ornithoptera richmondia',
    kind: 'butterfly',
    name: { fi: 'Richmondinlintusiipi (tarkistettavana)', sv: 'Richmondfågelvinge (under granskning)', en: 'Richmond birdwing' },
    fact: {
      fi: 'Suuri lintusiipiperhonen, jonka koiras on mustan ja smaragdinvihreän kirjava. Toukat syövät vain yhtä köynnöslajia.',
      sv: 'En stor fågelvingefjäril där hanen är svart och smaragdgrön. Larverna äter bara en enda klätterväxt.',
      en: 'A large birdwing butterfly; the male is black and emerald green. Its caterpillars eat only one kind of vine.',
    },
    photo: {
      file: 'images/richmond-birdwing.webp',
      credit: 'Dr Don Sands, CSIRO, CC BY 3.0',
      source: 'File:CSIRO ScienceImage 11322 Richmond Birdwing butterfly.jpg',
    },
  },
  {
    id: 'common-crow-butterfly',
    latin: 'Euploea core',
    kind: 'butterfly',
    name: { fi: 'Varisperhonen (tarkistettavana)', sv: 'Kråkfjäril (under granskning)', en: 'Common crow butterfly' },
    fact: {
      fi: 'Ruskeanmusta perhonen, jonka siipien reunoissa on valkoisia täpliä. Myrkyllinen linnuille, kuten monarkkikin.',
      sv: 'En brunsvart fjäril med vita prickar längs vingkanterna. Giftig för fåglar, precis som monarken.',
      en: 'A dark brown butterfly with white spots along its wing edges. Like the monarch, it is poisonous to birds.',
    },
    photo: {
      file: 'images/common-crow-butterfly.webp',
      credit: 'Jeevan Jose, Kerala, India, CC BY-SA 4.0',
      source: 'File:Euploea core by kadavoor.jpg',
    },
  },
  {
    id: 'bogong-moth',
    latin: 'Agrotis infusa',
    kind: 'butterfly',
    name: { fi: 'Bogongyökkönen (tarkistettavana)', sv: 'Bogongfly (under granskning)', en: 'Bogong moth' },
    fact: {
      fi: 'Ruskea yöperhonen, joka muuttaa miljoonina Australian Alpeille kesäksi ja suunnistaa tähtien avulla.',
      sv: 'En brun nattfjäril som flyttar i miljoner till de australiska Alperna över sommaren och navigerar efter stjärnorna.',
      en: 'A brown moth that migrates in millions to the Australian Alps for the summer, steering by the stars.',
    },
    photo: {
      file: 'images/bogong-moth.webp',
      credit: 'Donald Hobern from Canberra, Australia, CC BY 2.0',
      source: 'File:Agrotis infusa.jpg',
    },
  },
  {
    id: 'giant-burrowing-cockroach',
    latin: 'Macropanesthia rhinoceros',
    name: { fi: 'Jättikaivajatorakka (tarkistettavana)', sv: 'Jättegrävkackerlacka (under granskning)', en: 'Giant burrowing cockroach' },
    fact: {
      fi: 'Maailman painavin torakka, joka voi elää kymmenen vuotta. Kaivaa maahan metrin syvyisen kolon ja syö kuolleita lehtiä.',
      sv: 'Världens tyngsta kackerlacka, som kan bli tio år. Gräver en meterdjup håla och äter döda löv.',
      en: 'The heaviest cockroach in the world; it can live ten years. It digs a burrow a metre deep and eats dead leaves.',
    },
    photo: {
      file: 'images/giant-burrowing-cockroach.webp',
      credit: 'Urasimaru, CC BY-SA 2.0',
      source: 'File:Macropanesthia rhinoceros in captivity.jpg',
    },
  },
  {
    id: 'red-bull-ant',
    latin: 'Myrmecia gulosa',
    name: { fi: 'Punahärkämuurahainen (tarkistettavana)', sv: 'Röd bulldoggsmyra (under granskning)', en: 'Red bull ant' },
    fact: {
      fi: 'Iso punamusta muurahainen, jolla on pitkät hampaiset leuat ja kipeä pisto. Hyppää ja näkee hyvin.',
      sv: 'En stor rödsvart myra med långa tandade käkar och smärtsamt stick. Hoppar och ser bra.',
      en: 'A large red-and-black ant with long toothed jaws and a painful sting. It can jump and has good eyesight.',
    },
    photo: {
      file: 'images/red-bull-ant.webp',
      credit: 'Philipp Hoenle, CC0',
      source: 'File:Myrmecia gulosa 332925658.jpg',
    },
  },
  {
    id: 'giant-rainforest-mantis',
    latin: 'Hierodula majuscula',
    name: { fi: 'Sademetsänrukoilijasirkka (tarkistettavana)', sv: 'Regnskogsbönsyrsa (under granskning)', en: 'Giant rainforest mantis' },
    fact: {
      fi: 'Iso vihreä rukoilijasirkka, joka saalistaa hyönteisiä ja joskus jopa pieniä liskoja.',
      sv: 'En stor grön bönsyrsa som fångar insekter och ibland till och med små ödlor.',
      en: 'A large green praying mantis that catches insects and sometimes even small lizards.',
    },
    photo: {
      file: 'images/giant-rainforest-mantis.webp',
      credit: 'Donald Hobern, CC BY 2.0',
      source: 'File:Hierodula majuscula.jpg',
    },
  },
  {
    id: 'siamese-rhinoceros-beetle',
    latin: 'Xylotrupes ulysses',
    kind: 'beetle',
    name: { fi: 'Haarasarvikuoriainen (tarkistettavana)', sv: 'Siamesisk noshörningsbagge (under granskning)', en: 'Siamese rhinoceros beetle' },
    fact: {
      fi: 'Iso, kiiltävä ruskea kuoriainen. Koiraalla on haarautuvat sarvet, joilla se kampeaa kilpailijat oksalta.',
      sv: 'En stor, glänsande brun skalbagge. Hanen har grenade horn som den bänder ner rivaler från grenen med.',
      en: 'A large, shiny brown beetle. The male has forked horns that it uses to lever rivals off a branch.',
    },
    photo: {
      file: 'images/siamese-rhinoceros-beetle.webp',
      credit: 'Quartl, CC BY-SA 3.0',
      source: 'File:Rhinoceros Beetle Top.JPG',
    },
  },
  {
    id: 'giant-woodwasp',
    latin: 'Urocerus gigas',
    kind: 'bee',
    name: { fi: 'Jättipuupistiäinen', sv: 'Stor hornstekel', en: 'Giant woodwasp' },
    fact: {
      fi: 'Iso keltamusta pistiäinen, joka näyttää pelottavalta mutta ei pistä. Naaras munii pitkällä munanasettimellaan havupuun runkoon.',
      sv: 'En stor gul och svart stekel som ser skrämmande ut men inte sticks. Honan lägger ägg i barrträd med sitt långa äggrör.',
      en: 'A large yellow-and-black wasp that looks scary but does not sting. The female lays eggs in conifer wood with her long ovipositor.',
    },
    photo: {
      file: 'images/giant-woodwasp.webp',
      credit: 'Holger Gröschl, CC BY-SA 2.0 de',
      source: 'File:Urocerus gigas5.jpg',
    },
  },
  {
    id: 'emperor-dragonfly',
    latin: 'Anax imperator',
    kind: 'dragonfly',
    name: { fi: 'Keisarikorento', sv: 'Kejsartrollslända', en: 'Emperor dragonfly' },
    fact: {
      fi: 'Suuri sininen ja vihreä korento, joka partioi lampien yllä. Syö saaliinsa usein lennosta.',
      sv: 'En stor blå och grön trollslända som patrullerar över dammar. Äter ofta sitt byte i flykten.',
      en: 'A large blue-and-green dragonfly that patrols over ponds. It often eats its prey in flight.',
    },
    photo: {
      file: 'images/emperor-dragonfly.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Emperor dragonfly (Anax imperator) female.JPG',
    },
  },
  {
    id: 'garden-bumblebee',
    latin: 'Bombus hortorum',
    kind: 'bee',
    name: { fi: 'Tarhakimalainen', sv: 'Trädgårdshumla', en: 'Garden bumblebee' },
    fact: {
      fi: 'Keltaraitainen kimalainen, jolla on valkoinen pyrstö ja hyvin pitkä kieli. Imee mettä syvistä kukista.',
      sv: 'En gulrandig humla med vit bakända och mycket lång tunga. Suger nektar ur djupa blommor.',
      en: 'A yellow-banded bumblebee with a white tail and a very long tongue. It drinks nectar from deep flowers.',
    },
    photo: {
      file: 'images/garden-bumblebee.webp',
      credit: 'Magadan, CC BY-SA 3.0',
      source: 'File:Tuinhommel Koningin op braam closeup.jpg',
    },
  },
  {
    id: 'small-pearl-bordered-fritillary',
    latin: 'Boloria selene',
    kind: 'butterfly',
    name: { fi: 'Niittyhopeatäplä', sv: 'Brunfläckig pärlemorfjäril', en: 'Small pearl-bordered fritillary' },
    fact: {
      fi: 'Oranssi, mustatäpläinen perhonen, jonka takasiipien alapinnalla on hopeisia täpliä. Lentää kosteilla niityillä.',
      sv: 'En orange, svartfläckig fjäril med silverfläckar på bakvingarnas undersida. Flyger på fuktiga ängar.',
      en: 'An orange, black-spotted butterfly with silver spots under its hindwings. It flies over damp meadows.',
    },
    photo: {
      file: 'images/small-pearl-bordered-fritillary.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Small pearl-bordered fritillary (Boloria selene) female Obrovisko.jpg',
    },
  },
  {
    id: 'large-skipper',
    latin: 'Ochlodes sylvanus',
    kind: 'butterfly',
    name: { fi: 'Piippopaksupää', sv: 'Ängssmygare', en: 'Large skipper' },
    fact: {
      fi: 'Pieni oranssinruskea perhonen, joka pitää levossa siipiään puoliksi auki kuin hävittäjä.',
      sv: 'En liten orangebrun fjäril som i vila håller vingarna halvöppna som ett jaktplan.',
      en: 'A small orange-brown butterfly that rests with its wings half open like a fighter jet.',
    },
    photo: {
      file: 'images/large-skipper.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Hesperiidae - Ochlodes sylvanus - female.JPG',
    },
  },
  {
    id: 'magpie-moth',
    latin: 'Abraxas grossulariata',
    kind: 'butterfly',
    name: { fi: 'Karviaismittari', sv: 'Krusbärsmätare', en: 'Magpie moth' },
    fact: {
      fi: 'Valkoinen yöperhonen, jossa on mustia täpliä ja keltaiset juovat. Toukka syö karviaisen lehtiä.',
      sv: 'En vit nattfjäril med svarta prickar och gula band. Larven äter krusbärsblad.',
      en: 'A white moth with black spots and yellow bands. Its caterpillar eats gooseberry leaves.',
    },
    photo: {
      file: 'images/magpie-moth.webp',
      credit: 'Tbc, public domain',
      source: 'File:Abraxas grossulariata orkney.jpg',
    },
  },
  {
    id: 'common-sexton-beetle',
    latin: 'Nicrophorus vespillo',
    kind: 'beetle',
    name: { fi: 'Turkkilo', sv: 'Krumbent dödgrävare', en: 'Common sexton beetle' },
    fact: {
      fi: 'Musta kuoriainen, jolla on oranssit poikkivyöt. Hautaa pieniä raatoja ruoaksi toukilleen.',
      sv: 'En svart skalbagge med orange tvärband. Gräver ner små kadaver som mat åt sina larver.',
      en: 'A black beetle with orange bands. It buries small dead animals as food for its larvae.',
    },
    photo: {
      file: 'images/common-sexton-beetle.webp',
      credit: 'Tlusťa, public domain',
      source: 'File:Nicrophorus vespillo 2.jpg',
    },
  },
  {
    id: 'wasp-beetle',
    latin: 'Clytus arietis',
    kind: 'beetle',
    name: { fi: 'Aitojäärä', sv: 'Lövgetingbock', en: 'Wasp beetle' },
    fact: {
      fi: 'Musta ja keltaraitainen jäärä, joka näyttää ja liikkuu kuin ampiainen mutta on vaaraton.',
      sv: 'En svart- och gulrandig långhorning som ser ut och rör sig som en geting men är ofarlig.',
      en: 'A black-and-yellow striped longhorn beetle that looks and moves like a wasp but is harmless.',
    },
    photo: {
      file: 'images/wasp-beetle.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:Clyte bélier - MHNT - Vue dorsale.jpg',
    },
  },
  {
    id: 'violet-ground-beetle',
    latin: 'Carabus violaceus',
    kind: 'beetle',
    name: { fi: 'Sinikiitäjäinen', sv: 'Violett jordlöpare', en: 'Violet ground beetle' },
    fact: {
      fi: 'Iso musta maakiitäjäinen, jonka reunat hohtavat violetteina. Saalistaa öisin etanoita ja hyönteisiä.',
      sv: 'En stor svart jordlöpare med violettskimrande kanter. Jagar sniglar och insekter på natten.',
      en: 'A large black ground beetle with violet-shining edges. It hunts slugs and insects at night.',
    },
    photo: {
      file: 'images/violet-ground-beetle.webp',
      credit: 'Dixi~commonswiki, CC BY-SA 3.0',
      source: 'File:Biegacz fioletowy Carabus violaceus 1.jpg',
    },
  },
  {
    id: 'green-tiger-beetle',
    latin: 'Cicindela campestris',
    kind: 'beetle',
    name: { fi: 'Kenttäkiitäjäinen', sv: 'Grön sandjägare', en: 'Green tiger beetle' },
    fact: {
      fi: 'Metallinvihreä kuoriainen, jolla on valkoisia täpliä. Juoksee hiekalla erittäin nopeasti.',
      sv: 'En metallgrön skalbagge med vita prickar. Springer mycket snabbt på sanden.',
      en: 'A metallic green beetle with white spots. It runs very fast over sand.',
    },
    photo: {
      file: 'images/green-tiger-beetle.webp',
      credit: 'Adrian Tync, CC BY-SA 4.0',
      source: 'File:Cicindela campestris Bytom.jpg',
    },
  },
  {
    id: 'common-drone-fly',
    latin: 'Eristalis tenax',
    name: { fi: 'Kuhnurikärpänen', sv: 'Storslamfluga', en: 'Common drone fly' },
    fact: {
      fi: 'Kukkakärpänen, joka näyttää mehiläiskuhnurilta. Toukka elää mudassa ja hengittää pitkän putken kautta.',
      sv: 'En blomfluga som liknar en drönare av honungsbiet. Larven lever i slam och andas genom ett långt rör.',
      en: 'A hoverfly that looks like a male honey bee. Its larva lives in mud and breathes through a long tube.',
    },
    photo: {
      file: 'images/common-drone-fly.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Éristale gluante (Eristalis tenax) - Ver à queue de rat.jpg',
    },
  },
  {
    id: 'black-darter',
    latin: 'Sympetrum danae',
    kind: 'dragonfly',
    name: { fi: 'Tummasyyskorento', sv: 'Svart ängstrollslända', en: 'Black darter' },
    fact: {
      fi: 'Pieni sudenkorento, jonka koiras on syksyllä lähes kokonaan musta. Viihtyy suolammilla.',
      sv: 'En liten trollslända där hanen är nästan helt svart på hösten. Trivs vid myrgölar.',
      en: 'A small dragonfly; by autumn the male is almost entirely black. It likes bog pools.',
    },
    photo: {
      file: 'images/black-darter.webp',
      credit: 'Loz (L. B. Tettenborn), CC BY-SA 3.0',
      source: 'File:Sympetrum danae 3(loz).jpg',
    },
  },
  {
    id: 'azure-damselfly',
    latin: 'Coenagrion puella',
    kind: 'dragonfly',
    name: { fi: 'Eteläntytönkorento', sv: 'Ljus U-flickslända', en: 'Azure damselfly' },
    fact: {
      fi: 'Hento sininen ja musta neidonkorento, jonka toisessa takaruumiin jaokkeessa on U-kuvio.',
      sv: 'En spröd blå och svart flickslända med ett U-mönster på bakkroppen.',
      en: 'A delicate blue-and-black damselfly with a U-shaped mark near the base of its abdomen.',
    },
    photo: {
      file: 'images/azure-damselfly.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Coenagrion puella LC0315.jpg',
    },
  },
  {
    id: 'large-red-damselfly',
    latin: 'Pyrrhosoma nymphula',
    kind: 'dragonfly',
    name: { fi: 'Punatytönkorento', sv: 'Röd flickslända', en: 'Large red damselfly' },
    fact: {
      fi: 'Punainen ja musta hento korento, joka on keväällä ensimmäisiä lentäviä korentoja.',
      sv: 'En röd och svart spröd flickslända som är bland de första som flyger på våren.',
      en: 'A red-and-black damselfly, among the first to fly in spring.',
    },
    photo: {
      file: 'images/large-red-damselfly.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Large red damselfly (Pyrrhosoma nymphula) female form typica.jpg',
    },
  },
  {
    id: 'green-drake-mayfly',
    latin: 'Ephemera danica',
    name: { fi: 'Tanskansurviainen', sv: 'Åsandslända', en: 'Green drake mayfly' },
    fact: {
      fi: 'Iso päivänkorento, jolla on kolme pitkää pyrstölankaa. Aikuinen elää vain päivän tai pari.',
      sv: 'En stor dagslända med tre långa stjärttrådar. Den vuxna lever bara en dag eller två.',
      en: 'A large mayfly with three long tail filaments. The adult lives only a day or two.',
    },
    photo: {
      file: 'images/green-drake-mayfly.webp',
      credit: 'Jeffdelonge, CC BY-SA 3.0',
      source: 'File:Ephemera danica01.jpg',
    },
  },
  {
    id: 'common-scorpionfly',
    latin: 'Panorpa communis',
    name: { fi: 'Vyöskorpionikorento', sv: 'Vanlig skorpionslända', en: 'Common scorpionfly' },
    fact: {
      fi: 'Koiraan takaruumiin pää kaartuu ylös kuin skorpionilla, mutta se on vaaraton. Syö kuolleita hyönteisiä.',
      sv: 'Hanens bakkropp böjer sig upp som hos en skorpion, men den är ofarlig. Äter döda insekter.',
      en: 'The male\'s tail curls up like a scorpion\'s, but it is harmless. It eats dead insects.',
    },
    photo: {
      file: 'images/common-scorpionfly.webp',
      credit: 'Mikkel Houmøller (Lostmonkey), CC BY-SA 4.0',
      source: 'File:Scorpion fly.jpg',
    },
  },
  {
    id: 'common-green-lacewing',
    latin: 'Chrysoperla carnea',
    name: { fi: 'Pihaharsokorento', sv: 'Guldögonslända (under granskning)', en: 'Common green lacewing' },
    fact: {
      fi: 'Vaaleanvihreä hyönteinen, jolla on läpikuultavat verkkosiivet ja kultaiset silmät. Toukat syövät kirvoja.',
      sv: 'En ljusgrön insekt med genomskinliga nätvingar och gyllene ögon. Larverna äter bladlöss.',
      en: 'A pale green insect with see-through, net-veined wings and golden eyes. Its larvae eat aphids.',
    },
    photo: {
      file: 'images/common-green-lacewing.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:(MHNT) Chrysoperla carnea - dorsal view.jpg',
    },
  },
  {
    id: 'pipevine-swallowtail',
    latin: 'Battus philenor',
    kind: 'butterfly',
    name: { fi: 'Piippuköynnösritari (tarkistettavana)', sv: 'Piprankamakaon (under granskning)', en: 'Pipevine swallowtail' },
    fact: {
      fi: 'Musta ritariperhonen, jonka takasiivet hohtavat metallinsinisinä. Toukista tulee myrkyllisiä ravintokasvista.',
      sv: 'En svart makaonfjäril vars bakvingar skimrar metallblått. Larverna blir giftiga av sin värdväxt.',
      en: 'A black swallowtail whose hindwings shine metallic blue. Its caterpillars become poisonous from their food plant.',
    },
    photo: {
      file: 'images/pipevine-swallowtail.webp',
      credit: 'Rhododendrites, CC BY-SA 4.0',
      source: 'File:Pipevine swallowtail (72226).jpg',
    },
  },
  {
    id: 'red-spotted-purple',
    latin: 'Limenitis arthemis',
    kind: 'butterfly',
    name: { fi: 'Punatäpläpurppuraperhonen (tarkistettavana)', sv: 'Rödprickig purpurfjäril (under granskning)', en: 'Red-spotted purple' },
    fact: {
      fi: 'Musta perhonen, jonka takasiivet hohtavat sinisinä. Matkii myrkyllistä piippuköynnösritaria.',
      sv: 'En svart fjäril vars bakvingar skimrar blått. Härmar den giftiga piprankamakaonen.',
      en: 'A black butterfly with shimmering blue hindwings. It mimics the poisonous pipevine swallowtail.',
    },
    photo: {
      file: 'images/red-spotted-purple.webp',
      credit: 'Susan Blayney, CC BY 4.0',
      source: 'File:Limenitis arthemis astyanax 718710203.jpg',
    },
  },
  {
    id: 'gulf-fritillary',
    latin: 'Dione vanillae',
    kind: 'butterfly',
    name: { fi: 'Passiohopeatäplä (tarkistettavana)', sv: 'Passionsfjäril (under granskning)', en: 'Gulf fritillary' },
    fact: {
      fi: 'Kirkkaan oranssi perhonen, jonka siipien alapinnalla on hopeisia täpliä. Toukat syövät passiokukkaa.',
      sv: 'En klart orange fjäril med silverfläckar på vingarnas undersida. Larverna äter passionsblomma.',
      en: 'A bright orange butterfly with silver spots under its wings. Its caterpillars eat passion flower.',
    },
    photo: {
      file: 'images/gulf-fritillary.webp',
      credit: 'iNaturalist.org (Dennis Vollmar), CC BY 4.0',
      source: 'File:Dione vanillae (Linnaeus, 1758) 5938432746.jpg',
    },
  },
  {
    id: 'great-spangled-fritillary',
    latin: 'Speyeria cybele',
    kind: 'butterfly',
    name: { fi: 'Isohopeatäplä (tarkistettavana)', sv: 'Stor pärlemorfjäril (under granskning)', en: 'Great spangled fritillary' },
    fact: {
      fi: 'Iso oranssi, mustatäpläinen perhonen, joka käy usein maitohorsman kukilla.',
      sv: 'En stor orange, svartfläckig fjäril som ofta besöker sidenörtens blommor.',
      en: 'A large orange, black-spotted butterfly that often visits milkweed flowers.',
    },
    photo: {
      file: 'images/great-spangled-fritillary.webp',
      credit: 'David Ratledge, CC BY 4.0',
      source: 'File:Great spangled fritillary (Speyeria cybele) in Cades Cove, GSMNP, TN.jpg',
    },
  },
  {
    id: 'polyphemus-moth',
    latin: 'Antheraea polyphemus',
    kind: 'butterfly',
    name: { fi: 'Polyfemoskehrääjä (tarkistettavana)', sv: 'Polyfemusspinnare (under granskning)', en: 'Polyphemus moth' },
    fact: {
      fi: 'Iso ruskea yöperhonen, jonka takasiivissä on suuret silmätäplät kuin kyklooppi Polyfemoksella.',
      sv: 'En stor brun nattfjäril med stora ögonfläckar på bakvingarna, som cyklopen Polyfemos.',
      en: 'A large brown moth with big eyespots on its hindwings, named after the Cyclops Polyphemus.',
    },
    photo: {
      file: 'images/polyphemus-moth.webp',
      credit: 'Stephen Lody (Kadoka1), CC BY-SA 3.0',
      source: 'File:Polyphemus Moth Antheraea polyphemus.JPG',
    },
  },
  {
    id: 'common-green-darner',
    latin: 'Anax junius',
    kind: 'dragonfly',
    name: { fi: 'Vihreätaskukorento (tarkistettavana)', sv: 'Grön mosaiktrollslända (under granskning)', en: 'Common green darner' },
    fact: {
      fi: 'Iso sudenkorento, jolla on vihreä rintakehä ja sininen takaruumis. Muuttaa syksyllä etelään kuin linnut.',
      sv: 'En stor trollslända med grön mellankropp och blå bakkropp. Flyttar söderut på hösten som fåglarna.',
      en: 'A large dragonfly with a green thorax and a blue abdomen. It migrates south in autumn like birds.',
    },
    photo: {
      file: 'images/common-green-darner.webp',
      credit: 'Chuck Evans Mcevan, CC BY-SA 3.0',
      source: 'File:Dragonfly Common Green Darner Female Anax junius 2010-04-18.jpg',
    },
  },
  {
    id: 'eastern-carpenter-bee',
    latin: 'Xylocopa virginica',
    kind: 'bee',
    name: { fi: 'Idänpuusepänmehiläinen (tarkistettavana)', sv: 'Östligt snickarbi (under granskning)', en: 'Eastern carpenter bee' },
    fact: {
      fi: 'Iso, kimalaisen näköinen mehiläinen, jolla on kiiltävä musta takaruumis. Kaivaa pesäkäytäviä puuhun.',
      sv: 'Ett stort humlelikt bi med glänsande svart bakkropp. Borrar bogångar i trä.',
      en: 'A large, bumblebee-like bee with a shiny black abdomen. It bores nest tunnels in wood.',
    },
    photo: {
      file: 'images/eastern-carpenter-bee.webp',
      credit: 'Daniel Schwen, CC BY-SA 4.0',
      source: 'File:Carpenter bee.jpg',
    },
  },
  {
    id: 'large-milkweed-bug',
    latin: 'Oncopeltus fasciatus',
    name: { fi: 'Silkkiyrttilude (tarkistettavana)', sv: 'Sidenörtsskinnbagge (under granskning)', en: 'Large milkweed bug' },
    fact: {
      fi: 'Oranssi ja musta lude, joka imee silkkiyrtin siemeniä. Kasvin myrkky tekee siitä pahanmakuisen.',
      sv: 'En orange och svart skinnbagge som suger på sidenörtens frön. Växtens gift gör den osmaklig.',
      en: 'An orange-and-black bug that feeds on milkweed seeds. The plant\'s poison makes it taste bad.',
    },
    photo: {
      file: 'images/large-milkweed-bug.webp',
      credit: 'Rhododendrites, CC BY-SA 4.0',
      source: 'File:Large milkweed bug (23188).jpg',
    },
  },
  {
    id: 'six-spotted-tiger-beetle',
    latin: 'Cicindela sexguttata',
    kind: 'beetle',
    name: { fi: 'Kuusipistekiitäjäinen (tarkistettavana)', sv: 'Sexprickig sandjägare (under granskning)', en: 'Six-spotted tiger beetle' },
    fact: {
      fi: 'Loistavan smaragdinvihreä kuoriainen, jolla on yleensä kuusi valkoista täplää. Juoksee nopeasti metsäpoluilla.',
      sv: 'En lysande smaragdgrön skalbagge med oftast sex vita prickar. Springer snabbt på skogsstigar.',
      en: 'A brilliant emerald-green beetle, usually with six white spots. It runs fast along woodland paths.',
    },
    photo: {
      file: 'images/six-spotted-tiger-beetle.webp',
      credit: 'TheAlphaWolf, CC BY-SA 3.0',
      source: 'File:Six-spotted tiger beetle.JPG',
    },
  },
  {
    id: 'japanese-beetle',
    latin: 'Popillia japonica',
    kind: 'beetle',
    name: { fi: 'Japaninkuoriainen (tarkistettavana)', sv: 'Japansk skalbagge (under granskning)', en: 'Japanese beetle' },
    fact: {
      fi: 'Metallinvihreä kuoriainen, jolla on kuparinväriset peitinsiivet. Tulokaslaji, joka syö puutarhakasveja.',
      sv: 'En metallgrön skalbagge med kopparfärgade täckvingar. En invasiv art som äter trädgårdsväxter.',
      en: 'A metallic green beetle with copper-coloured wing cases. An invasive species that eats garden plants.',
    },
    photo: {
      file: 'images/japanese-beetle.webp',
      credit: 'Bruce Marlin, CC BY 3.0',
      source: 'File:Popillia japonica.jpg',
    },
  },
  {
    id: 'common-brown',
    latin: 'Heteronympha merope',
    kind: 'butterfly',
    name: { fi: 'Australianruskopapurikko (tarkistettavana)', sv: 'Australisk gräsfjäril (under granskning)', en: 'Common brown' },
    fact: {
      fi: 'Oranssinruskea perhonen, jonka siivissä on silmätäpliä. Yleinen Kaakkois-Australian metsissä.',
      sv: 'En orangebrun fjäril med ögonfläckar på vingarna. Vanlig i skogar i sydöstra Australien.',
      en: 'An orange-brown butterfly with eyespots on its wings. Common in the woods of south-eastern Australia.',
    },
    photo: {
      file: 'images/common-brown.webp',
      credit: 'Yi-Kai Tea, CC BY-SA 4.0',
      source: 'File:Heteronympha merope 342201678.jpg',
    },
  },
  {
    id: 'graphic-flutterer',
    latin: 'Rhyothemis graphiptera',
    kind: 'dragonfly',
    name: { fi: 'Kirjolepattajakorento (tarkistettavana)', sv: 'Mönstrad fladdertrollslända (under granskning)', en: 'Graphic flutterer' },
    fact: {
      fi: 'Sudenkorento, jonka läpikuultavissa siivissä on keltaisia ja mustia laikkuja. Lepattaa kuin perhonen.',
      sv: 'En trollslända med gula och svarta fläckar på de genomskinliga vingarna. Fladdrar som en fjäril.',
      en: 'A dragonfly with yellow and black patches on its clear wings. It flutters like a butterfly.',
    },
    photo: {
      file: 'images/graphic-flutterer.webp',
      credit: 'Summerdrought, CC BY-SA 4.0',
      source: 'File:Rhyothemis graphiptera 0678.jpg',
    },
  },
  {
    id: 'peppermint-stick-insect',
    latin: 'Megacrania batesii',
    name: { fi: 'Minttusauvasirkka (tarkistettavana)', sv: 'Pepparmyntsspökskräcka (under granskning)', en: 'Peppermint stick insect' },
    fact: {
      fi: 'Kirkkaanvihreä sauvasirkka, joka ruiskuttaa uhattuna mintulta tuoksuvaa nestettä.',
      sv: 'En klargrön spökskräcka som sprutar en vätska som doftar mynta när den hotas.',
      en: 'A bright green stick insect that sprays a minty-smelling liquid when threatened.',
    },
    photo: {
      file: 'images/peppermint-stick-insect.webp',
      credit: 'Sarefo, CC BY-SA 3.0',
      source: 'File:Megacrania.batesii.1.jpg',
    },
  },
];
