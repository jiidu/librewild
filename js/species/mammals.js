/* Mammals. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */
/* Uses: bg, hedgehog, quad, rnd, seal (draw.js) */

const MAMMALS = [
  {
    id: 'red-fox',
    latin: 'Vulpes vulpes',
    kind: 'canid',
    name: { fi: 'Kettu', sv: 'Rödräv', en: 'Red fox' },
    fact: {
      fi: 'Oranssinruskea turkki, mustat jalat ja tuuhea häntä, jonka pää on valkoinen.',
      sv: 'Orangebrun päls, svarta ben och en yvig svans med vit spets.',
      en: 'Orange-brown fur, black legs and a bushy tail with a white tip.',
    },
    photo: {
      file: 'images/red-fox.webp',
      credit: 'ClaudiaTen, CC BY-SA 4.0',
      source: 'File:Portrait of a red fox in Rautas fjällurskog (4×3).jpg',
    },
    sound: {
      file: 'sounds/red-fox.mp3',
      credit: 'Jugrü, CC BY-SA 3.0',
      source: 'File:Bellender Fuchs.ogg',
    },
    draw: () => quad({
      body: '#cf6a2c',
      legC: '#2a1d17',
      legLen: 55,
      rx: 82,
      ry: 30,
      hr: 25,
      ear: 'big',
      earIn: '#2a1d17',
      snout: 'long',
      muzzle: '#f6efe6',
      chest: '#f6efe6',
      tail: 'bushy',
      tailTip: '#fafafa',
    }),
  },
  {
    id: 'eurasian-lynx',
    latin: 'Lynx lynx',
    name: { fi: 'Ilves', sv: 'Lodjur', en: 'Eurasian lynx' },
    fact: {
      fi: 'Täplikäs kissaeläin. Korvissa mustat tupsut ja lyhyessä hännässä musta pää.',
      sv: 'Ett fläckigt kattdjur med svarta örontofsar och svart spets på den korta svansen.',
      en: 'A spotted cat with black ear tufts and a black tip on its short tail.',
    },
    photo: {
      file: 'images/eurasian-lynx.webp',
      credit: 'Noah.schuldt, CC BY-SA 4.0',
      source: 'File:Luchs187.jpg',
    },
    draw: () => quad({
      body: '#c9a57a',
      belly: '#efe4d2',
      spots: '#6e4f30',
      legLen: 68,
      rx: 78,
      ry: 34,
      hr: 27,
      ear: 'tuft',
      earIn: '#3a2a20',
      snout: 'short',
      muzzle: '#f2eadc',
      ruff: '#efe4d2',
      tail: 'short',
      tailTip: '#1a1410',
      bg: 'snow',
    }),
  },
  {
    id: 'brown-bear',
    latin: 'Ursus arctos',
    name: { fi: 'Karhu', sv: 'Brunbjörn', en: 'Brown bear' },
    fact: {
      fi: 'Suomen kansalliseläin. Iso ruskea eläin, jonka hartioilla on kyhmy ja jolla on pyöreät korvat.',
      sv: 'Finlands nationaldjur. Ett stort brunt djur med puckel över skuldrorna och runda öron.',
      en: 'Finland\'s national animal. A large brown animal with a shoulder hump and round ears.',
    },
    photo: {
      file: 'images/brown-bear.webp',
      credit: 'Robert F. Tobler, CC BY-SA 4.0',
      source: 'File:Kamchatka Brown Bear near Dvuhyurtochnoe on 2015-07-23.jpg',
    },
    sound: {
      file: 'sounds/brown-bear.mp3',
      credit: 'NPS & MSU Acoustic Atlas (Yellowstone), public domain',
      source: 'File:Yellowstone sound library - Grizzly Bears Roar - 001.mp3',
    },
    draw: () => quad({
      body: '#6b4426',
      legC: '#4a2d18',
      legLen: 52,
      rx: 100,
      ry: 50,
      hr: 32,
      hump: 1,
      ear: 'round',
      snout: 'mid',
      snoutC: '#8a5e3a',
      tail: 'stub',
    }),
  },
  {
    id: 'moose',
    latin: 'Alces alces',
    kind: 'deer',
    name: { fi: 'Hirvi', sv: 'Älg', en: 'Moose' },
    fact: {
      fi: 'Suurin hirvieläin. Pitkät vaaleat jalat, roikkuva turpa, kaulan alla "parta" ja koiraalla lapiomaiset sarvet.',
      sv: 'Det största hjortdjuret. Långa ljusa ben, hängande mule, ett "skägg" under halsen och hos hanen skovelformade horn.',
      en: 'The largest deer. Long pale legs, an overhanging muzzle, a "beard" under the throat and, in males, broad palmate antlers.',
    },
    photo: {
      file: 'images/moose.webp',
      credit: 'Ryan Hagerty, Public domain',
      source: 'File:A male moose takes a rest in a field during a light rainshower.jpg',
    },
    draw: () => quad({
      body: '#3b2a1e',
      legC: '#b7a88f',
      legLen: 104,
      rx: 92,
      ry: 40,
      hr: 26,
      hump: .9,
      ear: 'big',
      snout: 'moose',
      antler: 'palm',
      dewlap: 1,
      drop: 14,
      tail: 'stub',
    }),
  },
  {
    id: 'reindeer',
    latin: 'Rangifer tarandus',
    kind: 'deer',
    name: { fi: 'Poro', sv: 'Ren', en: 'Reindeer' },
    fact: {
      fi: 'Harmaanruskea, kaula vaalea. Sekä naarailla että uroksilla on haarautuvat sarvet.',
      sv: 'Gråbrun med ljus hals. Både honor och hanar har grenade horn.',
      en: 'Grey-brown with a pale neck. Both females and males have branching antlers.',
    },
    photo: {
      file: 'images/reindeer.webp',
      credit: 'Alexandre Buisse (Nattfodd), CC BY-SA 3.0',
      source: 'File:20070818-0001-strolling reindeer.jpg',
    },
    draw: () => quad({
      body: '#7b6a58',
      neck: '#e9e2d6',
      mane: '#f2ede4',
      belly: '#e8e0d0',
      legC: '#4e4034',
      legLen: 82,
      rx: 82,
      ry: 36,
      hr: 24,
      antler: 'branch',
      snout: 'mid',
      tail: 'stub',
      tailC: '#f2ede4',
      bg: 'snow',
    }),
  },
  {
    id: 'red-squirrel',
    latin: 'Sciurus vulgaris',
    kind: 'rodent',
    name: { fi: 'Orava', sv: 'Ekorre', en: 'Red squirrel' },
    fact: {
      fi: 'Pieni jyrsijä, jolla on tuuhea häntä ja talvella korvatupsut. Vatsa on valkoinen.',
      sv: 'En liten gnagare med yvig svans och på vintern örontofsar. Buken är vit.',
      en: 'A small rodent with a bushy tail and, in winter, ear tufts. The belly is white.',
    },
    photo: {
      file: 'images/red-squirrel.webp',
      credit: 'Peter Trimming, CC BY 2.0',
      source: 'File:Squirrel posing.jpg',
    },
    draw: () => quad({
      scale: 1.5,
      body: '#b4532a',
      belly: '#f6efe4',
      legLen: 20,
      rx: 40,
      ry: 24,
      hr: 18,
      ear: 'tuft',
      snout: 'short',
      chest: '#f6efe4',
      tail: 'curl',
      tailC: '#a84a24',
      whisk: 1,
    }),
  },
  {
    id: 'mountain-hare',
    latin: 'Lepus timidus',
    name: { fi: 'Metsäjänis', sv: 'Skogshare', en: 'Mountain hare' },
    fact: {
      fi: 'Talvella lumivalkoinen, mutta korvien kärjet pysyvät mustina.',
      sv: 'Snövit på vintern, men örontopparna förblir svarta.',
      en: 'Snow-white in winter, but the ear tips stay black.',
    },
    photo: {
      file: 'images/mountain-hare.webp',
      credit: 'Правительство Волгоградской области, CC BY-SA 3.0',
      source: 'File:Lepus timidus in Volgograd Oblast.jpg',
    },
    draw: () => quad({
      scale: 1.4,
      body: '#f6f6f3',
      legLen: 26,
      rx: 58,
      ry: 32,
      hr: 20,
      ear: 'long',
      earTip: '#151515',
      snout: 'short',
      tail: 'stub',
      bg: 'snow',
      whisk: 1,
    }),
  },
  {
    id: 'european-hedgehog',
    latin: 'Erinaceus europaeus',
    name: { fi: 'Siili', sv: 'Igelkott', en: 'European hedgehog' },
    fact: {
      fi: 'Selkä on täynnä piikkejä. Käpertyy uhattuna palloksi.',
      sv: 'Ryggen är täckt av taggar. Rullar ihop sig till en boll när den hotas.',
      en: 'The back is covered in spines. Rolls into a ball when threatened.',
    },
    photo: {
      file: 'images/european-hedgehog.webp',
      credit: 'Michael Gäbler, CC BY-SA 3.0',
      source: 'File:Erinaceus europaeus (Linnaeus, 1758).jpg',
    },
    sound: {
      file: 'sounds/european-hedgehog.mp3',
      credit: 'Richard Huber, CC BY-SA 4.0',
      source: 'File:Braunigel Drohgeräusche.ogg',
    },
    draw: function hedgehog() {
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
    },
  },
  {
    id: 'grey-wolf',
    latin: 'Canis lupus',
    kind: 'canid',
    name: { fi: 'Susi', sv: 'Varg', en: 'Grey wolf' },
    fact: {
      fi: 'Harmaa, pitkäjalkainen koiraeläin. Häntä roikkuu alas.',
      sv: 'Ett grått, långbent hunddjur. Svansen hänger nedåt.',
      en: 'A grey, long-legged canid. The tail hangs down.',
    },
    photo: {
      file: 'images/grey-wolf.webp',
      credit: 'Mas3cf, CC BY-SA 4.0',
      source: 'File:Eurasian wolf 2.jpg',
    },
    sound: {
      file: 'sounds/grey-wolf.mp3',
      credit: 'U.S. Fish and Wildlife Service, public domain',
      source: 'File:Wolf howls.ogg',
    },
    draw: () => quad({
      body: '#8d8478',
      saddle: '#5e574e',
      belly: '#ddd6ca',
      legC: '#a39a8c',
      legLen: 72,
      rx: 86,
      ry: 33,
      hr: 26,
      ear: 'point',
      snout: 'long',
      muzzle: '#e9e3d8',
      chest: '#ddd6ca',
      tail: 'down',
      tailTip: '#3a342e',
      bg: 'snow',
    }),
  },
  {
    id: 'european-badger',
    latin: 'Meles meles',
    kind: 'mustelid',
    name: { fi: 'Mäyrä', sv: 'Grävling', en: 'European badger' },
    fact: {
      fi: 'Harmaa ja lyhytjalkainen. Valkoisessa päässä on kaksi mustaa juovaa.',
      sv: 'Grå och kortbent. Två svarta ränder på det vita huvudet.',
      en: 'Grey and short-legged. Two black stripes on the white head.',
    },
    photo: {
      file: 'images/european-badger.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:European badger (Meles meles taxus) Drenthe.jpg',
    },
    sound: {
      file: 'sounds/european-badger.mp3',
      credit: 'Aubrey John Williams / The British Library, CC BY-SA 4.0',
      source: 'File:European Badger (Meles meles) (W1CDR0001490 BD4).ogg',
    },
    draw: () => quad({
      body: '#8f8f8f',
      legC: '#1d1d1d',
      head: '#f2f2f2',
      stripes: 1,
      legLen: 24,
      rx: 84,
      ry: 36,
      hr: 24,
      ear: 'round',
      earC: '#f2f2f2',
      snout: 'long',
      tail: 'stub',
      tailC: '#9a9a9a',
    }),
  },
  {
    id: 'saimaa-ringed-seal',
    latin: 'Pusa hispida saimensis',
    kind: 'sea-mammal',
    name: { fi: 'Saimaannorppa', sv: 'Saimenvikare', en: 'Saimaa ringed seal' },
    fact: {
      fi: 'Erittäin uhanalainen hylje, jota tavataan vain Saimaalla. Turkissa on vaaleita renkaita.',
      sv: 'En akut hotad säl som bara finns i Saimen. Pälsen har ljusa ringar.',
      en: 'A critically endangered seal found only in Lake Saimaa. Its fur has pale rings.',
    },
    photo: {
      file: 'images/saimaa-ringed-seal.webp',
      credit: 'Linda Lötjönen, CC BY 4.0',
      source: 'File:Pusa hispida saimensis 304551354.jpg',
    },
    draw: function seal() {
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
    },
  },
  {
    id: 'siberian-flying-squirrel',
    latin: 'Pteromys volans',
    kind: 'rodent',
    name: { fi: 'Liito-orava', sv: 'Flygekorre', en: 'Siberian flying squirrel' },
    fact: {
      fi: 'Pieni harmaa orava, jolla on suuret mustat silmät. Liitää puusta toiseen kylkien liitopoimujen avulla.',
      sv: 'En liten grå ekorre med stora svarta ögon. Den glidflyger mellan träden med hjälp av flyghud längs sidorna.',
      en: 'A small grey squirrel with big black eyes. It glides from tree to tree on skin flaps along its sides.',
    },
    photo: {
      file: 'images/siberian-flying-squirrel.webp',
      credit: 'T-konno, CC BY-SA 4.0',
      source: 'File:Pteromys volans orii.jpg',
    },
  },
  {
    id: 'wolverine',
    latin: 'Gulo gulo',
    kind: 'mustelid',
    name: { fi: 'Ahma', sv: 'Järv', en: 'Wolverine' },
    fact: {
      fi: 'Tanakka, tummanruskea näätäeläin, jonka kyljissä on vaalea juova. Elää erämaissa Itä- ja Pohjois-Suomessa.',
      sv: 'Ett kraftigt, mörkbrunt mårddjur med ett ljust band längs sidorna. Lever i ödemarker i östra och norra Finland.',
      en: 'A stocky, dark brown member of the weasel family with a pale band along its sides. Lives in the wilderness of eastern and northern Finland.',
    },
    photo: {
      file: 'images/wolverine.webp',
      credit: 'Zefram, CC BY 2.5',
      source: 'File:Gulo gulo 2.jpg',
    },
  },
  {
    id: 'eurasian-otter',
    latin: 'Lutra lutra',
    kind: 'mustelid',
    name: { fi: 'Saukko', sv: 'Utter', en: 'Eurasian otter' },
    fact: {
      fi: 'Ruskea, sulavalinjainen näätäeläin, jolla on paksu häntä. Ui ja sukeltaa taitavasti ja syö kalaa.',
      sv: 'Ett brunt, strömlinjeformat mårddjur med tjock svans. Simmar och dyker skickligt och äter fisk.',
      en: 'A brown, streamlined member of the weasel family with a thick tail. A skilful swimmer and diver that eats fish.',
    },
    photo: {
      file: 'images/eurasian-otter.webp',
      credit: 'Matthias Kabel, CC BY-SA 3.0',
      source: 'File:Lutra lutra Zoo Salzburg 20140330 03.jpg',
    },
  },
  {
    id: 'eurasian-beaver',
    latin: 'Castor fiber',
    kind: 'rodent',
    name: { fi: 'Majava', sv: 'Bäver', en: 'Eurasian beaver' },
    fact: {
      fi: 'Suuri jyrsijä, jolla on leveä ja litteä häntä. Kaataa puita hampaillaan ja rakentaa patoja.',
      sv: 'En stor gnagare med bred, platt svans. Fäller träd med tänderna och bygger dammar.',
      en: 'A large rodent with a broad, flat tail. It fells trees with its teeth and builds dams.',
    },
    photo: {
      file: 'images/eurasian-beaver.webp',
      credit: 'Per Harald Olsen, CC BY-SA 3.0',
      source: 'File:Beaver pho34.jpg',
    },
  },
  {
    id: 'raccoon-dog',
    latin: 'Nyctereutes procyonoides',
    kind: 'canid',
    name: { fi: 'Supikoira', sv: 'Mårdhund', en: 'Common raccoon dog' },
    fact: {
      fi: 'Kettua pienempi, harmaanruskea koiraeläin, jolla on musta naamari silmien ympärillä. Ainoa talviuneen vaipuva koiraeläin.',
      sv: 'Ett gråbrunt hunddjur, mindre än räven, med en svart mask runt ögonen. Det enda hunddjuret som går i vinterdvala.',
      en: 'A grey-brown member of the dog family, smaller than a fox, with a black mask around the eyes. The only dog that hibernates.',
    },
    photo: {
      file: 'images/raccoon-dog.webp',
      credit: 'Ryzhkov Sergey, CC BY-SA 4.0',
      source: 'File:Єнотовидний собака (Nyctereutes procyonoides).jpg',
    },
  },
  {
    id: 'pine-marten',
    latin: 'Martes martes',
    kind: 'mustelid',
    name: { fi: 'Näätä', sv: 'Mård', en: 'European pine marten' },
    fact: {
      fi: 'Notkea, ruskea metsän petoeläin, jolla on keltainen kurkkulaikku ja tuuhea häntä. Kiipeää taitavasti puissa.',
      sv: 'Ett smidigt brunt rovdjur i skogen, med gul strupfläck och yvig svans. Klättrar skickligt i träd.',
      en: 'A lithe brown forest predator with a yellow throat patch and a bushy tail. A skilled tree climber.',
    },
    photo: {
      file: 'images/pine-marten.webp',
      credit: 'caroline legg, CC BY 2.0',
      source: 'File:Pine Marten (48173751702).jpg',
    },
  },
  {
    id: 'stoat',
    latin: 'Mustela erminea',
    kind: 'mustelid',
    name: { fi: 'Kärppä', sv: 'Hermelin', en: 'Stoat' },
    fact: {
      fi: 'Pieni, pitkä ja solakka petoeläin. Kesällä ruskea ja vatsa valkoinen, talvella kokonaan valkoinen. Hännän pää on aina musta.',
      sv: 'Ett litet, långt och smalt rovdjur. Brun med vit buk på sommaren, helt vit på vintern. Svansspetsen är alltid svart.',
      en: 'A small, long and slender predator. Brown with a white belly in summer and all white in winter. The tail tip is always black.',
    },
    photo: {
      file: 'images/stoat.webp',
      credit: 'Marton Berntsen, crop by User:MPF, CC BY-SA 4.0',
      source: 'File:Røyskatt (Mustela erminea erminea), Lista, Norway.jpg',
    },
  },
  {
    id: 'white-tailed-deer',
    latin: 'Odocoileus virginianus',
    kind: 'deer',
    name: { fi: 'Valkohäntäpeura', sv: 'Vitsvanshjort', en: 'White-tailed deer' },
    fact: {
      fi: 'Pohjois-Amerikasta tuotu hirvieläin. Pakeneva peura nostaa hännän pystyyn, ja sen valkoinen alapuoli näkyy kauas.',
      sv: 'Ett hjortdjur som förts hit från Nordamerika. En hjort på flykt reser svansen, och den vita undersidan syns långt.',
      en: 'A deer brought over from North America. When it runs away it raises its tail, and the white underside shows from afar.',
    },
    photo: {
      file: 'images/white-tailed-deer.webp',
      credit: 'USDA photo by Scott Bauer, public domain',
      source: 'File:White-tailed deer.jpg',
    },
  },
  {
    id: 'european-hare',
    latin: 'Lepus europaeus',
    name: { fi: 'Rusakko', sv: 'Fälthare', en: 'European hare' },
    fact: {
      fi: 'Pelloilla ja pihoilla elävä jänis. Korvien kärjet ovat mustat, ja turkki pysyy ruskeana myös talvella.',
      sv: 'En hare som lever på åkrar och gårdar. Öronspetsarna är svarta, och pälsen förblir brun även på vintern.',
      en: 'A hare of fields and gardens. The ear tips are black, and its coat stays brown in winter too.',
    },
    photo: {
      file: 'images/european-hare.webp',
      credit: 'Nagusb, CC BY-SA 4.0',
      source: 'File:European hare ( Lepus europaeus).jpg',
    },
  },
  {
    id: 'bank-vole',
    latin: 'Clethrionomys glareolus',
    kind: 'rodent',
    name: { fi: 'Metsämyyrä', sv: 'Skogssork', en: 'Bank vole' },
    fact: {
      fi: 'Pieni jyrsijä, jolla on punaruskea selkä, pyöreä kuono ja lyhyt häntä. Yleinen metsissä ja pihoilla.',
      sv: 'En liten gnagare med rödbrun rygg, rund nos och kort svans. Vanlig i skogar och trädgårdar.',
      en: 'A small rodent with a reddish-brown back, a round snout and a short tail. Common in forests and gardens.',
    },
    photo: {
      file: 'images/bank-vole.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Bank vole (Clethrionomys glareolus) Drenthe.jpg',
    },
  },
  {
    id: 'grey-seal',
    latin: 'Halichoerus grypus',
    kind: 'sea-mammal',
    name: { fi: 'Halli', sv: 'Gråsäl', en: 'Grey seal' },
    fact: {
      fi: 'Itämeren suurin hylje. Pitkä, suora "hevosenpää" ja täplikäs turkki. Lepää luodoilla ja jäällä.',
      sv: 'Östersjöns största säl. Ett långt, rakt "hästhuvud" och fläckig päls. Vilar på skär och på isen.',
      en: 'The largest seal in the Baltic Sea. A long, straight "horse head" and a spotted coat. It rests on skerries and on the ice.',
    },
    photo: {
      file: 'images/grey-seal.webp',
      credit: 'Diego Delso, CC BY-SA 4.0',
      source: 'File:Focas grises (Halichoerus grypus), playa de Horsey, Norfolk, Inglaterra, 2022-11-20, DD 11.jpg',
    },
  },
  {
    id: 'roe-deer',
    latin: 'Capreolus capreolus',
    kind: 'deer',
    name: { fi: 'Metsäkauris', sv: 'Rådjur', en: 'Roe deer' },
    fact: {
      fi: 'Pieni, siro hirvieläin, jolla on valkoinen takamuslaikku eikä juuri häntää. Uroksella on lyhyet sarvet.',
      sv: 'Ett litet, smäckert hjortdjur med en vit fläck på bakdelen och nästan ingen svans. Hanen har korta horn.',
      en: 'A small, graceful deer with a white rump patch and almost no tail. The male has short antlers.',
    },
    photo: {
      file: 'images/roe-deer.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Roe deer (Capreolus capreolus) young male Cumnor.jpg',
    },
  },
  {
    id: 'american-mink',
    latin: 'Neogale vison',
    kind: 'mustelid',
    name: { fi: 'Minkki', sv: 'Mink', en: 'American mink' },
    fact: {
      fi: 'Tummanruskea, pieni petoeläin rannoilla. Ui ja sukeltaa hyvin. Tuotu Pohjois-Amerikasta, ja se uhkaa lintuja.',
      sv: 'Ett litet mörkbrunt rovdjur vid stränder. Simmar och dyker bra. Införd från Nordamerika och ett hot mot fåglar.',
      en: 'A small dark brown predator of shores. It swims and dives well. Brought over from North America, it threatens birds.',
    },
    photo: {
      file: 'images/american-mink.webp',
      credit: 'Needsmoreritalin, CC BY-SA 3.0',
      source: 'File:MinkforWiki.jpg',
    },
  },
  {
    id: 'european-mole',
    latin: 'Talpa europaea',
    name: { fi: 'Kontiainen', sv: 'Mullvad', en: 'European mole' },
    fact: {
      fi: 'Maan alla elävä, samettisen musta eläin, jolla on lapiomaiset etujalat. Sen kaivamista käytävistä nousee multakasoja.',
      sv: 'Ett sammetssvart djur som lever under jorden, med spadliknande framben. Dess gångar ger högar av jord.',
      en: 'A velvety black animal that lives underground, with spade-like front feet. Its tunnels push up molehills.',
    },
    photo: {
      file: 'images/european-mole.webp',
      credit: 'bristolian, CC BY 4.0',
      source: 'File:Talpa europaea I.jpg',
    },
  },
  {
    id: 'muskrat',
    latin: 'Ondatra zibethicus',
    kind: 'rodent',
    name: { fi: 'Piisami', sv: 'Bisamråtta', en: 'Muskrat' },
    fact: {
      fi: 'Ruskea vesijyrsijä, jolla on pitkä, sivuilta litteä häntä. Tuotu Suomeen Pohjois-Amerikasta.',
      sv: 'En brun gnagare i vatten med lång, från sidorna platt svans. Införd till Finland från Nordamerika.',
      en: 'A brown water rodent with a long tail flattened from side to side. Brought to Finland from North America.',
    },
    photo: {
      file: 'images/muskrat.webp',
      credit: 'D. Gordon E. Robertson, CC BY-SA 3.0',
      source: 'File:Muskrat swimming Ottawa.jpg',
    },
  },
  {
    id: 'wild-boar',
    latin: 'Sus scrofa',
    name: { fi: 'Villisika', sv: 'Vildsvin', en: 'Wild boar' },
    fact: {
      fi: 'Tumma, karvainen sika, jolla on pitkä kuono. Urokselta törröttävät torahampaat. Porsaat ovat raidallisia.',
      sv: 'En mörk, borstig gris med lång tryne. Hanen har utstående betar. Kultingarna är randiga.',
      en: 'A dark, bristly pig with a long snout. The male has protruding tusks. The piglets are striped.',
    },
    photo: {
      file: 'images/wild-boar.webp',
      credit: 'Valentin Panzirsch, CC BY-SA 3.0 at',
      source: 'File:Wildschwein, Nähe Pulverstampftor (cropped).jpg',
    },
  },
  {
    id: 'fallow-deer',
    latin: 'Dama dama',
    kind: 'deer',
    name: { fi: 'Kuusipeura', sv: 'Dovhjort', en: 'Fallow deer' },
    fact: {
      fi: 'Kesäturkki on punaruskea ja valkotäpläinen. Uroksella on leveät, lapiomaiset sarvet.',
      sv: 'Sommarpälsen är rödbrun med vita fläckar. Hanen har breda, skovelformade horn.',
      en: 'Its summer coat is reddish brown with white spots. The male has broad, shovel-shaped antlers.',
    },
    photo: {
      file: 'images/fallow-deer.webp',
      credit: 'Dietmar Rabich, CC BY-SA 4.0',
      source: 'File:Dülmen, Wildpark -- 2018 -- 3762.jpg',
    },
  },
  {
    id: 'red-deer',
    latin: 'Cervus elaphus',
    kind: 'deer',
    name: { fi: 'Saksanhirvi', sv: 'Kronhjort', en: 'Red deer' },
    fact: {
      fi: 'Iso punaruskea hirvieläin. Uroksella on monihaaraiset sarvet, ja syksyllä se ääntelee kovaa möreällä äänellä.',
      sv: 'Ett stort rödbrunt hjortdjur. Hanen har grenade horn och bölar högt på hösten.',
      en: 'A large reddish-brown deer. The male has branched antlers and roars loudly in autumn.',
    },
    photo: {
      file: 'images/red-deer.webp',
      credit: 'Lviatour, CC BY-SA 3.0',
      source: 'File:Cervus elaphus Luc Viatour 6.jpg',
    },
  },
  {
    id: 'arctic-fox',
    latin: 'Vulpes lagopus',
    kind: 'canid',
    name: { fi: 'Naali', sv: 'Fjällräv', en: 'Arctic fox' },
    fact: {
      fi: 'Tunturien pieni kettu, jolla on lyhyet korvat. Talvella lumivalkoinen, kesällä ruskeanharmaa. Erittäin uhanalainen.',
      sv: 'En liten räv på fjället med korta öron. Snövit på vintern och gråbrun på sommaren. Starkt hotad.',
      en: 'A small fox of the fells with short ears. Snow white in winter and grey-brown in summer. Highly endangered.',
    },
    photo: {
      file: 'images/arctic-fox.webp',
      credit: 'Jonatan Pie (unsplash.com/@r3dmax), CC0',
      source: 'File:Vulpes lagopus in Iceland (cropped 3).jpg',
    },
  },
  {
    id: 'norway-lemming',
    latin: 'Lemmus lemmus',
    kind: 'rodent',
    name: { fi: 'Tunturisopuli', sv: 'Fjällämmel', en: 'Norway lemming' },
    fact: {
      fi: 'Pieni, pyöreä tunturin jyrsijä, jonka turkki on kirjavan musta, keltainen ja ruskea. Sähisee rohkeasti uhkaajalle.',
      sv: 'En liten, rund gnagare på fjället med svart, gul och brun päls. Fräser modigt mot den som hotar den.',
      en: 'A small, round rodent of the fells with a black, yellow and brown coat. It hisses boldly at anything that threatens it.',
    },
    photo: {
      file: 'images/norway-lemming.webp',
      credit: 'Argus fin, public domain',
      source: 'File:Tunturisopuli Lemmus Lemmus.jpg',
    },
  },
  {
    id: 'musk-ox',
    latin: 'Ovibos moschatus',
    name: { fi: 'Myskihärkä', sv: 'Myskoxe', en: 'Muskox' },
    fact: {
      fi: 'Iso, pitkäkarvainen sorkkaeläin, jolla on alaspäin kaartuvat sarvet. Norjan Dovrefjellillä elää luonnonvarainen lauma.',
      sv: 'Ett stort, långhårigt klövdjur med nedåtböjda horn. En vild flock lever på Dovrefjell i Norge.',
      en: 'A large, long-haired hoofed animal with downward-curving horns. A wild herd lives on Dovrefjell in Norway.',
    },
    photo: {
      file: 'images/musk-ox.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Muskox (Ovibos moschatus) male Dovrefjell 4.jpg',
    },
  },
  {
    id: 'orca',
    latin: 'Orcinus orca',
    kind: 'sea-mammal',
    name: { fi: 'Miekkavalas', sv: 'Späckhuggare', en: 'Orca' },
    fact: {
      fi: 'Mustavalkoinen valas, jolla on korkea selkäevä ja valkoinen laikku silmän takana. Seuraa silliparvia Norjan vuonoihin.',
      sv: 'En svartvit val med hög ryggfena och en vit fläck bakom ögat. Följer sillstimmen in i de norska fjordarna.',
      en: 'A black-and-white whale with a tall dorsal fin and a white patch behind the eye. It follows herring shoals into Norway\'s fjords.',
    },
    photo: {
      file: 'images/orca.webp',
      credit: 'Robert Pittman, public domain',
      source: 'File:Killerwhales jumping.jpg',
    },
  },
  {
    id: 'harbour-porpoise',
    latin: 'Phocoena phocoena',
    kind: 'sea-mammal',
    name: { fi: 'Pyöriäinen', sv: 'Tumlare', en: 'Harbour porpoise' },
    fact: {
      fi: 'Pieni harmaa valas, jolla on matala kolmionmuotoinen selkäevä ja tylppä kuono. Näkyy pinnalla vain hetken.',
      sv: 'En liten grå val med låg trekantig ryggfena och trubbig nos. Syns bara en kort stund i ytan.',
      en: 'A small grey whale with a low triangular dorsal fin and a blunt snout. It shows at the surface only briefly.',
    },
    photo: {
      file: 'images/harbour-porpoise.webp',
      credit: 'Ecomare/Salko de Wolf, CC BY-SA 4.0',
      source: 'File:Ecomare - bruinvis Michael in 2015 (bruinvis-michael2015-9313-sw).jpg',
    },
  },
  {
    id: 'harbour-seal',
    latin: 'Phoca vitulina',
    kind: 'sea-mammal',
    name: { fi: 'Kirjohylje', sv: 'Knubbsäl', en: 'Harbour seal' },
    fact: {
      fi: 'Hylje, jolla on pyöreä pää ja koiramainen kuono. Turkki on täplikäs. Lepää rantakivillä laskuveden aikaan.',
      sv: 'En säl med runt huvud och hundlik nos. Pälsen är fläckig. Vilar på strandstenar vid lågvatten.',
      en: 'A seal with a round head and a dog-like snout. Its coat is spotted. It rests on shore rocks at low tide.',
    },
    photo: {
      file: 'images/harbour-seal.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Common seal (Phoca vitulina) 2.jpg',
    },
  },
];
