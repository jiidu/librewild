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
  {
    id: 'black-veined-white',
    latin: 'Aporia crataegi',
    kind: 'butterfly',
    name: { fi: 'Pihlajaperhonen', sv: 'Hagtornsfjäril', en: 'Black-veined white' },
    fact: {
      fi: 'Suuri valkoinen perhonen, jonka siivissä on selvästi erottuvat mustat suonet.',
      sv: 'En stor vit fjäril med tydliga svarta ådror på vingarna.',
      en: 'A large white butterfly with clearly visible black veins on its wings.',
    },
    photo: {
      file: 'images/black-veined-white.webp',
      credit: 'Sven Damerow, CC BY-SA 4.0',
      source: 'File:Baumweißling auf Pusteblume Wittenberge-Rühstädter Elbniederung.jpg',
    },
  },
  {
    id: 'purple-hairstreak',
    latin: 'Favonius quercus',
    kind: 'butterfly',
    name: { fi: 'Tamminopsasiipi', sv: 'Eksnabbvinge', en: 'Purple hairstreak' },
    fact: {
      fi: 'Pieni perhonen, jonka siipien yläpinnalla on sinipunainen kiilto. Elää tammien latvuksissa.',
      sv: 'En liten fjäril med blålila glans på vingarnas ovansida. Lever i ekarnas kronor.',
      en: 'A small butterfly with a purple sheen on its upper wings. It lives in the crowns of oaks.',
    },
    photo: {
      file: 'images/purple-hairstreak.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Neozephyrus quercus (Purple hairstreak) male underside 2.jpg',
    },
  },
  {
    id: 'green-hairstreak',
    latin: 'Callophrys rubi',
    kind: 'butterfly',
    name: { fi: 'Kangasperhonen', sv: 'Grönsnabbvinge', en: 'Green hairstreak' },
    fact: {
      fi: 'Pieni perhonen, jonka siipien alapinta on kirkkaanvihreä. Istuu aina siivet kiinni.',
      sv: 'En liten fjäril med klargrön undersida på vingarna. Sitter alltid med vingarna hopslagna.',
      en: 'A small butterfly with bright green undersides to its wings. It always rests with its wings closed.',
    },
    photo: {
      file: 'images/green-hairstreak.webp',
      credit: 'Alvesgaspar, CC BY-SA 4.0',
      source: 'File:Callophrys May 2014-1a.jpg',
    },
  },
  {
    id: 'holly-blue',
    latin: 'Celastrina argiolus',
    kind: 'butterfly',
    name: { fi: 'Paatsamasinisiipi', sv: 'Tosteblåvinge', en: 'Holly blue' },
    fact: {
      fi: 'Taivaansininen perhonen, jonka siipien alapinta on vaaleansininen ja pienin mustin pistein koristeltu.',
      sv: 'En himmelsblå fjäril med ljusblå vingundersidor med små svarta prickar.',
      en: 'A sky-blue butterfly with pale blue undersides marked with small black dots.',
    },
    photo: {
      file: 'images/holly-blue.webp',
      credit: 'Charles J. Sharp, CC BY-SA 3.0',
      source: 'File:Holly blue butterfly (Celastrina argiolus) female.jpg',
    },
  },
  {
    id: 'speckled-wood',
    latin: 'Pararge aegeria',
    kind: 'butterfly',
    name: { fi: 'Täpläpapurikko', sv: 'Kvickgräsfjäril', en: 'Speckled wood' },
    fact: {
      fi: 'Ruskea perhonen, jolla on kellertäviä täpliä. Viihtyy metsien valolaikuissa.',
      sv: 'En brun fjäril med gulaktiga fläckar. Trivs i solfläckarna i skogen.',
      en: 'A brown butterfly with yellowish spots. It likes sunny patches in woods.',
    },
    photo: {
      file: 'images/speckled-wood.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Speckled wood (Pararge aegeria) female 3.jpg',
    },
  },
  {
    id: 'arran-brown',
    latin: 'Erebia ligea',
    kind: 'butterfly',
    name: { fi: 'Metsänokiperhonen', sv: 'Skogsgräsfjäril', en: 'Arran brown' },
    fact: {
      fi: 'Tummanruskea perhonen, jolla on punaoranssi nauha ja silmätäpliä. Takasiiven alla on valkoinen juova.',
      sv: 'En mörkbrun fjäril med rödorange band och ögonfläckar. Bakvingens undersida har ett vitt streck.',
      en: 'A dark brown butterfly with a red-orange band and eyespots. The underside of the hindwing has a white streak.',
    },
    photo: {
      file: 'images/arran-brown.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Arran brown (Erebia ligea) Piatra Craiului.jpg',
    },
  },
  {
    id: 'large-tortoiseshell',
    latin: 'Nymphalis polychloros',
    kind: 'butterfly',
    name: { fi: 'Kirsikkaperhonen', sv: 'Körsbärsfuks', en: 'Large tortoiseshell' },
    fact: {
      fi: 'Oranssi, mustatäpläinen perhonen, nokkosperhosta suurempi ja himmeämpi. Talvehtii aikuisena.',
      sv: 'En orange fjäril med svarta fläckar, större och mattare än nässelfjärilen. Övervintrar som vuxen.',
      en: 'An orange butterfly with black spots, larger and duller than the small tortoiseshell. It overwinters as an adult.',
    },
    photo: {
      file: 'images/large-tortoiseshell.webp',
      credit: 'Algirdas, CC BY-SA 3.0',
      source: 'File:Nymphalis polychloros.jpg',
    },
  },
  {
    id: 'queen-of-spain-fritillary',
    latin: 'Issoria lathonia',
    kind: 'butterfly',
    name: { fi: 'Helmihopeatäplä', sv: 'Storfläckig pärlemorfjäril', en: 'Queen of Spain fritillary' },
    fact: {
      fi: 'Oranssi, mustatäpläinen perhonen, jonka takasiipien alla on suuria hopeanhohtoisia täpliä.',
      sv: 'En orange, svartprickig fjäril med stora silverglänsande fläckar på bakvingarnas undersida.',
      en: 'An orange, black-spotted butterfly with large silvery spots on the underside of its hindwings.',
    },
    photo: {
      file: 'images/queen-of-spain-fritillary.webp',
      credit: 'Reginehak, CC BY-SA 4.0',
      source: 'File:Issoria lathonia IMG 3284.jpg',
    },
  },
  {
    id: 'moorland-clouded-yellow',
    latin: 'Colias palaeno',
    kind: 'butterfly',
    name: { fi: 'Suokeltaperhonen', sv: 'Svavelgul höfjäril', en: 'Moorland clouded yellow' },
    fact: {
      fi: 'Vaaleankeltainen tai kellanvalkoinen perhonen, jolla on musta siipien reuna. Toukka syö juolukkaa.',
      sv: 'En ljusgul eller gulvit fjäril med svart vingkant. Larven äter odon.',
      en: 'A pale yellow or yellowish-white butterfly with a black wing border. Its caterpillar eats bog bilberry.',
    },
    photo: {
      file: 'images/moorland-clouded-yellow.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Pieridae - Colias palaeno (female).JPG',
    },
  },
  {
    id: 'clouded-apollo',
    latin: 'Parnassius mnemosyne',
    kind: 'butterfly',
    name: { fi: 'Pikkuapollo', sv: 'Mnemosynefjäril', en: 'Clouded apollo' },
    fact: {
      fi: 'Valkoinen perhonen, jolla on kaksi mustaa täplää etusiivessä ja läpikuultavat siivenkärjet. Toukka syö kiurunkannuksia.',
      sv: 'En vit fjäril med två svarta fläckar på framvingen och genomskinliga vingspetsar. Larven äter nunneört.',
      en: 'A white butterfly with two black spots on the forewing and translucent wing tips. Its caterpillar eats corydalis.',
    },
    photo: {
      file: 'images/clouded-apollo.webp',
      credit: 'Hinox, CC BY 3.0',
      source: 'File:Parnassius mnemosyne Andorra.JPG',
    },
  },
  {
    id: 'privet-hawk-moth',
    latin: 'Sphinx ligustri',
    kind: 'butterfly',
    name: { fi: 'Syreenikiitäjä', sv: 'Ligustersvärmare', en: 'Privet hawk-moth' },
    fact: {
      fi: 'Suuri kiitäjä, jonka takasiivissä ja takaruumiissa on vaaleanpunaisia ja mustia raitoja. Toukka syö syreeniä.',
      sv: 'En stor svärmare med rosa och svarta band på bakvingar och bakkropp. Larven äter syren.',
      en: 'A large hawk-moth with pink and black bands on its hindwings and abdomen. Its caterpillar eats lilac.',
    },
    photo: {
      file: 'images/privet-hawk-moth.webp',
      credit: 'ErRu, CC BY-SA 3.0',
      source: 'File:Sphinx ligustri - Ligusterschwärmer (1).jpg',
    },
  },
  {
    id: 'eyed-hawk-moth',
    latin: 'Smerinthus ocellata',
    kind: 'butterfly',
    name: { fi: 'Sinisilmäkiitäjä', sv: 'Videsvärmare', en: 'Eyed hawk-moth' },
    fact: {
      fi: 'Kiitäjä, jolla on takasiivissä suuret siniset silmätäplät. Väläyttää ne esiin, kun sitä häiritään.',
      sv: 'En svärmare med stora blå ögonfläckar på bakvingarna. Visar plötsligt upp dem när den blir störd.',
      en: 'A hawk-moth with large blue eyespots on its hindwings. It flashes them when disturbed.',
    },
    photo: {
      file: 'images/eyed-hawk-moth.webp',
      credit: 'Vitaman, CC BY-SA 3.0',
      source: 'File:Smerinthus ocellata.JPG',
    },
  },
  {
    id: 'poplar-hawk-moth',
    latin: 'Laothoe populi',
    kind: 'butterfly',
    name: { fi: 'Poppelikiitäjä', sv: 'Poppelsvärmare', en: 'Poplar hawk-moth' },
    fact: {
      fi: 'Harmaanruskea kiitäjä, joka muistuttaa lepoasennossa kuivia lehtiä. Takasiivessä on ruosteenpunainen laikku.',
      sv: 'En gråbrun svärmare som i vila liknar torra löv. Bakvingen har en rostfärgad fläck.',
      en: 'A grey-brown hawk-moth that looks like dead leaves at rest. Its hindwing has a rusty patch.',
    },
    photo: {
      file: 'images/poplar-hawk-moth.webp',
      credit: 'Björn S..., CC BY-SA 2.0',
      source: 'File:Laothoe populi (26823188517).jpg',
    },
  },
  {
    id: 'buff-tip',
    latin: 'Phalera bucephala',
    kind: 'butterfly',
    name: { fi: 'Härkäpää', sv: 'Oxhuvudspinnare', en: 'Buff-tip' },
    fact: {
      fi: 'Yöperhonen, joka näyttää lepoasennossa katkenneelta koivunoksalta. Siiven kärjessä on vaalea pyöreä laikku.',
      sv: 'En nattfjäril som i vila ser ut som en avbruten björkkvist. Vingspetsen har en ljus rund fläck.',
      en: 'A moth that looks like a snapped birch twig at rest. There is a pale round patch at the wing tip.',
    },
    photo: {
      file: 'images/buff-tip.webp',
      credit: 'Olei, CC BY-SA 3.0',
      source: 'File:Phalera.bucephala.7189.jpg',
    },
  },
  {
    id: 'peppered-moth',
    latin: 'Biston betularia',
    kind: 'butterfly',
    name: { fi: 'Koivumittari', sv: 'Björkmätare', en: 'Peppered moth' },
    fact: {
      fi: 'Valkoinen, mustapilkkuinen yöperhonen. Tumma muoto yleistyi nokisilla teollisuusalueilla: tunnettu esimerkki evoluutiosta.',
      sv: 'En vit, svartprickig nattfjäril. Den mörka formen blev vanlig i sotiga industriområden, ett känt exempel på evolution.',
      en: 'A white moth peppered with black. The dark form became common in sooty industrial areas, a famous example of evolution.',
    },
    photo: {
      file: 'images/peppered-moth.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Peppered moth (Biston betularia) female.jpg',
    },
  },
  {
    id: 'ruddy-darter',
    latin: 'Sympetrum sanguineum',
    kind: 'dragonfly',
    name: { fi: 'Verikorento', sv: 'Blodröd ängstrollslända', en: 'Ruddy darter' },
    fact: {
      fi: 'Sudenkorento, jonka koiraan takaruumis on verenpunainen ja keskeltä kaventunut. Jalat ovat mustat.',
      sv: 'En trollslända där hanens bakkropp är blodröd och insnörd på mitten. Benen är svarta.',
      en: 'A dragonfly; the male\'s abdomen is blood red and narrowed in the middle. Its legs are black.',
    },
    photo: {
      file: 'images/ruddy-darter.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Sympetrum sanguineum LC0316.jpg',
    },
  },
  {
    id: 'broad-bodied-chaser',
    latin: 'Libellula depressa',
    kind: 'dragonfly',
    name: { fi: 'Litteähukankorento', sv: 'Bred trollslända', en: 'Broad-bodied chaser' },
    fact: {
      fi: 'Sudenkorento, jolla on leveä, litteä takaruumis. Koiraalla se on vaaleansininen, naaraalla kellanruskea.',
      sv: 'En trollslända med bred, platt bakkropp. Hanens är ljusblå, honans gulbrun.',
      en: 'A dragonfly with a broad, flat abdomen. The male\'s is pale blue, the female\'s yellowish brown.',
    },
    photo: {
      file: 'images/broad-bodied-chaser.webp',
      credit: 'Alun Williams333, CC BY-SA 4.0',
      source: 'File:Libellula depressa Picellwr praff.jpg',
    },
  },
  {
    id: 'black-tailed-skimmer',
    latin: 'Orthetrum cancellatum',
    kind: 'dragonfly',
    name: { fi: 'Merisinikorento', sv: 'Större sjötrollslända', en: 'Black-tailed skimmer' },
    fact: {
      fi: 'Koiraan takaruumis on sininen ja sen kärki musta. Istuu mielellään paljailla rannoilla ja kivillä.',
      sv: 'Hanens bakkropp är blå med svart spets. Sitter gärna på kala stränder och stenar.',
      en: 'The male\'s abdomen is blue with a black tip. It likes to rest on bare shores and stones.',
    },
    photo: {
      file: 'images/black-tailed-skimmer.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Black-tailed skimmer (Orthetrum cancellatum) male Estonia.jpg',
    },
  },
  {
    id: 'golden-ringed-dragonfly',
    latin: 'Cordulegaster boltonii',
    kind: 'dragonfly',
    name: { fi: 'Purokorento', sv: 'Kungstrollslända', en: 'Golden-ringed dragonfly' },
    fact: {
      fi: 'Suuri musta sudenkorento, jolla on keltaisia renkaita ja vihreät silmät. Elää kirkkaiden purojen varsilla.',
      sv: 'En stor svart trollslända med gula ringar och gröna ögon. Lever vid klara bäckar.',
      en: 'A large black dragonfly with yellow rings and green eyes. It lives along clear streams.',
    },
    photo: {
      file: 'images/golden-ringed-dragonfly.webp',
      credit: 'Frank Vassen from Brussels, Belgium, CC BY 2.0',
      source: 'File:Cordulegaster boltonii, Le Collet-de-Dèze, Lozère, France (51411673522).jpg',
    },
  },
  {
    id: 'emerald-damselfly',
    latin: 'Lestes sponsa',
    kind: 'dragonfly',
    name: { fi: 'Sirokeijukorento', sv: 'Allmän smaragdflickslända', en: 'Emerald damselfly' },
    fact: {
      fi: 'Metallinvihreä, hento sudenkorento, joka pitää siipiään levossa puoliavoimina.',
      sv: 'En metallgrön, späd flickslända som håller vingarna halvöppna i vila.',
      en: 'A slender metallic green damselfly that rests with its wings half open.',
    },
    photo: {
      file: 'images/emerald-damselfly.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Lestes sponsa LC0314.jpg',
    },
  },
  {
    id: 'great-diving-beetle',
    latin: 'Dytiscus marginalis',
    kind: 'beetle',
    name: { fi: 'Keltalaitasukeltaja', sv: 'Gulbrämad dykare', en: 'Great diving beetle' },
    fact: {
      fi: 'Suuri tumma vesikuoriainen, jolla on keltaiset reunat. Saalistaa vedessä jopa pieniä kaloja.',
      sv: 'En stor mörk vattenskalbagge med gula kanter. Jagar i vattnet och kan ta till och med småfisk.',
      en: 'A large dark water beetle with yellow edges. It hunts under water and can even catch small fish.',
    },
    photo: {
      file: 'images/great-diving-beetle.webp',
      credit: 'David Perez; derivative work: B kimmel, CC BY 3.0',
      source: 'File:Dytiscus marginalis 01 by-dpckk.jpg',
    },
  },
  {
    id: 'timberman-beetle',
    latin: 'Acanthocinus aedilis',
    kind: 'beetle',
    name: { fi: 'Sarvijaakko', sv: 'Större timmerman', en: 'Timberman beetle' },
    fact: {
      fi: 'Harmaa sarvijäärä, jonka koiraan tuntosarvet voivat olla monta kertaa ruumiin pituiset. Elää kuolleissa männyissä.',
      sv: 'En grå långhorning där hanens antenner kan vara flera gånger kroppens längd. Lever i döda tallar.',
      en: 'A grey longhorn beetle; the male\'s antennae can be several times the length of his body. It lives in dead pines.',
    },
    photo: {
      file: 'images/timberman-beetle.webp',
      credit: 'Udo Schmidt from Deutschland, CC BY-SA 2.0',
      source: 'File:Acanthocinus aedilis (Linné, 1758) male (4403822079).jpg',
    },
  },
  {
    id: 'bee-beetle',
    latin: 'Trichius fasciatus',
    kind: 'beetle',
    name: { fi: 'Kimalaiskuoriainen', sv: 'Humlebagge', en: 'Bee beetle' },
    fact: {
      fi: 'Karvainen kuoriainen, joka muistuttaa kimalaista. Peitinsiivet ovat keltaiset ja niissä on mustia poikkijuovia.',
      sv: 'En luden skalbagge som liknar en humla. Täckvingarna är gula med svarta tvärband.',
      en: 'A furry beetle that looks like a bumblebee. Its wing cases are yellow with black bands.',
    },
    photo: {
      file: 'images/bee-beetle.webp',
      credit: 'Siga, CC BY-SA 4.0',
      source: 'File:Trichius fasciatus male side.jpg',
    },
  },
  {
    id: 'two-spot-ladybird',
    latin: 'Adalia bipunctata',
    kind: 'beetle',
    name: { fi: 'Kaksipistepirkko', sv: 'Tvåprickig nyckelpiga', en: 'Two-spot ladybird' },
    fact: {
      fi: 'Pieni leppäkerttu, joka on yleensä punainen ja jolla on kaksi mustaa pistettä. Talvehtii usein rakennuksissa.',
      sv: 'En liten nyckelpiga, oftast röd med två svarta prickar. Övervintrar ofta i byggnader.',
      en: 'A small ladybird, usually red with two black spots. It often overwinters in buildings.',
    },
    photo: {
      file: 'images/two-spot-ladybird.webp',
      credit: 'Mara Bos, CC BY-SA 2.0',
      source: 'File:Adalia bipunctata eating an aphid.jpg',
    },
  },
  {
    id: 'harlequin-ladybird',
    latin: 'Harmonia axyridis',
    kind: 'beetle',
    name: { fi: 'Harlekiinileppäpirkko', sv: 'Harlekinnyckelpiga', en: 'Harlequin ladybird' },
    fact: {
      fi: 'Aasialainen vieraslaji, jonka väri ja pisteet vaihtelevat paljon. Päätä suojaavassa kilvessä on usein M-kuvio.',
      sv: 'En främmande art från Asien vars färg och prickar varierar mycket. Halsskölden har ofta ett M-format mönster.',
      en: 'An invasive species from Asia with very variable colour and spots. The shield behind its head often has an M-shaped mark.',
    },
    photo: {
      file: 'images/harlequin-ladybird.webp',
      credit: 'Judy Gallagher, CC BY 2.0',
      source: 'File:Asian Lady Beetle - Harmonia axyridis, Hidden Pond Nature Center, Springfield, Virginia, April 27, 2023 (53587663775).jpg',
    },
  },
  {
    id: 'house-cricket',
    latin: 'Acheta domesticus',
    name: { fi: 'Kotisirkka', sv: 'Hussyrsa', en: 'House cricket' },
    fact: {
      fi: 'Kellanruskea sirkka, joka viihtyy lämpimissä rakennuksissa. Koiras sirittää siipiään hankaamalla.',
      sv: 'En gulbrun syrsa som trivs i varma byggnader. Hanen spelar genom att gnida vingarna mot varandra.',
      en: 'A yellowish-brown cricket that likes warm buildings. The male chirps by rubbing his wings together.',
    },
    photo: {
      file: 'images/house-cricket.webp',
      credit: 'Geyersberg, Professor emeritus Hans Schneider, CC BY-SA 3.0',
      source: 'File:Acheta domesticus, adultes Weibchen.jpg',
    },
  },
  {
    id: 'wart-biter',
    latin: 'Decticus verrucivorus',
    name: { fi: 'Niittyhepokatti', sv: 'Stor vårtbitare', en: 'Wart-biter' },
    fact: {
      fi: 'Tukeva vihreä tai ruskea hepokatti, jonka siivissä on tummia laikkuja. Sillä puretettiin ennen syyliä pois.',
      sv: 'En kraftig grön eller brun vårtbitare med mörka fläckar på vingarna. Användes förr för att bita bort vårtor.',
      en: 'A sturdy green or brown bush-cricket with dark blotches on its wings. People once used it to bite off warts.',
    },
    photo: {
      file: 'images/wart-biter.webp',
      credit: 'xulescu_g, CC BY-SA 2.0',
      source: 'File:Decticus verrucivorus (42083043185).jpg',
    },
  },
  {
    id: 'bee-fly',
    latin: 'Bombylius major',
    name: { fi: 'Villakärpänen', sv: 'Stor svävfluga', en: 'Dark-edged bee fly' },
    fact: {
      fi: 'Karvainen kevätkärpänen, jolla on pitkä, suora imukärsä. Siipien etureuna on tumma.',
      sv: 'En luden vårfluga med lång, rak sugsnabel. Vingarnas framkant är mörk.',
      en: 'A furry spring fly with a long, straight proboscis. The front edge of its wings is dark.',
    },
    photo: {
      file: 'images/bee-fly.webp',
      credit: 'Richard Bartz, Munich aka Makro Freak, CC BY-SA 2.5',
      source: 'File:Grosser Wollschweber Bombylius major.jpg',
    },
  },
  {
    id: 'hornet-moth',
    latin: 'Sesia apiformis',
    kind: 'butterfly',
    name: { fi: 'Haavanlasisiipi', sv: 'Större poppelglasvinge', en: 'Hornet moth' },
    fact: {
      fi: 'Läpikuultavasiipinen perhonen, joka jäljittelee herhiläistä. On itse täysin vaaraton.',
      sv: 'En fjäril med genomskinliga vingar som härmar en bålgeting. Den är helt ofarlig.',
      en: 'A clear-winged moth that mimics a hornet. It is completely harmless.',
    },
    photo: {
      file: 'images/hornet-moth.webp',
      credit: 'Colette Kerr, CC BY-SA 4.0',
      source: 'File:Hornet Moth - Top View.jpg',
    },
  },
  {
    id: 'black-garden-ant',
    latin: 'Lasius niger',
    name: { fi: 'Pihamauriainen', sv: 'Svartmyra', en: 'Black garden ant' },
    fact: {
      fi: 'Pieni, tumma muurahainen, joka pesii usein kivien ja laattojen alla. Hoitaa kirvoja niiden makean mesikasteen vuoksi.',
      sv: 'En liten mörk myra som ofta bor under stenar och plattor. Sköter bladlöss för deras söta honungsdagg.',
      en: 'A small dark ant that often nests under stones and paving. It tends aphids for their sweet honeydew.',
    },
    photo: {
      file: 'images/black-garden-ant.webp',
      credit: 'Katja Schulz from Washington, D. C., USA, CC BY 2.0',
      source: 'File:Black Garden Ant tending Citrus Mealybug (16063538972).jpg',
    },
  },
  {
    id: 'cecropia-moth',
    latin: 'Hyalophora cecropia',
    kind: 'butterfly',
    name: { fi: 'Cecropiakehrääjä', sv: 'Cecropiaspinnare', en: 'Cecropia moth' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Pohjois-Amerikan suurin yöperhonen, jonka siipiväli voi olla noin 15 senttiä. Siivissä on punaisia ja valkoisia juovia.',
      sv: 'Nordamerikas största nattfjäril, med ett vingspann på upp till cirka 15 centimeter. Vingarna har röda och vita band.',
      en: 'North America\'s largest moth, with a wingspan of up to about 15 centimetres. Its wings have red and white bands.',
    },
    photo: {
      file: 'images/cecropia-moth.webp',
      credit: 'Charles Benjamin Schwamb, CC BY-SA 3.0',
      source: 'File:Hyalophora cecropia emerge.jpg',
    },
  },
  {
    id: 'blue-dasher',
    latin: 'Pachydiplax longipennis',
    kind: 'dragonfly',
    name: { fi: 'Sinikiitokorento', sv: 'Blå pilslända', en: 'Blue dasher' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Pieni sudenkorento, jonka koiraalla on vaaleansininen takaruumis, vihreät silmät ja valkoinen naama.',
      sv: 'En liten trollslända där hanen har ljusblå bakkropp, gröna ögon och vitt ansikte.',
      en: 'A small dragonfly; the male has a pale blue abdomen, green eyes and a white face.',
    },
    photo: {
      file: 'images/blue-dasher.webp',
      credit: 'Lea Maimone, CC BY-SA 2.5',
      source: 'File:Pachydiplax longipennis Blue Dasher 1500px.jpg',
    },
  },
  {
    id: 'wall-brown',
    latin: 'Lasiommata megera',
    kind: 'butterfly',
    name: { fi: 'Ruostepapurikko', sv: 'Svingelgräsfjäril', en: 'Wall brown' },
    fact: {
      fi: 'Oranssinruskea, tummakuvioinen perhonen, jolla on silmätäpliä. Paistattelee kivillä ja seinillä.',
      sv: 'En orangebrun, mörktecknad fjäril med ögonfläckar. Solar sig på stenar och murar.',
      en: 'An orange-brown, dark-patterned butterfly with eyespots. It basks on stones and walls.',
    },
    photo: {
      file: 'images/wall-brown.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Lasiommata megera LC0311.jpg',
    },
  },
  {
    id: 'yellow-legged-tortoiseshell',
    latin: 'Nymphalis xanthomelas',
    kind: 'butterfly',
    name: { fi: 'Isonokkosperhonen', sv: 'Videfuks', en: 'Yellow-legged tortoiseshell' },
    fact: {
      fi: 'Nokkosperhosta suurempi oranssi perhonen, jolla on kellertävät jalat. Vaeltaa itäisinä kesinä pohjoiseen.',
      sv: 'En orange fjäril, större än nässelfjärilen, med gulaktiga ben. Vandrar vissa somrar in från öster.',
      en: 'An orange butterfly larger than the small tortoiseshell, with yellowish legs. In some summers it moves in from the east.',
    },
    photo: {
      file: 'images/yellow-legged-tortoiseshell.webp',
      credit: 'Alpsdake, CC BY-SA 4.0',
      source: 'File:Nymphalis xanthomelas (Mount Ogochi).JPG',
    },
  },
  {
    id: 'house-longhorn-beetle',
    latin: 'Hylotrupes bajulus',
    kind: 'beetle',
    name: { fi: 'Tupajäärä', sv: 'Husbock', en: 'House longhorn beetle' },
    fact: {
      fi: 'Musta jäärä, jonka etuselässä on kaksi kiiltävää nystyä. Toukka tuhoaa rakennusten havupuuta.',
      sv: 'En svart långhorning med två blanka knölar på halsskölden. Larven förstör barrvirke i hus.',
      en: 'A black longhorn beetle with two shiny bumps behind its head. Its larva destroys softwood in buildings.',
    },
    photo: {
      file: 'images/house-longhorn-beetle.webp',
      credit: 'Siga, public domain',
      source: 'File:Hylotrupes bajulus01.jpg',
    },
  },
  {
    id: 'wood-white',
    latin: 'Leptidea sinapis',
    kind: 'butterfly',
    name: { fi: 'Virnaperhonen', sv: 'Skogsvitvinge', en: 'Wood white' },
    fact: {
      fi: 'Hento valkoinen perhonen, joka lepattaa hitaasti. Koiraan etusiiven kärjessä on harmaa laikku.',
      sv: 'En späd vit fjäril med långsam, fladdrande flykt. Hanen har en grå fläck i framvingens spets.',
      en: 'A dainty white butterfly with a slow, fluttering flight. The male has a grey patch at the tip of the forewing.',
    },
    photo: {
      file: 'images/wood-white.webp',
      credit: 'böhringer friedrich, CC BY-SA 2.5',
      source: 'File:Senfweißling, Leptidea sinapis 1.JPG',
    },
  },
  {
    id: 'large-wall-brown',
    latin: 'Lasiommata maera',
    kind: 'butterfly',
    name: { fi: 'Tummapapurikko', sv: 'Vitgräsfjäril', en: 'Large wall brown' },
    fact: {
      fi: 'Ruskea perhonen, jonka etusiivessä on suuri musta silmätäplä oranssilla pohjalla.',
      sv: 'En brun fjäril med en stor svart ögonfläck på orange botten på framvingen.',
      en: 'A brown butterfly with a large black eyespot on an orange patch on the forewing.',
    },
    photo: {
      file: 'images/large-wall-brown.webp',
      credit: 'peterichman, CC BY-SA 2.0',
      source: 'File:Large Wall Brown ( Lasiommata maera ) ... Macedonia (53801668364) (cropped).jpg',
    },
  },
  {
    id: 'small-heath',
    latin: 'Coenonympha pamphilus',
    kind: 'butterfly',
    name: { fi: 'Keltaniittyperhonen', sv: 'Kamgräsfjäril', en: 'Small heath' },
    fact: {
      fi: 'Niittyjen pieni, okrankeltainen perhonen, joka lepää aina siivet kiinni.',
      sv: 'En liten ockragul fjäril på ängar som alltid vilar med vingarna hopslagna.',
      en: 'A small, ochre-yellow meadow butterfly that always rests with its wings closed.',
    },
    photo: {
      file: 'images/small-heath.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Coenonympha pamphilus - Kulna.jpg',
    },
  },
  {
    id: 'grayling-butterfly',
    latin: 'Hipparchia semele',
    kind: 'butterfly',
    name: { fi: 'Hietaheinäperhonen', sv: 'Sandgräsfjäril', en: 'Grayling butterfly' },
    fact: {
      fi: 'Hiekkamaiden perhonen, joka katoaa maata vasten: siipien alapinta on kuin kiven pinta.',
      sv: 'En fjäril på sandmarker som smälter in mot marken; vingarnas undersida liknar sten.',
      en: 'A butterfly of sandy ground that vanishes against the soil: the underside of its wings looks like stone.',
    },
    photo: {
      file: 'images/grayling-butterfly.webp',
      credit: 'Katja Schäfer, CC BY-SA 3.0 de',
      source: 'File:Hipparchia semele.jpg',
    },
  },
  {
    id: 'high-brown-fritillary',
    latin: 'Fabriciana adippe',
    kind: 'butterfly',
    name: { fi: 'Ketohopeatäplä', sv: 'Skogspärlemorfjäril', en: 'High brown fritillary' },
    fact: {
      fi: 'Oranssi, mustatäpläinen perhonen. Takasiiven alla on hopeatäplien lisäksi rivi punaruskeita renkaita.',
      sv: 'En orange, svartprickig fjäril. Bakvingens undersida har pärlemorfläckar och en rad rödbruna ringar.',
      en: 'An orange, black-spotted butterfly. The hindwing underside has silver spots and a row of reddish-brown rings.',
    },
    photo: {
      file: 'images/high-brown-fritillary.webp',
      credit: 'Harald Süpfle, CC BY-SA 2.5',
      source: 'File:Argynnis adippe - Feuriger Perlmutterfalter 04 (HS).JPG',
    },
  },
  {
    id: 'lesser-marbled-fritillary',
    latin: 'Brenthis ino',
    kind: 'butterfly',
    name: { fi: 'Angervohopeatäplä', sv: 'Älggräspärlemorfjäril', en: 'Lesser marbled fritillary' },
    fact: {
      fi: 'Kosteiden niittyjen pieni oranssi täpläperhonen, jonka toukka syö mesiangervoa.',
      sv: 'En liten orange pärlemorfjäril på fuktiga ängar vars larv äter älggräs.',
      en: 'A small orange fritillary of damp meadows whose caterpillar eats meadowsweet.',
    },
    photo: {
      file: 'images/lesser-marbled-fritillary.webp',
      credit: 'Gilles San Martin, CC BY-SA 2.0',
      source: 'File:Brenthis ino 3 (cropped).jpg',
    },
  },
  {
    id: 'pearl-bordered-fritillary',
    latin: 'Boloria euphrosyne',
    kind: 'butterfly',
    name: { fi: 'Pursuhopeatäplä', sv: 'Prydlig pärlemorfjäril', en: 'Pearl-bordered fritillary' },
    fact: {
      fi: 'Alkukesän oranssi täpläperhonen, jonka takasiiven alareunassa on rivi hopeisia helmiä.',
      sv: 'En orange pärlemorfjäril på försommaren med en rad silverpärlor längs bakvingens kant.',
      en: 'An early-summer orange fritillary with a row of silver pearls along the edge of its hindwing underside.',
    },
    photo: {
      file: 'images/pearl-bordered-fritillary.webp',
      credit: 'Gilles San Martin from Namur, Belgium, CC BY-SA 2.0',
      source: 'File:Boloria euphrosyne (5696954831).jpg',
    },
  },
  {
    id: 'cranberry-fritillary',
    latin: 'Boloria aquilonaris',
    kind: 'butterfly',
    name: { fi: 'Suohopeatäplä', sv: 'Myrpärlemorfjäril', en: 'Cranberry fritillary' },
    fact: {
      fi: 'Soiden pieni oranssi täpläperhonen, jonka toukka syö karpaloa.',
      sv: 'En liten orange pärlemorfjäril på myrar vars larv äter tranbär.',
      en: 'A small orange fritillary of bogs whose caterpillar eats cranberry.',
    },
    photo: {
      file: 'images/cranberry-fritillary.webp',
      credit: 'Böhringer Friedrich, CC BY-SA 2.5',
      source: 'File:Boloria aquilonaris, Hochmoor Perlmuttfalter 13.JPG',
    },
  },
  {
    id: 'heath-fritillary',
    latin: 'Melitaea athalia',
    kind: 'butterfly',
    name: { fi: 'Ratamoverkkoperhonen', sv: 'Skogsnätfjäril', en: 'Heath fritillary' },
    fact: {
      fi: 'Oranssinruskea perhonen, jonka siivissä on tumma verkkokuvio. Viihtyy metsänreunoilla ja niityillä.',
      sv: 'En orangebrun fjäril med mörkt nätmönster på vingarna. Trivs i skogsbryn och på ängar.',
      en: 'An orange-brown butterfly with a dark net pattern on its wings. It likes forest edges and meadows.',
    },
    photo: {
      file: 'images/heath-fritillary.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Heath fritillary (Melitaea athalia lachares).jpg',
    },
  },
  {
    id: 'glanville-fritillary',
    latin: 'Melitaea cinxia',
    kind: 'butterfly',
    name: { fi: 'Täpläverkkoperhonen', sv: 'Ängsnätfjäril', en: 'Glanville fritillary' },
    fact: {
      fi: 'Verkkokuvioinen perhonen, jonka takasiivessä on rivi mustia pisteitä. Tunnettu Ahvenanmaan pitkistä tutkimuksista.',
      sv: 'En nätmönstrad fjäril med en rad svarta prickar på bakvingen. Känd från långa studier på Åland.',
      en: 'A net-patterned butterfly with a row of black dots on its hindwing. It is famous for long-term research in Åland.',
    },
    photo: {
      file: 'images/glanville-fritillary.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:MelitaeaCinxia.jpg',
    },
  },
  {
    id: 'marsh-fritillary',
    latin: 'Euphydryas aurinia',
    kind: 'butterfly',
    name: { fi: 'Punakeltaverkkoperhonen', sv: 'Väddnätfjäril', en: 'Marsh fritillary' },
    fact: {
      fi: 'Kirkkaan oranssin ja kermanvaalean kirjava verkkoperhonen, jonka toukka syö purtojuurta.',
      sv: 'En nätfjäril i klart orange och gräddvitt vars larv äter ängsvädd.',
      en: 'A fritillary patterned in bright orange and cream whose caterpillar eats devil\'s-bit scabious.',
    },
    photo: {
      file: 'images/marsh-fritillary.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Marsh fritillary (Euphydryas aurinia) male.jpg',
    },
  },
  {
    id: 'scarce-fritillary',
    latin: 'Euphydryas maturna',
    kind: 'butterfly',
    name: { fi: 'Kirjoverkkoperhonen', sv: 'Asknätfjäril', en: 'Scarce fritillary' },
    fact: {
      fi: 'Tumma verkkoperhonen, jolla on punaoransseja ja valkoisia laikkuja. EU:n tiukasti suojelema laji.',
      sv: 'En mörk nätfjäril med rödorange och vita fläckar. Strikt skyddad i EU.',
      en: 'A dark fritillary with red-orange and white patches. It is strictly protected in the EU.',
    },
    photo: {
      file: 'images/scarce-fritillary.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Scarce fritillary (Euphydryas maturna) Rakov Škocjan.jpg',
    },
  },
  {
    id: 'brown-hairstreak',
    latin: 'Thecla betulae',
    kind: 'butterfly',
    name: { fi: 'Ruostenopsasiipi', sv: 'Eldsnabbvinge', en: 'Brown hairstreak' },
    fact: {
      fi: 'Loppukesän perhonen, jonka siipien alapinta on oranssinkeltainen ja siinä on valkoisia juovia.',
      sv: 'En sensommarfjäril med orangegul vingundersida och vita streck.',
      en: 'A late-summer butterfly with orange-yellow undersides marked with white lines.',
    },
    photo: {
      file: 'images/brown-hairstreak.webp',
      credit: 'peterichman, CC BY-SA 2.0',
      source: 'File:Nierenfleck-Zipfelfalter (Thecla betulae).jpg',
    },
  },
  {
    id: 'purple-edged-copper',
    latin: 'Lycaena hippothoe',
    kind: 'butterfly',
    name: { fi: 'Ketokultasiipi', sv: 'Violettkantad guldvinge', en: 'Purple-edged copper' },
    fact: {
      fi: 'Koiraan siivet ovat hehkuvan oranssinpunaiset ja niiden reunoilla on violetti hohde.',
      sv: 'Hanens vingar är glödande orangeröda med violett skimmer längs kanterna.',
      en: 'The male\'s wings are glowing orange-red with a violet sheen along the edges.',
    },
    photo: {
      file: 'images/purple-edged-copper.webp',
      credit: 'Frank Vassen from Brussels, Belgium, CC BY 2.0',
      source: 'File:Lilagold-Feuerfalter (Lycaena hippothoe) male (50070653291).jpg',
    },
  },
  {
    id: 'large-blue',
    latin: 'Phengaris arion',
    kind: 'butterfly',
    name: { fi: 'Muurahaissinisiipi', sv: 'Svartfläckig blåvinge', en: 'Large blue' },
    fact: {
      fi: 'Suuri sininen, mustatäpläinen perhonen. Toukka elää muurahaispesässä ja syö muurahaisten toukkia.',
      sv: 'En stor blå fjäril med svarta fläckar. Larven lever i myrbon och äter myrlarver.',
      en: 'A large blue butterfly with black spots. Its caterpillar lives in ant nests and eats ant grubs.',
    },
    photo: {
      file: 'images/large-blue.webp',
      credit: 'PJC&Co, CC BY-SA 3.0',
      source: 'File:Maculinea arion Large Blue Underside SFrance 2009-07-18.jpg',
    },
  },
  {
    id: 'amandas-blue',
    latin: 'Polyommatus amandus',
    kind: 'butterfly',
    name: { fi: 'Hopeasinisiipi', sv: 'Silverblåvinge', en: 'Amanda\'s blue' },
    fact: {
      fi: 'Suuri sinisiipi, jonka koiras on hopeisen vaaleansininen. Toukka syö hiirenvirnaa.',
      sv: 'En stor blåvinge där hanen är silvrigt ljusblå. Larven äter kråkvicker.',
      en: 'A large blue butterfly; the male is silvery pale blue. Its caterpillar eats bird vetch.',
    },
    photo: {
      file: 'images/amandas-blue.webp',
      credit: 'Zeynel Cebeci, CC BY-SA 4.0',
      source: 'File:Polyommatus amandus - Çokgözlü Amandamavisi 04-4.jpg',
    },
  },
  {
    id: 'mazarine-blue',
    latin: 'Cyaniris semiargus',
    kind: 'butterfly',
    name: { fi: 'Niittysinisiipi', sv: 'Ängsblåvinge', en: 'Mazarine blue' },
    fact: {
      fi: 'Koiras on tummansinivioletti, naaras ruskea. Alapinnalla on mustia pisteitä mutta ei oranssia.',
      sv: 'Hanen är mörkt blåviolett, honan brun. Undersidan har svarta prickar men inget orange.',
      en: 'The male is dark violet-blue, the female brown. The underside has black dots but no orange.',
    },
    photo: {
      file: 'images/mazarine-blue.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Mazarine blue (Polyommatus semiargus) male.jpg',
    },
  },
  {
    id: 'small-blue',
    latin: 'Cupido minimus',
    kind: 'butterfly',
    name: { fi: 'Pikkusinisiipi', sv: 'Mindre blåvinge', en: 'Small blue' },
    fact: {
      fi: 'Pohjolan pienimpiä päiväperhosia. Väri on lähes musta, ja toukka syö masmalon kukkia.',
      sv: 'En av Nordens minsta dagfjärilar. Färgen är nästan svart, och larven äter getväpplingens blommor.',
      en: 'One of the smallest butterflies of the North. It is almost black, and its caterpillar eats kidney vetch flowers.',
    },
    photo: {
      file: 'images/small-blue.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Cupido minimus male 2.jpg',
    },
  },
  {
    id: 'chequered-skipper',
    latin: 'Carterocephalus palaemon',
    kind: 'butterfly',
    name: { fi: 'Keltatäplähiipijä', sv: 'Gulfläckig glanssmygare', en: 'Chequered skipper' },
    fact: {
      fi: 'Pieni tummanruskea hiipijä, jonka siivissä on kullankeltaisia laikkuja.',
      sv: 'En liten mörkbrun smygare med guldgula fläckar på vingarna.',
      en: 'A small dark brown skipper with golden yellow patches on its wings.',
    },
    photo: {
      file: 'images/chequered-skipper.webp',
      credit: 'Haeferl, CC BY-SA 3.0',
      source: 'File:Laab im Walde - Bärenberg - Gelbwürfeliger Dickkopffalter (Carterocephalus palaemon).jpg',
    },
  },
  {
    id: 'northern-chequered-skipper',
    latin: 'Carterocephalus silvicola',
    kind: 'butterfly',
    name: { fi: 'Mustatäplähiipijä', sv: 'Svartfläckig glanssmygare', en: 'Northern chequered skipper' },
    fact: {
      fi: 'Pieni hiipijä, jonka koiraan etusiivet ovat kullankeltaiset ja mustatäpläiset.',
      sv: 'En liten smygare där hanens framvingar är guldgula med svarta fläckar.',
      en: 'A small skipper; the male\'s forewings are golden yellow with black spots.',
    },
    photo: {
      file: 'images/northern-chequered-skipper.webp',
      credit: 'Algirdas, CC BY-SA 3.0',
      source: 'File:Carterocephalus silvicola.JPG',
    },
  },
  {
    id: 'grizzled-skipper',
    latin: 'Pyrgus malvae',
    kind: 'butterfly',
    name: { fi: 'Mansikkakirjosiipi', sv: 'Smultronvisslare', en: 'Grizzled skipper' },
    fact: {
      fi: 'Pieni harmaanmusta perhonen, jolla on valkoinen ruutukuvio. Toukka syö ahomansikkaa.',
      sv: 'En liten gråsvart fjäril med vitt rutmönster. Larven äter smultron.',
      en: 'A small grey-black butterfly with a white chequered pattern. Its caterpillar eats wild strawberry.',
    },
    photo: {
      file: 'images/grizzled-skipper.webp',
      credit: 'Kars Veling, CC BY-SA 4.0',
      source: 'File:Pyrgus malvae - Frankrijk.jpg',
    },
  },
  {
    id: 'essex-skipper',
    latin: 'Thymelicus lineola',
    kind: 'butterfly',
    name: { fi: 'Lauhahiipijä', sv: 'Mindre tåtelsmygare', en: 'Essex skipper' },
    fact: {
      fi: 'Heinikkojen pieni oranssi perhonen, joka lepää etusiivet koholla. Tuntosarvien kärjet ovat alta mustat.',
      sv: 'En liten orange fjäril i gräsmarker som vilar med framvingarna höjda. Antennspetsarna är svarta undertill.',
      en: 'A small orange butterfly of grassland that rests with its forewings raised. Its antennae are black beneath the tips.',
    },
    photo: {
      file: 'images/essex-skipper.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Essex Skipper (Thymelicus lineola) Sweden.jpg',
    },
  },
  {
    id: 'bedstraw-hawk-moth',
    latin: 'Hyles gallii',
    kind: 'butterfly',
    name: { fi: 'Matarakiitäjä', sv: 'Brunsprötad skymningssvärmare', en: 'Bedstraw hawk-moth' },
    fact: {
      fi: 'Tumma kiitäjä, jonka etusiivessä on vaalea vinojuova ja takasiivessä vaaleanpunaista.',
      sv: 'En mörk svärmare med ljust snedband på framvingen och rosa på bakvingen.',
      en: 'A dark hawk-moth with a pale slanting band on the forewing and pink on the hindwing.',
    },
    photo: {
      file: 'images/bedstraw-hawk-moth.webp',
      credit: '3epo.Post, CC BY 3.0',
      source: 'File:Hyles gallii imago.jpg',
    },
  },
  {
    id: 'pine-hawk-moth',
    latin: 'Sphinx pinastri',
    kind: 'butterfly',
    name: { fi: 'Mäntykiitäjä', sv: 'Tallsvärmare', en: 'Pine hawk-moth' },
    fact: {
      fi: 'Harmaa kiitäjä, joka katoaa männyn runkoa vasten. Toukka syö havunneulasia.',
      sv: 'En grå svärmare som smälter in mot tallstammen. Larven äter barr.',
      en: 'A grey hawk-moth that blends in against pine trunks. Its caterpillar eats conifer needles.',
    },
    photo: {
      file: 'images/pine-hawk-moth.webp',
      credit: 'Tlusťa, public domain',
      source: 'File:Sphinx pinastri 01.jpg',
    },
  },
  {
    id: 'lime-hawk-moth',
    latin: 'Mimas tiliae',
    kind: 'butterfly',
    name: { fi: 'Lehmuskiitäjä', sv: 'Lindsvärmare', en: 'Lime hawk-moth' },
    fact: {
      fi: 'Vihreän ja ruskean kirjava kiitäjä, jonka siipien reunat ovat repaleiset. Elää lehmuksilla.',
      sv: 'En svärmare i grönt och brunt med ojämna vingkanter. Lever på lindar.',
      en: 'A hawk-moth patterned in green and brown with ragged wing edges. It lives on lime trees.',
    },
    photo: {
      file: 'images/lime-hawk-moth.webp',
      credit: 'jean pierre Hamon, CC BY-SA 3.0',
      source: 'File:Mimas Tiliae 02.jpg',
    },
  },
  {
    id: 'small-elephant-hawk-moth',
    latin: 'Deilephila porcellus',
    kind: 'butterfly',
    name: { fi: 'Pikkukiitäjä', sv: 'Mindre snabelsvärmare', en: 'Small elephant hawk-moth' },
    fact: {
      fi: 'Pieni kiitäjä, joka on vaaleanpunaisen ja kellanruskean kirjava.',
      sv: 'En liten svärmare i rosa och gulbrunt.',
      en: 'A small hawk-moth patterned in pink and yellowish brown.',
    },
    photo: {
      file: 'images/small-elephant-hawk-moth.webp',
      credit: 'Olei, CC BY-SA 3.0',
      source: 'File:Deilephila.porcellus.7186.jpg',
    },
  },
  {
    id: 'convolvulus-hawk-moth',
    latin: 'Agrius convolvuli',
    kind: 'butterfly',
    name: { fi: 'Kiertokiitäjä', sv: 'Åkervindesvärmare', en: 'Convolvulus hawk-moth' },
    fact: {
      fi: 'Suuri harmaa vaeltaja etelästä. Takaruumiissa on vaaleanpunaisia raitoja, ja imukärsä on yli ruumiin pituinen.',
      sv: 'En stor grå vandrare från söder. Bakkroppen har rosa band och sugsnabeln är längre än kroppen.',
      en: 'A large grey migrant from the south. Its abdomen has pink bands and its tongue is longer than its body.',
    },
    photo: {
      file: 'images/convolvulus-hawk-moth.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Convolvulus hawk-moth (Agrius convolvuli) 2.jpg',
    },
  },
  {
    id: 'broad-bordered-bee-hawk-moth',
    latin: 'Hemaris fuciformis',
    kind: 'butterfly',
    name: { fi: 'Kuusamakiitäjä', sv: 'Humledagsvärmare', en: 'Broad-bordered bee hawk-moth' },
    fact: {
      fi: 'Päivällä lentävä kiitäjä, joka näyttää kimalaiselta. Läpikuultavissa siivissä on leveä ruskea reuna.',
      sv: 'En dagflygande svärmare som liknar en humla. De genomskinliga vingarna har bred brun kant.',
      en: 'A day-flying hawk-moth that looks like a bumblebee. Its clear wings have a broad brown border.',
    },
    photo: {
      file: 'images/broad-bordered-bee-hawk-moth.webp',
      credit: 'Ceperman, CC BY 3.0',
      source: 'File:Hemaris fuciformis ctw.jpg',
    },
  },
  {
    id: 'silver-y',
    latin: 'Autographa gamma',
    kind: 'butterfly',
    name: { fi: 'Gammayökkönen', sv: 'Gammafly', en: 'Silver Y' },
    fact: {
      fi: 'Vaeltava yöperhonen, jonka etusiivessä on hopeinen gamma- tai Y-kirjain. Lentää myös päivällä.',
      sv: 'En vandrande nattfjäril med ett silvrigt gamma eller Y på framvingen. Flyger även på dagen.',
      en: 'A migrant moth with a silvery Y or gamma on its forewing. It also flies by day.',
    },
    photo: {
      file: 'images/silver-y.webp',
      credit: 'Olei, CC BY-SA 3.0',
      source: 'File:Autographa.gamma.6902.jpg',
    },
  },
  {
    id: 'kentish-glory',
    latin: 'Endromis versicolora',
    kind: 'butterfly',
    name: { fi: 'Kirjokehrääjä', sv: 'Skäckspinnare', en: 'Kentish glory' },
    fact: {
      fi: 'Aikaisen kevään kookas, valkoisen, ruskean ja mustan kirjava kehrääjä. Koiras lentää päivällä.',
      sv: 'En stor vårspinnare i vitt, brunt och svart. Hanen flyger på dagen.',
      en: 'A large early-spring moth patterned in white, brown and black. The male flies by day.',
    },
    photo: {
      file: 'images/kentish-glory.webp',
      credit: 'Sylvain Montagner, CC BY 4.0',
      source: 'File:Endromis versicolora 306460322.jpg',
    },
  },
  {
    id: 'goat-moth',
    latin: 'Cossus cossus',
    kind: 'butterfly',
    name: { fi: 'Puuntuhooja', sv: 'Större träfjäril', en: 'Goat moth' },
    fact: {
      fi: 'Suuri harmaa yöperhonen. Punainen toukka kaivertaa puunrungoissa vuosia ja haisee pukilta.',
      sv: 'En stor grå nattfjäril. Den röda larven gnager i trädstammar i flera år och luktar bock.',
      en: 'A large grey moth. Its red caterpillar bores in tree trunks for years and smells of goat.',
    },
    photo: {
      file: 'images/goat-moth.webp',
      credit: 'J. Lunau, CC BY-SA 3.0',
      source: 'File:Caterpillars cossus cossus.jpg',
    },
  },
  {
    id: 'fox-moth',
    latin: 'Macrothylacia rubi',
    kind: 'butterfly',
    name: { fi: 'Heinähukka', sv: 'Gräsulv', en: 'Fox moth' },
    fact: {
      fi: 'Punaruskea kehrääjä, jolla on kaksi vaaleaa juovaa. Suuri karvainen toukka näkyy syksyllä poluilla.',
      sv: 'En rödbrun spinnare med två ljusa streck. Den stora håriga larven syns på stigar på hösten.',
      en: 'A reddish-brown moth with two pale lines. Its large furry caterpillar is seen on paths in autumn.',
    },
    photo: {
      file: 'images/fox-moth.webp',
      credit: 'Robert Flogaus-Faust, CC BY 3.0',
      source: 'File:Macrothylacia rubi RF.jpg',
    },
  },
  {
    id: 'vapourer',
    latin: 'Orgyia antiqua',
    kind: 'butterfly',
    name: { fi: 'Täplätupsukas', sv: 'Aprikostofsspinnare', en: 'Vapourer' },
    fact: {
      fi: 'Koiras on ruosteenruskea ja lentää päivällä, naaras on lähes siivetön. Toukalla on keltaisia harjatupsuja.',
      sv: 'Hanen är rostbrun och flyger på dagen, honan är nästan vinglös. Larven har gula borsttofsar.',
      en: 'The male is rusty brown and flies by day; the female is almost wingless. The caterpillar has yellow tufts.',
    },
    photo: {
      file: 'images/vapourer.webp',
      credit: 'Patrick Clement from West Midlands, England, CC BY 2.0',
      source: 'File:72.017 BF2026 The Vapourer, Orgyia antiqua, mating (3123241116).jpg',
    },
  },
  {
    id: 'black-arches',
    latin: 'Lymantria monacha',
    kind: 'butterfly',
    name: { fi: 'Havununna', sv: 'Barrskogsnunna', en: 'Black arches' },
    fact: {
      fi: 'Valkoinen yöperhonen, jolla on mustia siksak-juovia ja vaaleanpunaista takaruumiissa.',
      sv: 'En vit nattfjäril med svarta sicksackband och rosa på bakkroppen.',
      en: 'A white moth with black zigzag lines and pink on its abdomen.',
    },
    photo: {
      file: 'images/black-arches.webp',
      credit: 'Please report references to kulacgmx.at., CC BY-SA 3.0',
      source: 'File:Lymantria monacha Buchstein01.JPG',
    },
  },
  {
    id: 'winter-moth',
    latin: 'Operophtera brumata',
    kind: 'butterfly',
    name: { fi: 'Hallamittari', sv: 'Mindre frostfjäril', en: 'Winter moth' },
    fact: {
      fi: 'Loppusyksyn vaatimaton mittari, joka lentää pakkasöinäkin. Naaras on lähes siivetön.',
      sv: 'En oansenlig mätare som flyger sent på hösten, även i frost. Honan är nästan vinglös.',
      en: 'A plain moth that flies in late autumn, even in frost. The female is almost wingless.',
    },
    photo: {
      file: 'images/winter-moth.webp',
      credit: 'Adrian Tync, CC BY-SA 4.0',
      source: 'File:Operophthera brumata male Bytom.jpg',
    },
  },
  {
    id: 'bird-cherry-ermine',
    latin: 'Yponomeuta evonymella',
    kind: 'butterfly',
    name: { fi: 'Tuomenkehrääjäkoi', sv: 'Häggspinnmal', en: 'Bird-cherry ermine' },
    fact: {
      fi: 'Valkoinen, mustapisteinen koi, jonka toukat peittävät tuomet hopeanhohtoiseen seittiin.',
      sv: 'En vit mal med svarta prickar vars larver täcker häggar med silvrig spinntråd.',
      en: 'A white moth with black dots whose caterpillars cover bird cherry trees in silvery webs.',
    },
    photo: {
      file: 'images/bird-cherry-ermine.webp',
      credit: 'Svdmolen, CC BY 2.5',
      source: 'File:Yponomeuta evonymella-02 (xndr).jpg',
    },
  },
  {
    id: 'southern-hawker',
    latin: 'Aeshna cyanea',
    kind: 'dragonfly',
    name: { fi: 'Kirjoukonkorento', sv: 'Blågrön mosaiktrollslända', en: 'Southern hawker' },
    fact: {
      fi: 'Suuri sudenkorento, jolla on vihreitä ja takaruumiin kärjessä sinisiä laikkuja. Utelias ihmisiä kohtaan.',
      sv: 'En stor trollslända med gröna fläckar och blått i bakkroppens spets. Nyfiken på människor.',
      en: 'A large dragonfly with green patches and blue at the tip of its abdomen. It is curious about people.',
    },
    photo: {
      file: 'images/southern-hawker.webp',
      credit: 'Böhringer böhringer friedrich, CC BY-SA 2.5',
      source: 'File:Aeshna cyanea female 1.jpg',
    },
  },
  {
    id: 'common-hawker',
    latin: 'Aeshna juncea',
    kind: 'dragonfly',
    name: { fi: 'Siniukonkorento', sv: 'Starrmosaikslända', en: 'Common hawker' },
    fact: {
      fi: 'Suovesien suuri tumma sudenkorento, jonka koiraalla on sinisiä täpliä ja siipien etureunassa keltaista.',
      sv: 'En stor mörk trollslända vid myrvatten där hanen har blå fläckar och gul framkant på vingarna.',
      en: 'A large dark dragonfly of bog pools; the male has blue spots and yellow front edges to his wings.',
    },
    photo: {
      file: 'images/common-hawker.webp',
      credit: 'Tony Hisgett from Birmingham, UK, CC BY 2.0',
      source: 'File:Aeshna juncea 2.jpg',
    },
  },
  {
    id: 'migrant-hawker',
    latin: 'Aeshna mixta',
    kind: 'dragonfly',
    name: { fi: 'Etelänukonkorento', sv: 'Höstmosaikslända', en: 'Migrant hawker' },
    fact: {
      fi: 'Loppukesän ukonkorento, joka saalistaa parvina. Takaruumiin tyvessä on keltainen "naula".',
      sv: 'En mosaikslända på sensommaren som jagar i grupp. Bakkroppens bas har en gul "spik".',
      en: 'A late-summer hawker that hunts in groups. There is a yellow "nail" mark at the base of its abdomen.',
    },
    photo: {
      file: 'images/migrant-hawker.webp',
      credit: 'Pierre Dalous, CC BY-SA 3.0',
      source: 'File:Aesmix.jpg',
    },
  },
  {
    id: 'hairy-dragonfly',
    latin: 'Brachytron pratense',
    kind: 'dragonfly',
    name: { fi: 'Karvaukonkorento', sv: 'Tidig mosaiktrollslända', en: 'Hairy dragonfly' },
    fact: {
      fi: 'Alkukesän ukonkorento, jonka keskiruumis on pörröinen.',
      sv: 'En mosaikslända på försommaren med luden mellankropp.',
      en: 'An early-summer hawker with a downy thorax.',
    },
    photo: {
      file: 'images/hairy-dragonfly.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:BrachytronPratenseMale.jpg',
    },
  },
  {
    id: 'club-tailed-dragonfly',
    latin: 'Gomphus vulgatissimus',
    kind: 'dragonfly',
    name: { fi: 'Aitojokikorento', sv: 'Sandflodtrollslända', en: 'Club-tailed dragonfly' },
    fact: {
      fi: 'Virtavesien keltamusta sudenkorento, jonka takaruumis paksunee nuijamaiseksi. Silmät ovat erillään toisistaan.',
      sv: 'En gulsvart trollslända vid rinnande vatten med klubblik bakkropp. Ögonen sitter åtskilda.',
      en: 'A yellow-and-black dragonfly of flowing water with a club-shaped abdomen. Its eyes are set apart.',
    },
    photo: {
      file: 'images/club-tailed-dragonfly.webp',
      credit: 'Leviathan1983, CC BY-SA 3.0',
      source: 'File:Libelle 03 (MK).JPG',
    },
  },
  {
    id: 'downy-emerald',
    latin: 'Cordulia aenea',
    kind: 'dragonfly',
    name: { fi: 'Vaskikorento', sv: 'Guldtrollslända', en: 'Downy emerald' },
    fact: {
      fi: 'Metallinvihreä, pronssinhohtoinen sudenkorento, jolla on kirkkaanvihreät silmät.',
      sv: 'En metallgrön, bronsskimrande trollslända med klargröna ögon.',
      en: 'A metallic green, bronze-shining dragonfly with bright green eyes.',
    },
    photo: {
      file: 'images/downy-emerald.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:CorduliaAeneaMale.jpg',
    },
  },
  {
    id: 'white-faced-darter',
    latin: 'Leucorrhinia dubia',
    kind: 'dragonfly',
    name: { fi: 'Pikkulampikorento', sv: 'Myrtrollslända', en: 'White-faced darter' },
    fact: {
      fi: 'Suolampien pieni musta sudenkorento, jolla on punaisia laikkuja ja valkoinen naama.',
      sv: 'En liten svart trollslända vid myrtjärnar med röda fläckar och vitt ansikte.',
      en: 'A small black dragonfly of bog pools with red patches and a white face.',
    },
    photo: {
      file: 'images/white-faced-darter.webp',
      credit: 'Alpsdake, CC BY-SA 3.0',
      source: 'File:Leucorrhinia dubia orientalis.JPG',
    },
  },
  {
    id: 'yellow-winged-darter',
    latin: 'Sympetrum flaveolum',
    kind: 'dragonfly',
    name: { fi: 'Elokorento', sv: 'Gulfläckad ängstrollslända', en: 'Yellow-winged darter' },
    fact: {
      fi: 'Sudenkorento, jonka siipien tyvessä on suuret kullankeltaiset laikut. Koiras on punainen.',
      sv: 'En trollslända med stora guldgula fläckar vid vingbasen. Hanen är röd.',
      en: 'A dragonfly with large golden patches at the base of its wings. The male is red.',
    },
    photo: {
      file: 'images/yellow-winged-darter.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Sympetrum flaveolum male - Kulna.jpg',
    },
  },
  {
    id: 'vagrant-darter',
    latin: 'Sympetrum vulgatum',
    kind: 'dragonfly',
    name: { fi: 'Punasyyskorento', sv: 'Tegelröd ängstrollslända', en: 'Vagrant darter' },
    fact: {
      fi: 'Loppukesän tavallinen sudenkorento. Koiras on tiilenpunainen, naaras kellanruskea.',
      sv: 'En vanlig trollslända på sensommaren. Hanen är tegelröd, honan gulbrun.',
      en: 'A common dragonfly of late summer. The male is brick red, the female yellowish brown.',
    },
    photo: {
      file: 'images/vagrant-darter.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Sympetrum vulgatum LC284.jpg',
    },
  },
  {
    id: 'common-blue-damselfly',
    latin: 'Enallagma cyathigerum',
    kind: 'dragonfly',
    name: { fi: 'Okatytönkorento', sv: 'Sjöflickslända', en: 'Common blue damselfly' },
    fact: {
      fi: 'Kirkkaansininen, mustakuvioinen hento korento, joka lentelee joukoittain avoveden yllä.',
      sv: 'En späd klarblå flickslända med svarta teckningar som flyger i mängder över öppet vatten.',
      en: 'A slender bright blue damselfly with black markings that flies in numbers over open water.',
    },
    photo: {
      file: 'images/common-blue-damselfly.webp',
      credit: 'Zampel, CC BY-SA 3.0',
      source: 'File:Enallagma cyathigerum-ZIMGP1037.jpg',
    },
  },
  {
    id: 'blue-tailed-damselfly',
    latin: 'Ischnura elegans',
    kind: 'dragonfly',
    name: { fi: 'Hoikkatytönkorento', sv: 'Större kustflickslända', en: 'Blue-tailed damselfly' },
    fact: {
      fi: 'Musta, ohut korento, jonka takaruumiin kärjessä on yksi kirkkaansininen jaoke kuin takavalo.',
      sv: 'En smal svart flickslända med ett klarblått segment längst bak, som ett bakljus.',
      en: 'A thin black damselfly with one bright blue segment near the tip, like a tail light.',
    },
    photo: {
      file: 'images/blue-tailed-damselfly.webp',
      credit: 'Charles J. Sharp, CC BY-SA 3.0',
      source: 'File:Blue-tailed damselfly (Ischnura elegans) male adult.jpg',
    },
  },
  {
    id: 'red-eyed-damselfly',
    latin: 'Erythromma najas',
    kind: 'dragonfly',
    name: { fi: 'Isotytönkorento', sv: 'Större rödögonflickslända', en: 'Red-eyed damselfly' },
    fact: {
      fi: 'Tukeva tytönkorento, jonka koiraalla on viininpunaiset silmät. Istuu usein lumpeenlehdillä.',
      sv: 'En kraftig flickslända där hanen har vinröda ögon. Sitter ofta på näckrosblad.',
      en: 'A sturdy damselfly; the male has wine-red eyes. It often sits on water-lily leaves.',
    },
    photo: {
      file: 'images/red-eyed-damselfly.webp',
      credit: 'Loz (L. B. Tettenborn), CC BY-SA 3.0',
      source: 'File:Erythromma najas 4(loz).jpg',
    },
  },
  {
    id: 'white-legged-damselfly',
    latin: 'Platycnemis pennipes',
    kind: 'dragonfly',
    name: { fi: 'Sulkakoipikorento', sv: 'Flodflickslända', en: 'White-legged damselfly' },
    fact: {
      fi: 'Vaaleansininen korento, jonka säärät ovat leveät, valkoiset ja sulkamaiset.',
      sv: 'En ljusblå flickslända med breda, vita och fjäderlika ben.',
      en: 'A pale blue damselfly with broad, white, feather-like legs.',
    },
    photo: {
      file: 'images/white-legged-damselfly.webp',
      credit: 'Jörg Hempel, CC BY-SA 3.0 de',
      source: 'File:Platycnemis pennipes LC0344.jpg',
    },
  },
  {
    id: 'hermit-beetle',
    latin: 'Osmoderma eremita',
    kind: 'beetle',
    name: { fi: 'Erakkokuoriainen', sv: 'Läderbagge', en: 'Hermit beetle' },
    fact: {
      fi: 'Suuri kiiltävän ruskeanmusta kuoriainen, joka elää onttojen tammien ja vaahteroiden sisällä. Koiras tuoksuu persikalta.',
      sv: 'En stor glänsande brunsvart skalbagge som lever inuti ihåliga ekar och lönnar. Hanen doftar persika.',
      en: 'A large, shiny brownish-black beetle that lives inside hollow oaks and maples. The male smells of peaches.',
    },
    photo: {
      file: 'images/hermit-beetle.webp',
      credit: 'Siga, public domain',
      source: 'File:Osmoderma eremita female.jpg',
    },
  },
  {
    id: 'flat-bark-beetle',
    latin: 'Cucujus cinnaberinus',
    kind: 'beetle',
    name: { fi: 'Punahärö', sv: 'Cinnoberbagge', en: 'Cinnabar flat bark beetle' },
    fact: {
      fi: 'Tulipunainen, hyvin litteä kuoriainen, joka elää kuolleiden puiden kuoren alla.',
      sv: 'En eldröd, mycket platt skalbagge som lever under barken på döda träd.',
      en: 'A fiery red, very flat beetle that lives under the bark of dead trees.',
    },
    photo: {
      file: 'images/flat-bark-beetle.webp',
      credit: 'Siga, CC BY-SA 3.0',
      source: 'File:Cucujus cinnaberinus side.jpg',
    },
  },
  {
    id: 'great-capricorn-beetle',
    latin: 'Cerambyx cerdo',
    kind: 'beetle',
    name: { fi: 'Sankarijäärä', sv: 'Större ekbock', en: 'Great capricorn beetle' },
    unverified: ['fi'],
    fact: {
      fi: 'Yksi Euroopan suurimmista jääristä. Musta, ja koiraan tuntosarvet ovat ruumista pidemmät. Elää vanhoissa tammissa.',
      sv: 'En av Europas största långhorningar. Svart, och hanens antenner är längre än kroppen. Lever i gamla ekar.',
      en: 'One of Europe\'s largest longhorn beetles. It is black, with antennae longer than the body in males, and lives in old oaks.',
    },
    photo: {
      file: 'images/great-capricorn-beetle.webp',
      credit: 'Orchi, CC BY-SA 3.0',
      source: 'File:Cerambyx cerdo Saarland 2012-05-17 004.jpg',
    },
  },
  {
    id: 'four-banded-longhorn',
    latin: 'Leptura quadrifasciata',
    kind: 'beetle',
    name: { fi: 'Nelivyöjäärä', sv: 'Fyrbandad blombock', en: 'Four-banded longhorn beetle' },
    fact: {
      fi: 'Musta jäärä, jonka peitinsiivissä on neljä keltaista poikkijuovaa. Vierailee kukissa.',
      sv: 'En svart långhorning med fyra gula tvärband på täckvingarna. Besöker blommor.',
      en: 'A black longhorn beetle with four yellow bands on its wing cases. It visits flowers.',
    },
    photo: {
      file: 'images/four-banded-longhorn.webp',
      credit: 'E rulez, CC BY-SA 3.0',
      source: 'File:Leptura quadrifasciata1 2006-07-07.JPG',
    },
  },
  {
    id: 'red-longhorn-beetle',
    latin: 'Stictoleptura rubra',
    kind: 'beetle',
    name: { fi: 'Rusokukkajäärä', sv: 'Gulröd blombock', en: 'Red-brown longhorn beetle' },
    fact: {
      fi: 'Jäärä, jonka naaras on punainen ja koiras kellanruskea. Näkyy kesällä putkikasvien kukilla.',
      sv: 'En långhorning där honan är röd och hanen gulbrun. Ses på flockblommiga växter på sommaren.',
      en: 'A longhorn beetle; the female is red and the male yellowish brown. It is seen on umbel flowers in summer.',
    },
    photo: {
      file: 'images/red-longhorn-beetle.webp',
      credit: 'Guido Gerding, CC BY-SA 3.0',
      source: 'File:XN Stictoleptura rubra 01.jpg',
    },
  },
  {
    id: 'garden-chafer',
    latin: 'Phyllopertha horticola',
    kind: 'beetle',
    name: { fi: 'Tarhaturilas', sv: 'Trädgårdsborre', en: 'Garden chafer' },
    fact: {
      fi: 'Pieni kuoriainen, jolla on ruskeat peitinsiivet ja metallinvihreä pää. Toukat syövät nurmikon juuria.',
      sv: 'En liten skalbagge med bruna täckvingar och metallgrönt huvud. Larverna äter gräsrötter.',
      en: 'A small beetle with brown wing cases and a metallic green head. Its grubs eat grass roots.',
    },
    photo: {
      file: 'images/garden-chafer.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Phyllopertha horticola on Aegopodium podagraria.jpg',
    },
  },
  {
    id: 'blister-beetle',
    latin: 'Meloe violaceus',
    kind: 'beetle',
    name: { fi: 'Sinitoukohärkä', sv: 'Violett majbagge', en: 'Violet oil beetle' },
    fact: {
      fi: 'Kömpelö sinimusta kuoriainen, jolla on lyhyet peitinsiivet. Erittää myrkyllistä öljyistä nestettä. Älä koske.',
      sv: 'En klumpig blåsvart skalbagge med korta täckvingar. Avger en giftig oljig vätska. Rör den inte.',
      en: 'A clumsy blue-black beetle with short wing cases. It releases a poisonous oily fluid. Do not touch.',
    },
    photo: {
      file: 'images/blister-beetle.webp',
      credit: 'Siga, CC BY-SA 3.0',
      source: 'File:Meloe violaceus up.jpg',
    },
  },
  {
    id: 'spruce-bark-beetle',
    latin: 'Ips typographus',
    kind: 'beetle',
    name: { fi: 'Kirjanpainaja', sv: 'Granbarkborre', en: 'European spruce bark beetle' },
    fact: {
      fi: 'Noin puolisenttinen kuoriainen, joka voi tappaa kokonaisia kuusikoita. Toukat kaivertavat kuoren alle käytäväkuvioita.',
      sv: 'En halvcentimeterstor skalbagge som kan döda hela granskogar. Larverna gnager mönster av gångar under barken.',
      en: 'A half-centimetre beetle that can kill whole spruce stands. Its larvae carve patterned galleries under the bark.',
    },
    photo: {
      file: 'images/spruce-bark-beetle.webp',
      credit: 'Gilles San Martin, CC BY-SA 2.0',
      source: 'File:Ips typographus (female).jpg',
    },
  },
  {
    id: 'soldier-beetle',
    latin: 'Rhagonycha fulva',
    kind: 'beetle',
    name: { fi: 'Tarhasylkikuoriainen', sv: 'Prästbagge', en: 'Common red soldier beetle' },
    fact: {
      fi: 'Oranssi, pehmeäkuorinen kuoriainen, jonka siipien kärjet ovat mustat. Yleinen loppukesän kukilla.',
      sv: 'En orange, mjuk skalbagge med svarta vingspetsar. Vanlig på blommor på sensommaren.',
      en: 'An orange, soft-bodied beetle with black wing tips. It is common on flowers in late summer.',
    },
    photo: {
      file: 'images/soldier-beetle.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Cantharidae - Rhagonycha fulva (mating).JPG',
    },
  },
  {
    id: 'cardinal-beetle',
    latin: 'Pyrochroa coccinea',
    kind: 'beetle',
    name: { fi: 'Punahelokuoriainen', sv: 'Stor kardinalbagge', en: 'Black-headed cardinal beetle' },
    fact: {
      fi: 'Kirkkaanpunainen, litteähkö kuoriainen, jolla on musta pää ja kampamaiset tuntosarvet.',
      sv: 'En klarröd, ganska platt skalbagge med svart huvud och kamlika antenner.',
      en: 'A bright red, flattish beetle with a black head and comb-like antennae.',
    },
    photo: {
      file: 'images/cardinal-beetle.webp',
      credit: 'Bj.schoenmakers, CC0',
      source: 'File:Pyrochroa coccinea, (Cardinal Beetle), Arnhem-zuid, The Netherlands.jpg',
    },
  },
  {
    id: 'ant-beetle',
    latin: 'Thanasimus formicarius',
    kind: 'beetle',
    name: { fi: 'Isomuurahaiskuoriainen', sv: 'Myrbagge', en: 'Ant beetle' },
    fact: {
      fi: 'Muurahaisen näköinen punamusta kuoriainen, jolla on valkoisia juovia. Saalistaa kaarnakuoriaisia.',
      sv: 'En myrliknande rödsvart skalbagge med vita band. Jagar barkborrar.',
      en: 'An ant-like red and black beetle with white bands. It hunts bark beetles.',
    },
    photo: {
      file: 'images/ant-beetle.webp',
      credit: 'Gilles San Martin, CC BY-SA 4.0',
      source: 'File:Thanasimus formicarius 316188324.jpg',
    },
  },
  {
    id: 'eyed-ladybird',
    latin: 'Anatis ocellata',
    kind: 'beetle',
    name: { fi: 'Isopirkko', sv: 'Ögonfläckig nyckelpiga', en: 'Eyed ladybird' },
    fact: {
      fi: 'Pohjolan suurin leppäkerttu. Mustien pisteiden ympärillä on vaaleat renkaat.',
      sv: 'Nordens största nyckelpiga. De svarta prickarna har ljusa ringar.',
      en: 'The largest ladybird of northern Europe. Its black spots are ringed with pale yellow.',
    },
    photo: {
      file: 'images/eyed-ladybird.webp',
      credit: 'Kulac, CC BY-SA 3.0',
      source: 'File:Anatis ocellata10.jpg',
    },
  },
  {
    id: 'twenty-two-spot-ladybird',
    latin: 'Psyllobora vigintiduopunctata',
    kind: 'beetle',
    name: { fi: 'Ahopirkko', sv: 'Tjugotvåprickig nyckelpiga', en: 'Twenty-two-spot ladybird' },
    fact: {
      fi: 'Pieni sitruunankeltainen leppäkerttu, jolla on 22 mustaa pistettä. Syö härmäsieniä.',
      sv: 'En liten citrongul nyckelpiga med 22 svarta prickar. Äter mjöldagg.',
      en: 'A small lemon-yellow ladybird with 22 black spots. It eats mildew.',
    },
    photo: {
      file: 'images/twenty-two-spot-ladybird.webp',
      credit: 'Olei, CC BY-SA 3.0',
      source: 'File:Thea.vigintiduopunctata.7231.jpg',
    },
  },
  {
    id: 'alder-leaf-beetle',
    latin: 'Agelastica alni',
    kind: 'beetle',
    name: { fi: 'Idänlehtikuoriainen', sv: 'Allövbagge', en: 'Alder leaf beetle' },
    fact: {
      fi: 'Kiiltävän sinimusta pieni kuoriainen, joka syö leppien lehdet reikäisiksi.',
      sv: 'En liten glänsande blåsvart skalbagge som äter hål i alarnas blad.',
      en: 'A small, shiny blue-black beetle that eats holes in alder leaves.',
    },
    photo: {
      file: 'images/alder-leaf-beetle.webp',
      credit: 'Felix Grimm, CC BY-SA 3.0',
      source: 'File:Agelastica alni.jpg',
    },
  },
  {
    id: 'carpenter-ant',
    latin: 'Camponotus herculeanus',
    name: { fi: 'Hevosmuurahainen', sv: 'Hushästmyra', en: 'Carpenter ant' },
    fact: {
      fi: 'Pohjolan suurimpia muurahaisia, musta ja keskiruumiiltaan punaruskea. Kaivertaa pesänsä puuhun.',
      sv: 'En av Nordens största myror, svart med rödbrun mellankropp. Gnager sitt bo i trä.',
      en: 'One of the largest ants of the North, black with a reddish-brown middle. It carves its nest in wood.',
    },
    photo: {
      file: 'images/carpenter-ant.webp',
      credit: 'Philipp Hoenle, CC0',
      source: 'File:Camponotus herculeanus 283174788.jpg',
    },
  },
  {
    id: 'median-wasp',
    latin: 'Dolichovespula media',
    kind: 'bee',
    name: { fi: 'Pensasampiainen', sv: 'Buskgeting', en: 'Median wasp' },
    fact: {
      fi: 'Suurikokoinen ampiainen, joka ripustaa paperisen pesänsä pensaaseen.',
      sv: 'En stor geting som hänger sitt pappersbo i en buske.',
      en: 'A large wasp that hangs its papery nest in a bush.',
    },
    photo: {
      file: 'images/median-wasp.webp',
      credit: 'Pjt56, CC BY-SA 4.0',
      source: 'File:Dolichovespula media-pjt1.jpg',
    },
  },
  {
    id: 'early-bumblebee',
    latin: 'Bombus pratorum',
    kind: 'bee',
    name: { fi: 'Pensaskimalainen', sv: 'Ängshumla', en: 'Early bumblebee' },
    fact: {
      fi: 'Pieni, aikaisin keväällä liikkeellä oleva kimalainen, jonka takaruumiin kärki on oranssi.',
      sv: 'En liten humla som är tidigt ute på våren, med orange bakkroppsspets.',
      en: 'A small bumblebee active early in spring, with an orange tip to its abdomen.',
    },
    photo: {
      file: 'images/early-bumblebee.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Bourdon des prés sur un ris jaune.jpg',
    },
  },
  {
    id: 'white-tailed-bumblebee',
    latin: 'Bombus lucorum',
    kind: 'bee',
    name: { fi: 'Mantukimalainen', sv: 'Ljus jordhumla', en: 'White-tailed bumblebee' },
    fact: {
      fi: 'Kimalainen, jolla on kaksi sitruunankeltaista vyötä ja puhtaanvalkoinen perä.',
      sv: 'En humla med två citrongula band och rent vit bakdel.',
      en: 'A bumblebee with two lemon-yellow bands and a pure white tail.',
    },
    photo: {
      file: 'images/white-tailed-bumblebee.webp',
      credit: 'Ivar Leidus, CC BY-SA 4.0',
      source: 'File:Bombus lucorum - Epilobium angustifolium - Keila.jpg',
    },
  },
  {
    id: 'great-yellow-bumblebee',
    latin: 'Bombus distinguendus',
    kind: 'bee',
    name: { fi: 'Kirjokimalainen', sv: 'Klöverhumla', en: 'Great yellow bumblebee' },
    fact: {
      fi: 'Suuri, lähes kokonaan olkikeltainen kimalainen, jolla on musta vyö siipien välissä.',
      sv: 'En stor, nästan helt halmgul humla med svart band mellan vingarna.',
      en: 'A large, almost entirely straw-yellow bumblebee with a black band between its wings.',
    },
    photo: {
      file: 'images/great-yellow-bumblebee.webp',
      credit: 'Arnstein Staverløkk/Norsk institutt for naturforskning, CC BY 3.0',
      source: 'File:Bombus distinguendus1.jpg',
    },
  },
  {
    id: 'deer-ked',
    latin: 'Lipoptena cervi',
    name: { fi: 'Hirvikärpänen', sv: 'Älgfluga', en: 'Deer ked' },
    unverified: ['sv'],
    fact: {
      fi: 'Litteä, sitkeä kärpänen, joka imee hirven verta. Takertuu syksyllä hiuksiin ja pudottaa siipensä.',
      sv: 'En platt, seg fluga som suger blod av älg. Fastnar i håret på hösten och fäller vingarna.',
      en: 'A flat, tough fly that sucks the blood of elk. In autumn it clings to people\'s hair and sheds its wings.',
    },
    photo: {
      file: 'images/deer-ked.webp',
      credit: 'J. Roháček, ZooKeys 862, CC BY 4.0',
      source: 'File:Lipoptena cervi (10.3897-zookeys.862.25992) Figure 2.jpg',
    },
  },
  {
    id: 'housefly',
    latin: 'Musca domestica',
    name: { fi: 'Huonekärpänen', sv: 'Husfluga', en: 'Housefly' },
    fact: {
      fi: 'Harmaa kärpänen, jonka selässä on neljä tummaa juovaa. Elää ihmisen seurana kaikkialla maailmassa.',
      sv: 'En grå fluga med fyra mörka streck på ryggen. Lever nära människan i hela världen.',
      en: 'A grey fly with four dark stripes on its back. It lives alongside people all over the world.',
    },
    photo: {
      file: 'images/housefly.webp',
      credit: 'USDAgov, CC BY 2.0',
      source: 'File:Common house fly, Musca domestica.jpg',
    },
  },
  {
    id: 'hawthorn-shield-bug',
    latin: 'Acanthosoma haemorrhoidale',
    name: { fi: 'Tuomilude', sv: 'Hagtornsbärfis', en: 'Hawthorn shield bug' },
    fact: {
      fi: 'Vihreä kilpilude, jolla on punaruskea risti selässä ja terävät hartiat.',
      sv: 'En grön bärfis med rödbrunt kors på ryggen och spetsiga skuldror.',
      en: 'A green shield bug with a reddish-brown cross on its back and pointed shoulders.',
    },
    photo: {
      file: 'images/hawthorn-shield-bug.webp',
      credit: 'Pjt56, CC BY-SA 4.0',
      source: 'File:Acanthosoma haemorrhoidale-pjt4.jpg',
    },
  },
  {
    id: 'sloe-bug',
    latin: 'Dolycoris baccarum',
    name: { fi: 'Marjalude', sv: 'Hårig bärfis', en: 'Hairy shield bug' },
    fact: {
      fi: 'Karvainen, purppuranruskea lude, jonka tuntosarvet ovat raidalliset. Jättää marjoihin pahan maun.',
      sv: 'En luden, purpurbrun bärfis med randiga antenner. Ger bär en illa smakande doft.',
      en: 'A hairy, purplish-brown bug with striped antennae. It leaves a foul taste on berries.',
    },
    photo: {
      file: 'images/sloe-bug.webp',
      credit: 'Rui Andrade, Biodiversity Data Journal 9, CC BY 4.0',
      source: 'File:Dolycoris baccarum (10.3897-BDJ.9.e65314) Figure 1 e.jpeg',
    },
  },
  {
    id: 'common-froghopper',
    latin: 'Philaenus spumarius',
    name: { fi: 'Sylkikaskas', sv: 'Allmän spottstrit', en: 'Common froghopper' },
    fact: {
      fi: 'Pieni ruskea hyppijä, jonka toukka elää kasvin varrella "käensyljessä". Hyppää yli sata kertaa pituutensa.',
      sv: 'En liten brun hoppare vars nymf lever i "gökspott" på växter. Hoppar över hundra gånger sin längd.',
      en: 'A small brown jumper whose nymph lives in "cuckoo spit" on plants. It can leap over a hundred times its length.',
    },
    photo: {
      file: 'images/common-froghopper.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Meadow froghopper (Philaenus spumarius).JPG',
    },
  },
  {
    id: 'mole-cricket',
    latin: 'Gryllotalpa gryllotalpa',
    name: { fi: 'Maamyyräsirkka', sv: 'Mullvadssyrsa', en: 'European mole cricket' },
    fact: {
      fi: 'Maan alla kaivautuva iso sirkka, jolla on myyrän käpäliä muistuttavat etujalat.',
      sv: 'En stor syrsa som gräver under jorden med framben som liknar mullvadstassar.',
      en: 'A large cricket that burrows underground with front legs like a mole\'s paws.',
    },
    photo: {
      file: 'images/mole-cricket.webp',
      credit: 'Eszter Kovács, CC BY-SA 2.0 de',
      source: 'File:Gryllotalpa gryllotalpa vorne-oben.jpg',
    },
  },
  {
    id: 'rattle-grasshopper',
    latin: 'Psophus stridulus',
    name: { fi: 'Palosirkka', sv: 'Trumgräshoppa', en: 'Rattle grasshopper' },
    fact: {
      fi: 'Tumma heinäsirkka, joka paljastaa lentäessään kirkkaanpunaiset takasiivet ja rätisee kovaa.',
      sv: 'En mörk gräshoppa som i flykten visar klarröda bakvingar och smattrar högt.',
      en: 'A dark grasshopper that shows bright red hindwings in flight and makes a loud rattle.',
    },
    photo: {
      file: 'images/rattle-grasshopper.webp',
      credit: 'IKAl, CC BY-SA 3.0',
      source: 'File:IKAl 20100801 Psophus stridulus.jpg',
    },
  },
  {
    id: 'blue-winged-grasshopper',
    latin: 'Oedipoda caerulescens',
    name: { fi: 'Sinisiipisirkka', sv: 'Blåvingad sandgräshoppa', en: 'Blue-winged grasshopper' },
    unverified: ['fi'],
    fact: {
      fi: 'Hiekanvärinen heinäsirkka, jonka takasiivet välähtävät lennossa vaaleansinisinä.',
      sv: 'En sandfärgad gräshoppa vars bakvingar blixtrar ljusblått i flykten.',
      en: 'A sand-coloured grasshopper whose hindwings flash pale blue in flight.',
    },
    photo: {
      file: 'images/blue-winged-grasshopper.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Blue-winged grasshopper (Oedipoda caerulescens) male.jpg',
    },
  },
  {
    id: 'large-marsh-grasshopper',
    latin: 'Stethophyma grossum',
    name: { fi: 'Suosirkka', sv: 'Kärrgräshoppa', en: 'Large marsh grasshopper' },
    fact: {
      fi: 'Soiden ja kosteiden niittyjen suuri kellanvihreä heinäsirkka, jolla on punaista takareisissä.',
      sv: 'En stor gulgrön gräshoppa på myrar och fuktiga ängar med rött på baklåren.',
      en: 'A large yellow-green grasshopper of bogs and wet meadows with red on its hind legs.',
    },
    photo: {
      file: 'images/large-marsh-grasshopper.webp',
      credit: 'Frank Vassen from Brussels, Belgium, CC BY 2.0',
      source: 'File:Criquet ensanglanté (Stethophyma grossum) - accouplement, Parc de Woluwé, Bruxelles (50294784907).jpg',
    },
  },
  {
    id: 'german-cockroach',
    latin: 'Blattella germanica',
    name: { fi: 'Russakka', sv: 'Tysk kackerlacka', en: 'German cockroach' },
    fact: {
      fi: 'Vaaleanruskea torakka, jolla on kaksi tummaa juovaa niskakilvessä. Elää vain lämpimissä rakennuksissa.',
      sv: 'En ljusbrun kackerlacka med två mörka streck på halsskölden. Lever bara i varma byggnader.',
      en: 'A light brown cockroach with two dark stripes behind its head. It lives only in warm buildings.',
    },
    photo: {
      file: 'images/german-cockroach.webp',
      credit: 'Lmbuga, CC BY-SA 3.0',
      source: 'File:Blattodea. Cascuda. Santiago de Compostela 1.jpg',
    },
  },
  {
    id: 'american-cockroach',
    latin: 'Periplaneta americana',
    name: { fi: 'Amerikantorakka', sv: 'Amerikansk kackerlacka', en: 'American cockroach' },
    fact: {
      fi: 'Suuri punaruskea torakka, joka voi juosta yli metrin sekunnissa.',
      sv: 'En stor rödbrun kackerlacka som kan springa mer än en meter i sekunden.',
      en: 'A large reddish-brown cockroach that can run more than a metre a second.',
    },
    photo: {
      file: 'images/american-cockroach.webp',
      credit: 'Sputniktilt, CC BY-SA 3.0',
      source: 'File:Periplaneta americana 2013.jpg',
    },
  },
  {
    id: 'sand-digger-wasp',
    latin: 'Ammophila sabulosa',
    kind: 'bee',
    name: { fi: 'Hietahukka', sv: 'Sandstekel', en: 'Red-banded sand wasp' },
    unverified: ['fi'],
    fact: {
      fi: 'Hoikka musta pistiäinen, jolla on oranssi vyö. Hautaa lamautetun toukan hiekkaan jälkeläistensä ruoaksi.',
      sv: 'En smal svart stekel med orange band. Gräver ner en förlamad larv i sanden som mat åt sin avkomma.',
      en: 'A slender black wasp with an orange band. It buries a paralysed caterpillar in the sand as food for its young.',
    },
    photo: {
      file: 'images/sand-digger-wasp.webp',
      credit: 'Chiswick Chap, CC BY-SA 3.0',
      source: 'File:Sand Wasp Ammophila sabulosa on Hemp Agrimony Eupatorium cannabinum.JPG',
    },
  },
  {
    id: 'ashy-mining-bee',
    latin: 'Andrena cineraria',
    kind: 'bee',
    name: { fi: 'Harmaamaamehiläinen', sv: 'Sobersandbi', en: 'Ashy mining bee' },
    unverified: ['fi'],
    fact: {
      fi: 'Mustan ja vaaleanharmaan kirjava maamehiläinen, joka kaivaa pesänsä hiekkaan jo keväällä.',
      sv: 'Ett svart och ljusgrått sandbi som gräver sitt bo i sand redan på våren.',
      en: 'A black and pale grey bee that digs its nest in sandy ground in spring.',
    },
    photo: {
      file: 'images/ashy-mining-bee.webp',
      credit: 'Aiwok, CC BY-SA 3.0',
      source: 'File:Andrena cineraria 1.jpg',
    },
  },
  {
    id: 'common-darter',
    latin: 'Sympetrum striolatum',
    kind: 'dragonfly',
    name: { fi: 'Lännensyyskorento', sv: 'Större ängstrollslända', en: 'Common darter' },
    fact: {
      fi: 'Loppukesän sudenkorento, jonka jaloissa on keltainen juova. Koiras on punainen.',
      sv: 'En trollslända på sensommaren med gult streck längs benen. Hanen är röd.',
      en: 'A late-summer dragonfly with a yellow stripe along its legs. The male is red.',
    },
    photo: {
      file: 'images/common-darter.webp',
      credit: 'Loz (L. B. Tettenborn), CC BY-SA 3.0',
      source: 'File:Sympetrum striolatum 3(loz).jpg',
    },
  },
  {
    id: 'european-mantis',
    latin: 'Mantis religiosa',
    name: { fi: 'Rukoilijasirkka', sv: 'Europeisk bönsyrsa', en: 'European mantis' },
    unverified: ['fi'],
    fact: {
      fi: 'Vihreä tai ruskea saalistaja, joka odottaa etujalat koukussa kuin rukoillen. Naaras voi syödä koiraan.',
      sv: 'En grön eller brun jägare som väntar med böjda framben som i bön. Honan kan äta upp hanen.',
      en: 'A green or brown hunter that waits with folded front legs, as if praying. The female may eat the male.',
    },
    photo: {
      file: 'images/european-mantis.webp',
      credit: 'Alvesgaspar, CC BY-SA 3.0',
      source: 'File:Mantid August 2007-2.jpg',
    },
  },
  {
    id: 'niobe-fritillary',
    latin: 'Fabriciana niobe',
    kind: 'butterfly',
    name: { fi: 'Rinnehopeatäplä', sv: 'Hedpärlemorfjäril', en: 'Niobe fritillary' },
    fact: {
      fi: 'Oranssi täpläperhonen, jonka takasiiven alla on usein pieni keltainen, mustakeskinen täplä.',
      sv: 'En orange pärlemorfjäril som ofta har en liten gul fläck med svart kärna på bakvingens undersida.',
      en: 'An orange fritillary that often has a small yellow, black-centred spot on its hindwing underside.',
    },
    photo: {
      file: 'images/niobe-fritillary.webp',
      credit: 'Hectonichus, CC BY-SA 4.0',
      source: 'File:Nymphalidae - Argynnis niobe-001.JPG',
    },
  },
  {
    id: 'black-hairstreak',
    latin: 'Satyrium pruni',
    kind: 'butterfly',
    name: { fi: 'Tuominopsasiipi', sv: 'Busksnabbvinge', en: 'Black hairstreak' },
    fact: {
      fi: 'Ruskea perhonen, jonka takasiiven alla on oranssi vyö ja sen reunassa mustia pisteitä.',
      sv: 'En brun fjäril med orange band på bakvingens undersida, kantat av svarta prickar.',
      en: 'A brown butterfly with an orange band on its hindwing underside, edged with black spots.',
    },
    photo: {
      file: 'images/black-hairstreak.webp',
      credit: 'Klaus Selle MA, CC BY-SA 4.0',
      source: 'File:Satyrium pruni kds.jpg',
    },
  },
  {
    id: 'white-letter-hairstreak',
    latin: 'Satyrium w-album',
    kind: 'butterfly',
    name: { fi: 'Jalavanopsasiipi', sv: 'Almsnabbvinge', en: 'White-letter hairstreak' },
    fact: {
      fi: 'Jalavien perhonen, jonka siiven alapinnalla on valkoinen W-kirjain.',
      sv: 'En fjäril på almar med ett vitt W på vingens undersida.',
      en: 'A butterfly of elm trees with a white letter W on the underside of its wing.',
    },
    photo: {
      file: 'images/white-letter-hairstreak.webp',
      credit: 'Ian Kirk from Broadstone, Dorset, UK, CC BY 2.0',
      source: 'File:White Letter Hairstreak (9430716950).jpg',
    },
  },
  {
    id: 'northern-brown-argus',
    latin: 'Aricia artaxerxes',
    kind: 'butterfly',
    name: { fi: 'Lehtosinisiipi', sv: 'Midsommarblåvinge', en: 'Northern brown argus' },
    fact: {
      fi: 'Sinisiipi, joka onkin ruskea: siipien reunassa on rivi oransseja täpliä.',
      sv: 'En blåvinge som faktiskt är brun, med en rad orange fläckar längs vingkanten.',
      en: 'A member of the blues that is actually brown, with a row of orange spots along the wing edges.',
    },
    photo: {
      file: 'images/northern-brown-argus.webp',
      credit: 'Velela, CC BY-SA 3.0',
      source: 'File:Northern brown argus 1.JPG',
    },
  },
  {
    id: 'dingy-skipper',
    latin: 'Erynnis tages',
    kind: 'butterfly',
    name: { fi: 'Tummakirjosiipi', sv: 'Skogsvisslare', en: 'Dingy skipper' },
    unverified: ['fi'],
    fact: {
      fi: 'Vaatimaton harmaanruskea perhonen, joka paistattelee maassa siivet auki. Toukka syö keltamaitetta.',
      sv: 'En oansenlig gråbrun fjäril som solar sig på marken med öppna vingar. Larven äter käringtand.',
      en: 'A plain grey-brown butterfly that basks on the ground with open wings. Its caterpillar eats bird\'s-foot trefoil.',
    },
    photo: {
      file: 'images/dingy-skipper.webp',
      credit: 'Olei, CC BY-SA 3.0',
      source: 'File:Erynnis.tages.1858.jpg',
    },
  },
  {
    id: 'tau-emperor',
    latin: 'Aglia tau',
    kind: 'butterfly',
    name: { fi: 'Nastakehrääjä', sv: 'Nagelspinnare', en: 'Tau emperor' },
    fact: {
      fi: 'Oranssinruskea suuri kehrääjä, jonka jokaisessa siivessä on sininen silmätäplä ja siinä valkoinen T.',
      sv: 'En stor orangebrun spinnare med en blå ögonfläck på varje vinge och ett vitt T i den.',
      en: 'A large orange-brown moth with a blue eyespot on each wing, marked with a white T.',
    },
    photo: {
      file: 'images/tau-emperor.webp',
      credit: 'Didier Descouens, CC BY-SA 4.0',
      source: 'File:Aglia tau both sex.jpg',
    },
  },
  {
    id: 'large-white-faced-darter',
    latin: 'Leucorrhinia pectoralis',
    kind: 'dragonfly',
    name: { fi: 'Täplälampikorento', sv: 'Citronfläckad kärrtrollslända', en: 'Yellow-spotted whiteface' },
    fact: {
      fi: 'Tumma sudenkorento, jolla on valkoinen naama. Koiraan takaruumiissa on yksi kirkkaankeltainen täplä.',
      sv: 'En mörk trollslända med vitt ansikte. Hanen har en enda klargul fläck på bakkroppen.',
      en: 'A dark dragonfly with a white face. The male has a single bright yellow spot on his abdomen.',
    },
    photo: {
      file: 'images/large-white-faced-darter.webp',
      credit: 'Christian Fischer, CC BY-SA 3.0',
      source: 'File:LeucorrhiniaPectoralisMale2.jpg',
    },
  },
  {
    id: 'click-beetle',
    latin: 'Ampedus sanguineus',
    kind: 'beetle',
    name: { fi: 'Veriseppä', sv: 'Blodröd rödrock', en: 'Blood-red click beetle' },
    unverified: ['sv'],
    fact: {
      fi: 'Punasiipinen seppäkuoriainen. Selälleen joutuessaan se ponnahtaa ilmaan naksahtaen.',
      sv: 'En knäppare med röda täckvingar. Hamnar den på rygg kastar den sig upp i luften med ett knäpp.',
      en: 'A click beetle with red wing cases. If it lands on its back it flips into the air with a click.',
    },
    photo: {
      file: 'images/click-beetle.webp',
      credit: 'Trachemys, CC BY-SA 3.0',
      source: 'File:Ampedus sanguineus.jpg',
    },
  },
  {
    id: 'granulate-ground-beetle',
    latin: 'Carabus granulatus',
    kind: 'beetle',
    name: { fi: 'Nystykiitäjäinen', sv: 'Bronslöpare', en: 'Granulated ground beetle' },
    fact: {
      fi: 'Pronssinruskea maakiitäjäinen, jonka peitinsiivissä on harjanteita ja nystyrivejä. Saalistaa etanoita ja matoja.',
      sv: 'En bronsbrun jordlöpare med åsar och knölrader på täckvingarna. Jagar sniglar och maskar.',
      en: 'A bronze-brown ground beetle with ridges and rows of bumps on its wing cases. It hunts slugs and worms.',
    },
    photo: {
      file: 'images/granulate-ground-beetle.webp',
      credit: 'Siga, CC BY-SA 3.0',
      source: 'File:Carabus granulatus up.jpg',
    },
  },
  {
    id: 'leather-beetle',
    latin: 'Carabus coriaceus',
    kind: 'beetle',
    name: { fi: 'Nahkakiitäjäinen', sv: 'Läderlöpare', en: 'Leather beetle' },
    unverified: ['fi'],
    fact: {
      fi: 'Pohjolan suurin maakiitäjäinen, mattamusta ja ryppyinen kuin nahka. Ei osaa lentää.',
      sv: 'Nordens största jordlöpare, mattsvart och skrynklig som läder. Kan inte flyga.',
      en: 'The largest ground beetle of the North, matt black and wrinkled like leather. It cannot fly.',
    },
    photo: {
      file: 'images/leather-beetle.webp',
      credit: 'Holger Gröschl, CC BY-SA 2.0 de',
      source: 'File:Carabus coriaceus1.jpg',
    },
  },
  {
    id: 'burying-beetle-black',
    latin: 'Nicrophorus humator',
    kind: 'beetle',
    name: { fi: 'Mustaturkkilo', sv: 'Svart dödgrävare', en: 'Black burying beetle' },
    fact: {
      fi: 'Suuri musta kuoriainen, joka hautaa pikkueläinten raadot toukkiensa ruoaksi.',
      sv: 'En stor svart skalbagge som gräver ner döda smådjur som mat åt sina larver.',
      en: 'A large black beetle that buries dead small animals as food for its larvae.',
    },
    photo: {
      file: 'images/burying-beetle-black.webp',
      credit: 'Kulac, CC BY-SA 3.0',
      source: 'File:Nicrophorus humator01.jpg',
    },
  },
  {
    id: 'yellow-dung-fly',
    latin: 'Scathophaga stercoraria',
    name: { fi: 'Keltasontakärpänen', sv: 'Dyngfluga', en: 'Yellow dung fly' },
    unverified: ['fi'],
    fact: {
      fi: 'Karvainen kullankeltainen kärpänen, jota tapaa tuoreelta lehmänlannalta. Aikuinen saalistaa muita kärpäsiä.',
      sv: 'En luden guldgul fluga som finns på färsk kospillning. Den vuxna jagar andra flugor.',
      en: 'A furry golden-yellow fly found on fresh cow dung. The adult hunts other flies.',
    },
    photo: {
      file: 'images/yellow-dung-fly.webp',
      credit: 'Luc Viatour, CC BY-SA 3.0',
      source: 'File:Scatophaga stercoraria 1 Luc Viatour.jpg',
    },
  },
  {
    id: 'dark-giant-horsefly',
    latin: 'Tabanus sudeticus',
    name: { fi: 'Tummanautapaarma', sv: 'Stor nötbroms', en: 'Dark giant horsefly' },
    unverified: ['sv'],
    fact: {
      fi: 'Yksi Euroopan suurimmista kärpäsistä, jopa 2,5 senttiä. Naaras imee karjan ja hevosten verta.',
      sv: 'En av Europas största flugor, upp till 2,5 centimeter. Honan suger blod av boskap och hästar.',
      en: 'One of Europe\'s largest flies, up to 2.5 centimetres long. The female sucks the blood of cattle and horses.',
    },
    photo: {
      file: 'images/dark-giant-horsefly.webp',
      credit: 'Kulac, CC BY-SA 3.0',
      source: 'File:Tabanus sudeticus02.jpg',
    },
  },
  {
    id: 'dock-bug',
    latin: 'Coreus marginatus',
    name: { fi: 'Pallelude', sv: 'Syrskinnbagge', en: 'Dock bug' },
    unverified: ['sv'],
    fact: {
      fi: 'Ruskea, leveätakaruumiinen lude, joka elää suolaheinillä ja hierakoilla.',
      sv: 'En brun skinnbagge med bred bakkropp som lever på syror och skräppor.',
      en: 'A brown bug with a broad abdomen that lives on docks and sorrels.',
    },
    photo: {
      file: 'images/dock-bug.webp',
      credit: 'JackyM59, CC BY-SA 4.0',
      source: 'File:Corée marginée (Coreus marginatus).jpg',
    },
  },
  {
    id: 'cloudless-sulphur',
    latin: 'Phoebis sennae',
    kind: 'butterfly',
    name: { fi: 'Keltaviuhto', sv: 'Molnfri svavelfjäril', en: 'Cloudless sulphur' },
    unverified: ['sv'],
    fact: {
      fi: 'Suuri sitruunankeltainen perhonen, joka käy mielellään punaisissa kukissa. Vaeltaa syksyllä etelään.',
      sv: 'En stor citrongul fjäril som gärna besöker röda blommor. Vandrar söderut på hösten.',
      en: 'A large lemon-yellow butterfly that likes red flowers. It migrates south in autumn.',
    },
    photo: {
      file: 'images/cloudless-sulphur.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Cloudless sulphur (Phoebis sennae sennae) male underside.JPG',
    },
  },
  {
    id: 'wheel-bug',
    latin: 'Arilus cristatus',
    name: { fi: 'Ratasryövärilude', sv: 'Hjulskinnbagge', en: 'Wheel bug' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Suuri petolude, jonka selässä on hammasrattaan näköinen harja. Pisto on hyvin kivulias.',
      sv: 'En stor rovskinnbagge med en kam som ett kugghjul på ryggen. Sticket är mycket smärtsamt.',
      en: 'A large predatory bug with a crest like a cogwheel on its back. Its bite is very painful.',
    },
    photo: {
      file: 'images/wheel-bug.webp',
      credit: 'Ryan Kaldari, public domain',
      source: 'File:Arilus cristatus Kaldari 02.jpg',
    },
  },
];
