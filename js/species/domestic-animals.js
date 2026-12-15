/* Domestic animals other than dogs: farm animals and pets. Together with the dog breeds (js/species/dogs.js) they form
   the region "Domestic animals" (see js/regions.js); they are not part of any country or of "All countries". */

const DOMESTIC_ANIMALS = [
  {
    id: 'cattle',
    latin: 'Bos taurus',
    kind: 'hoofed',
    name: { fi: 'Nauta', sv: 'Nötkreatur', en: 'Cattle' },
    fact: {
      fi: 'Iso märehtijä, jota pidetään maidon ja lihan vuoksi. Naarasta kutsutaan lehmäksi, urosta sonniksi ja poikasta vasikaksi.',
      sv: 'En stor idisslare som hålls för mjölk och kött. Honan kallas ko, hanen tjur och ungen kalv.',
      en: 'A large ruminant kept for milk and meat. The female is a cow, the male a bull and the young a calf.',
    },
    photo: {
      file: 'images/cattle.webp',
      credit: 'Kim Hansen, CC BY-SA 3.0',
      source: 'File:Cow (Fleckvieh breed) Oeschinensee Slaunger 2009-07-07.jpg',
    },
  },
  {
    id: 'domestic-sheep',
    latin: 'Ovis aries',
    kind: 'hoofed',
    name: { fi: 'Lammas', sv: 'Får', en: 'Sheep' },
    fact: {
      fi: 'Villava märehtijä, jota pidetään villan, lihan ja maidon vuoksi. Elää laumassa. Uros on pässi ja naaras uuhi.',
      sv: 'En ullig idisslare som hålls för ull, kött och mjölk. Lever i flock. Hanen kallas bagge och honan tacka.',
      en: 'A woolly ruminant kept for wool, meat and milk. It lives in flocks. The male is a ram and the female a ewe.',
    },
    photo: {
      file: 'images/domestic-sheep.webp',
      credit: 'Keith Weller, public domain',
      source: 'File:Flock of sheep.jpg',
    },
  },
  {
    id: 'domestic-goat',
    latin: 'Capra hircus',
    kind: 'hoofed',
    name: { fi: 'Vuohi', sv: 'Get', en: 'Goat' },
    fact: {
      fi: 'Ketterä kiipeilijä, jolla on usein parta ja taaksepäin kaartuvat sarvet. Häntä on lyhyt ja pystyssä, toisin kuin lampaalla.',
      sv: 'En smidig klättrare, ofta med skägg och bakåtböjda horn. Svansen är kort och står upp, till skillnad från fårets.',
      en: 'An agile climber, often with a beard and horns that curve backwards. Its short tail points up, unlike a sheep\'s.',
    },
    photo: {
      file: 'images/domestic-goat.webp',
      credit: 'Kuebi = Armin Kübelbeck, CC BY-SA 3.0',
      source: 'File:Hausziege 04.jpg',
    },
  },
  {
    id: 'domestic-pig',
    latin: 'Sus domesticus',
    kind: 'hoofed',
    name: { fi: 'Sika', sv: 'Tamsvin', en: 'Pig' },
    fact: {
      fi: 'Villisiasta kesytetty eläin, jolla on litteä kärsä ja usein kippurahäntä. Älykäs ja tonkii mielellään maata.',
      sv: 'Ett djur som tämjts från vildsvinet, med platt tryne och ofta knorr på svansen. Intelligent och bökar gärna i jorden.',
      en: 'Domesticated from the wild boar, with a flat snout and often a curly tail. It is clever and loves to root in the soil.',
    },
    photo: {
      file: 'images/domestic-pig.webp',
      credit: 'kallerna, CC BY-SA 4.0',
      source: 'File:Pig farm Vampula 1.jpg',
    },
  },
  {
    id: 'horse',
    latin: 'Equus caballus',
    kind: 'hoofed',
    name: { fi: 'Hevonen', sv: 'Häst', en: 'Horse' },
    fact: {
      fi: 'Nopea juoksija, jolla on pitkä harja ja jouhihäntä. Jokaisessa jalassa on yksi kavio.',
      sv: 'En snabb löpare med lång man och tagelsvans. Varje ben har en enda hov.',
      en: 'A fast runner with a long mane and a tail of long hair. Each foot has a single hoof.',
    },
    photo: {
      file: 'images/horse.webp',
      credit: 'François Marchal, edited by Dana boomer, CC BY-SA 3.0',
      source: 'File:Nokota Horses cropped.jpg',
    },
  },
  {
    id: 'donkey',
    latin: 'Equus asinus',
    kind: 'hoofed',
    name: { fi: 'Aasi', sv: 'Åsna', en: 'Donkey' },
    fact: {
      fi: 'Hevosta pienempi, pitkäkorvainen kantojuhta. Harja on lyhyt ja pysty, ja hännän päässä on tupsu.',
      sv: 'Ett långörat lastdjur, mindre än hästen. Manen är kort och upprätt, och svansen har en tofs i spetsen.',
      en: 'A long-eared pack animal, smaller than a horse. Its mane is short and upright, and its tail ends in a tuft.',
    },
    photo: {
      file: 'images/donkey.webp',
      credit: 'Adrian Pingstone, public domain',
      source: 'File:Donkey in Clovelly, North Devon, England.jpg',
    },
  },
  {
    id: 'domestic-cat',
    latin: 'Felis catus',
    kind: 'pet',
    name: { fi: 'Kissa', sv: 'Katt', en: 'Cat' },
    fact: {
      fi: 'Pehmeäturkkinen lemmikki ja taitava hiirestäjä. Kynnet vetäytyvät tassujen sisään, ja silmät näkevät hyvin hämärässä.',
      sv: 'Ett mjukt sällskapsdjur och en skicklig råttfångare. Klorna dras in i tassarna, och ögonen ser bra i skymning.',
      en: 'A soft-furred pet and a skilled mouser. Its claws retract into its paws, and its eyes see well in dim light.',
    },
    photo: {
      file: 'images/domestic-cat.webp',
      credit: 'Karin Langner-Bahmann, CC BY-SA 3.0',
      source: 'File:Siam lilacpoint.jpg',
    },
  },
  {
    id: 'domestic-rabbit',
    latin: 'Oryctolagus cuniculus domesticus',
    kind: 'pet',
    name: { fi: 'Kesykani', sv: 'Tamkanin', en: 'Domestic rabbit' },
    fact: {
      fi: 'Pitkäkorvainen lemmikki, joka polveutuu Euroopan villikanista. Rotuja on paljon, myös luppakorvaisia.',
      sv: 'Ett långörat sällskapsdjur som härstammar från den europeiska vildkaninen. Det finns många raser, även med hängande öron.',
      en: 'A long-eared pet descended from the wild European rabbit. There are many breeds, including some with drooping ears.',
    },
    photo: {
      file: 'images/domestic-rabbit.webp',
      credit: 'Friedrich Haag, CC BY-SA 4.0',
      source: 'File:Heimtier 004 2023 08 26.jpg',
    },
  },
  {
    id: 'chicken',
    latin: 'Gallus gallus domesticus',
    kind: 'poultry',
    name: { fi: 'Kana', sv: 'Höns', en: 'Chicken' },
    fact: {
      fi: 'Maailman yleisin kotieläin. Päälaella on punainen harja ja nokan alla heltat. Kukolla on komea pyrstö ja kova kiekuna.',
      sv: 'Världens vanligaste husdjur. Har röd kam på huvudet och slör under näbben. Tuppen har en ståtlig stjärt och gal högt.',
      en: 'The most common domestic animal in the world. It has a red comb on its head and wattles under its bill. The rooster has a showy tail and a loud crow.',
    },
    photo: {
      file: 'images/chicken.webp',
      credit: 'Andrei Niemimäki from Turku, Finland, CC BY-SA 2.0',
      source: 'File:Male and female chicken sitting together.jpg',
    },
  },
  {
    id: 'domestic-duck',
    latin: 'Anas platyrhynchos domesticus',
    kind: 'poultry',
    name: { fi: 'Kesyankka', sv: 'Tamanka', en: 'Domestic duck' },
    fact: {
      fi: 'Sinisorsasta jalostettu ankka. Tuttu valkoinen pekinginankka on yksi monista roduista.',
      sv: 'En anka som avlats fram ur gräsanden. Den välkända vita pekingankan är en av många raser.',
      en: 'A duck bred from the mallard. The familiar white Pekin duck is one of many breeds.',
    },
    photo: {
      file: 'images/domestic-duck.webp',
      credit: 'Martin Backert, CC BY-SA 3.0',
      source: 'File:Amerikanische Pekingenten 2013 01, cropped.jpg',
    },
  },
  {
    id: 'domestic-goose',
    latin: 'Anser anser domesticus',
    kind: 'poultry',
    name: { fi: 'Kesyhanhi', sv: 'Tamgås', en: 'Domestic goose' },
    fact: {
      fi: 'Merihanhesta jalostettu, raskas ja pitkäkaulainen lintu. Valpas vahti, joka kaakattaa kovaa vieraille.',
      sv: 'En tung, långhalsad fågel som avlats fram ur grågåsen. En vaksam väktare som kacklar högt åt främlingar.',
      en: 'A heavy, long-necked bird bred from the greylag goose. It is an alert guard that honks loudly at strangers.',
    },
    photo: {
      file: 'images/domestic-goose.webp',
      credit: 'Tomás Del Coro from Las Vegas, Nevada, USA, CC BY-SA 2.0',
      source: 'File:Sunset Park - Las Vegas (11044584144).jpg',
    },
  },
  {
    id: 'domestic-turkey',
    latin: 'Meleagris gallopavo domesticus',
    kind: 'poultry',
    name: { fi: 'Kesykalkkuna', sv: 'Tamkalkon', en: 'Domestic turkey' },
    fact: {
      fi: 'Iso siipikarjalintu, jolla on paljas, punasinertävä pää. Koiras levittää pyrstönsä viuhkaksi.',
      sv: 'En stor fjäderfä med naket, rödblått huvud. Hanen breder ut stjärten som en solfjäder.',
      en: 'A large farm bird with a bare red and blue head. The male spreads its tail into a fan.',
    },
    photo: {
      file: 'images/domestic-turkey.webp',
      credit: 'Lupin, CC BY-SA 3.0',
      source: 'File:Male north american turkey supersaturated.jpg',
    },
  },
  {
    id: 'helmeted-guineafowl',
    latin: 'Numida meleagris',
    kind: 'poultry',
    name: { fi: 'Helmikana', sv: 'Pärlhöna', en: 'Helmeted guineafowl' },
    fact: {
      fi: 'Afrikasta kotoisin oleva harmaa lintu, jolla on valkoisia helmimäisiä pilkkuja. Päälaella on luinen kypärä.',
      sv: 'En grå fågel från Afrika med vita, pärllika prickar. På hjässan sitter en hjälm av ben.',
      en: 'A grey bird from Africa with white, pearl-like spots. It has a bony casque on top of its head.',
    },
    photo: {
      file: 'images/helmeted-guineafowl.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Reichenow\'s helmeted guineafowl (Numida meleagris reichenowi) Serengeti.jpg',
    },
  },
  {
    id: 'muscovy-duck',
    latin: 'Cairina moschata',
    kind: 'poultry',
    name: { fi: 'Myskisorsa', sv: 'Myskanka', en: 'Muscovy duck' },
    fact: {
      fi: 'Etelä- ja Keski-Amerikasta kotoisin oleva iso ankka, jolla on punainen, kyhmyinen iho silmien ympärillä.',
      sv: 'En stor anka från Syd- och Centralamerika med röd, knölig hud runt ögonen.',
      en: 'A large duck from South and Central America with red, warty skin around its eyes.',
    },
    photo: {
      file: 'images/muscovy-duck.webp',
      credit: 'Gerard Hogervorst, CC BY-SA 3.0',
      source: 'File:MuscovyDuck.jpg',
    },
  },
  {
    id: 'guinea-pig',
    latin: 'Cavia porcellus',
    kind: 'pet',
    name: { fi: 'Marsu', sv: 'Marsvin', en: 'Guinea pig' },
    fact: {
      fi: 'Pullea, hännätön jyrsijä Andeilta. Viheltää kimeästi, kun ruokaa on tulossa.',
      sv: 'En knubbig gnagare utan svans från Anderna. Visslar gällt när det vankas mat.',
      en: 'A plump, tailless rodent from the Andes. It whistles shrilly when food is on its way.',
    },
    photo: {
      file: 'images/guinea-pig.webp',
      credit: 'Plath81, CC BY-SA 3.0',
      source: 'File:George the amazing guinea pig.jpg',
    },
  },
  {
    id: 'golden-hamster',
    latin: 'Mesocricetus auratus',
    kind: 'pet',
    name: { fi: 'Kultahamsteri', sv: 'Guldhamster', en: 'Golden hamster' },
    fact: {
      fi: 'Pieni, lyhythäntäinen jyrsijä, joka kantaa ruokaa poskipusseissaan. Liikkuu enimmäkseen öisin.',
      sv: 'En liten gnagare med kort svans som bär mat i sina kindpåsar. Är mest aktiv på natten.',
      en: 'A small, short-tailed rodent that carries food in its cheek pouches. It is mostly active at night.',
    },
    photo: {
      file: 'images/golden-hamster.webp',
      credit: 'Adamjennison111, CC BY 2.5',
      source: 'File:Golden hamster front 1.jpg',
    },
  },
  {
    id: 'ferret',
    latin: 'Mustela furo',
    kind: 'pet',
    name: { fi: 'Fretti', sv: 'Tamiller', en: 'Ferret' },
    fact: {
      fi: 'Hillerin kesy muoto: pitkä, notkea näätäeläin, jolla on usein tumma naamio. Käytetty kanien metsästykseen.',
      sv: 'Illerns tama form: ett långt, smidigt mårddjur, ofta med mörk mask. Har använts för kaninjakt.',
      en: 'The tame form of the polecat: a long, supple animal, often with a dark mask. It has been used to hunt rabbits.',
    },
    photo: {
      file: 'images/ferret.webp',
      credit: 'Alfredo Gutiérrez, CC BY-SA 4.0',
      source: 'File:Ferret 2008.png',
    },
  },
  {
    id: 'llama',
    latin: 'Lama glama',
    kind: 'camelid',
    name: { fi: 'Laama', sv: 'Lama', en: 'Llama' },
    fact: {
      fi: 'Andien kantojuhta, jolla on pitkä kaula ja banaaninmuotoiset korvat. Alpakkaa selvästi isompi.',
      sv: 'Andernas lastdjur med lång hals och bananformade öron. Klart större än alpackan.',
      en: 'The pack animal of the Andes, with a long neck and banana-shaped ears. Clearly larger than the alpaca.',
    },
    photo: {
      file: 'images/llama.webp',
      credit: 'Andrija12345678, CC BY-SA 4.0',
      source: 'File:Llamas, Vernagt-Stausee, Italy.jpg',
    },
  },
  {
    id: 'alpaca',
    latin: 'Vicugna pacos',
    kind: 'camelid',
    name: { fi: 'Alpakka', sv: 'Alpacka', en: 'Alpaca' },
    fact: {
      fi: 'Laamaa pienempi ja pyöreäkasvoisempi. Kasvatetaan pehmeän villansa vuoksi.',
      sv: 'Mindre och rundare i ansiktet än laman. Föds upp för sin mjuka ull.',
      en: 'Smaller and rounder in the face than the llama. It is bred for its soft fleece.',
    },
    photo: {
      file: 'images/alpaca.webp',
      credit: 'KKPCW, CC BY-SA 4.0',
      source: 'File:Alpaca in Higashiyama Zoo - 1.jpg',
    },
  },
  {
    id: 'dromedary',
    latin: 'Camelus dromedarius',
    kind: 'camelid',
    name: { fi: 'Dromedaari', sv: 'Dromedar', en: 'Dromedary' },
    fact: {
      fi: 'Yksikyttyräinen kameli, joka selviää aavikolla pitkään ilman vettä. Kyttyrässä on rasvaa, ei vettä.',
      sv: 'En kamel med en puckel som klarar sig länge utan vatten i öknen. Puckeln innehåller fett, inte vatten.',
      en: 'A camel with one hump that can go a long time without water in the desert. The hump holds fat, not water.',
    },
    photo: {
      file: 'images/dromedary.webp',
      credit: 'Florian Prischl, CC BY-SA 3.0',
      source: 'File:Camelus dromedarius in Nuweiba.jpg',
    },
  },
  {
    id: 'bactrian-camel',
    latin: 'Camelus bactrianus',
    kind: 'camelid',
    name: { fi: 'Kaksikyttyräinen kameli', sv: 'Tvåpucklig kamel', en: 'Bactrian camel' },
    fact: {
      fi: 'Keski-Aasian kameli, jolla on kaksi kyttyrää. Paksu talvikarva suojaa arojen pakkaselta.',
      sv: 'Centralasiens kamel med två pucklar. Den tjocka vinterpälsen skyddar mot kylan på stäppen.',
      en: 'The camel of Central Asia, with two humps. Its thick winter coat protects it from the cold of the steppe.',
    },
    photo: {
      file: 'images/bactrian-camel.webp',
      credit: 'Christian Ursilva from Copenhagen, Denmark, CC BY-SA 4.0',
      source: 'File:Camelus bactrianus (55026866188).jpg',
    },
  },
  {
    id: 'water-buffalo',
    latin: 'Bubalus bubalis',
    kind: 'hoofed',
    name: { fi: 'Vesipuhveli', sv: 'Vattenbuffel', en: 'Water buffalo' },
    fact: {
      fi: 'Tumma, leveäsarvinen nautaeläin, joka viilentyy vedessä ja mudassa. Sen maidosta tehdään mozzarellaa.',
      sv: 'Ett mörkt oxdjur med breda horn som svalkar sig i vatten och lera. Av mjölken görs mozzarella.',
      en: 'A dark bovine with wide horns that cools off in water and mud. Its milk is used to make mozzarella.',
    },
    photo: {
      file: 'images/water-buffalo.webp',
      credit: 'Alexander Vasenin, CC BY-SA 3.0',
      source: 'File:Water buffalo at Rinca.jpg',
    },
  },
  {
    id: 'yak',
    latin: 'Bos grunniens',
    kind: 'hoofed',
    name: { fi: 'Jakki', sv: 'Jak', en: 'Yak' },
    fact: {
      fi: 'Himalajan ja Tiibetin nautaeläin, jonka pitkä karva ulottuu lähes maahan. Kestää kylmää ja ohutta ilmaa.',
      sv: 'Ett oxdjur från Himalaya och Tibet med lång päls som nästan når marken. Tål kyla och tunn luft.',
      en: 'A bovine of the Himalayas and Tibet whose long hair almost reaches the ground. It copes with cold and thin air.',
    },
    photo: {
      file: 'images/yak.webp',
      credit: 'Alexandr frolov, CC BY-SA 4.0',
      source: 'File:Sarlyk Yak2.jpg',
    },
  },
];
