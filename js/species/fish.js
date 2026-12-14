/* Fish. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */

const FISH = [
  {
    id: 'northern-pike',
    latin: 'Esox lucius',
    name: { fi: 'Hauki', sv: 'Gädda', en: 'Northern pike' },
    fact: {
      fi: 'Pitkä, vihertävä petokala, jolla on vaaleita täpliä ja leveä, hampainen suu. Väijyy saalista kaislikossa.',
      sv: 'En lång, grönaktig rovfisk med ljusa fläckar och en bred, tandad mun. Ligger på lur efter byten i vassen.',
      en: 'A long, greenish predatory fish with pale spots and a wide, toothy mouth. It lies in wait for prey among the reeds.',
    },
    photo: {
      file: 'images/northern-pike.webp',
      credit: 'Georg Mittenecker, CC BY-SA 2.5',
      source: 'File:Esox Lucius.JPG',
    },
  },
  {
    id: 'european-perch',
    latin: 'Perca fluviatilis',
    name: { fi: 'Ahven', sv: 'Abborre', en: 'European perch' },
    fact: {
      fi: 'Vihertävä kala, jolla on tummat poikkijuovat ja punaiset vatsa- ja peräevät. Selkäevässä on piikkejä. Suomen kansalliskala.',
      sv: 'En grönaktig fisk med mörka tvärband och röda buk- och analfenor. Ryggfenan har taggar. Finlands nationalfisk.',
      en: 'A greenish fish with dark vertical bars and red lower fins. Its dorsal fin is spiny. The national fish of Finland.',
    },
    photo: {
      file: 'images/european-perch.webp',
      credit: 'Clément Bardot, CC BY-SA 4.0',
      source: 'File:Perche franche (Perca fluviatilis).jpg',
    },
  },
  {
    id: 'atlantic-salmon',
    latin: 'Salmo salar',
    name: { fi: 'Lohi', sv: 'Lax', en: 'Atlantic salmon' },
    fact: {
      fi: 'Hopeanhohtoinen kala, jolla on pieniä mustia täpliä. Kasvaa meressä ja nousee jokeen kutemaan.',
      sv: 'En silverglänsande fisk med små svarta prickar. Växer upp i havet och vandrar upp i älvar för att leka.',
      en: 'A silvery fish with small black spots. It grows up in the sea and swims up rivers to spawn.',
    },
    photo: {
      file: 'images/atlantic-salmon.webp',
      credit: 'William W. Hartley (USFWS), public domain',
      source: 'File:Atlantischer Lachs.jpg',
    },
  },
  {
    id: 'common-roach',
    latin: 'Rutilus rutilus',
    name: { fi: 'Särki', sv: 'Mört', en: 'Common roach' },
    fact: {
      fi: 'Hopeinen kala, jolla on punaiset silmät ja punertavat evät. Yksi Suomen yleisimmistä kaloista.',
      sv: 'En silvrig fisk med röda ögon och rödaktiga fenor. En av Finlands vanligaste fiskar.',
      en: 'A silvery fish with red eyes and reddish fins. One of the most common fish in Finland.',
    },
    photo: {
      file: 'images/common-roach.webp',
      credit: 'Ullrich Mühlhoff, CC BY-SA 3.0',
      source: 'File:Blausteinsee Tierwelt 03.jpg',
    },
  },
  {
    id: 'burbot',
    latin: 'Lota lota',
    name: { fi: 'Made', sv: 'Lake', en: 'Burbot' },
    fact: {
      fi: 'Pitkä, limainen ja marmorikuvioinen kala, jolla on yksi viiksisäie leuan alla. Kutee keskellä talvea jään alla.',
      sv: 'En lång, slemmig och marmorerad fisk med en skäggtråd under hakan. Leker mitt i vintern under isen.',
      en: 'A long, slimy, marbled fish with a single barbel under its chin. It spawns in midwinter under the ice.',
    },
    photo: {
      file: 'images/burbot.webp',
      credit: 'HerrAdams (uploader), CC BY-SA 3.0',
      source: 'File:Trüsche Walchensee.jpg',
    },
  },
  {
    id: 'zander',
    latin: 'Sander lucioperca',
    name: { fi: 'Kuha', sv: 'Gös', en: 'Zander' },
    fact: {
      fi: 'Pitkä harmaa petokala, jolla on tummat poikkijuovat ja kaksi selkäevää. Silmät heijastavat valoa hämärässä.',
      sv: 'En lång grå rovfisk med mörka tvärband och två ryggfenor. Ögonen reflekterar ljus i skymningen.',
      en: 'A long grey predatory fish with dark bars and two dorsal fins. Its eyes reflect light at dusk.',
    },
    photo: {
      file: 'images/zander.webp',
      credit: 'Emőke Dénes, CC BY-SA 4.0',
      source: 'File:Hal - Sander lucioperca - 1.jpg',
    },
  },
  {
    id: 'common-bream',
    latin: 'Abramis brama',
    name: { fi: 'Lahna', sv: 'Braxen', en: 'Common bream' },
    fact: {
      fi: 'Korkea ja litteä kala. Nuori on hopeinen, vanha pronssinruskea. Etsii ruokaa pohjasta.',
      sv: 'En hög och platt fisk. Den unga är silvrig, den gamla bronsbrun. Söker föda på botten.',
      en: 'A deep-bodied, flat fish. Young ones are silvery, old ones bronze-brown. It feeds on the bottom.',
    },
    photo: {
      file: 'images/common-bream.webp',
      credit: 'Микова Наталия, public domain',
      source: 'File:Carp bream1.jpg',
    },
  },
  {
    id: 'vendace',
    latin: 'Coregonus albula',
    name: { fi: 'Muikku', sv: 'Siklöja', en: 'Vendace' },
    fact: {
      fi: 'Pieni hopeinen parvikala, jonka alaleuka on pidempi kuin yläleuka. Selässä on pieni rasvaevä.',
      sv: 'En liten silvrig stimfisk vars underkäke är längre än överkäken. På ryggen sitter en liten fettfena.',
      en: 'A small silvery schooling fish whose lower jaw is longer than the upper. It has a small adipose fin on its back.',
    },
    photo: {
      file: 'images/vendace.webp',
      credit: 'Markus Kauppinen, CC BY-SA 4.0',
      source: 'File:Coregonus albula.jpg',
    },
  },
  {
    id: 'brown-trout',
    latin: 'Salmo trutta',
    name: { fi: 'Taimen', sv: 'Öring', en: 'Brown trout' },
    fact: {
      fi: 'Lohen sukulainen, jonka kyljissä on mustia ja usein punaisia täpliä. Elää virroissa, järvissä ja meressä.',
      sv: 'En släkting till laxen med svarta och ofta röda prickar på sidorna. Lever i strömmar, sjöar och havet.',
      en: 'A relative of the salmon with black and often red spots on its sides. It lives in streams, lakes and the sea.',
    },
    photo: {
      file: 'images/brown-trout.webp',
      credit: 'USFWS Mountain Prairie, public domain',
      source: 'File:Brown Trout (51238488071).jpg',
    },
  },
  {
    id: 'ruffe',
    latin: 'Gymnocephalus cernua',
    name: { fi: 'Kiiski', sv: 'Gärs', en: 'Eurasian ruffe' },
    fact: {
      fi: 'Pieni, limainen ahvenen sukulainen, jolla on piikikäs selkäevä ja ruskeita pilkkuja. Ui pohjan lähellä.',
      sv: 'En liten, slemmig släkting till abborren med taggig ryggfena och bruna prickar. Simmar nära botten.',
      en: 'A small, slimy relative of the perch with a spiny dorsal fin and brown speckles. It swims near the bottom.',
    },
    photo: {
      file: 'images/ruffe.webp',
      credit: 'Tiit Hunt, CC BY-SA 3.0',
      source: 'File:Gymnocephalus cernuus Pärnu River Estonia 2010-01-06.jpg',
    },
  },
  {
    id: 'european-flounder',
    latin: 'Platichthys flesus',
    name: { fi: 'Kampela', sv: 'Skrubbskädda', en: 'European flounder' },
    fact: {
      fi: 'Litteä kala, joka makaa merenpohjassa kylkensä varassa. Molemmat silmät ovat samalla puolella päätä.',
      sv: 'En platt fisk som ligger på sidan på havsbotten. Båda ögonen sitter på samma sida av huvudet.',
      en: 'A flat fish that lies on its side on the sea floor. Both eyes are on the same side of its head.',
    },
    photo: {
      file: 'images/european-flounder.webp',
      credit: 'Peter van der Sluijs, CC BY-SA 4.0',
      source: 'File:Beter een bot in het handje dan tien in het water.jpg',
    },
  },
  {
    id: 'ide',
    latin: 'Leuciscus idus',
    name: { fi: 'Säyne', sv: 'Id', en: 'Ide' },
    fact: {
      fi: 'Hopeanharmaa särkikala, jonka evät ovat punertavat ja silmät keltaiset. Nousee keväällä jokiin kutemaan.',
      sv: 'En silvergrå karpfisk med rödaktiga fenor och gula ögon. Vandrar upp i åar för att leka på våren.',
      en: 'A silver-grey fish of the carp family with reddish fins and yellow eyes. It swims up rivers to spawn in spring.',
    },
    photo: {
      file: 'images/ide.webp',
      credit: 'Viridiflavus, CC BY-SA 3.0',
      source: 'File:LeuciscusIdusWindeIde56cm 21-4-2009 16-46-58.JPG',
    },
  },
  {
    id: 'atlantic-cod',
    latin: 'Gadus morhua',
    name: { fi: 'Turska', sv: 'Torsk', en: 'Atlantic cod' },
    fact: {
      fi: 'Meren petokala, jonka kyljet ovat kirjavat ja kylkiviiva vaalea. Leuan alla on yksi viiksisäie.',
      sv: 'En rovfisk i havet med spräckliga sidor och ljus sidolinje. Under hakan sitter en skäggtråd.',
      en: 'A predatory sea fish with mottled sides and a pale lateral line. It has a single barbel under its chin.',
    },
    photo: {
      file: 'images/atlantic-cod.webp',
      credit: 'Wilhelm Thomas Fiege, CC BY-SA 4.0',
      source: 'File:Atlantic Cod, Atlantischer Kabeljau (Gadus morhua).jpg',
    },
  },
  {
    id: 'european-eel',
    latin: 'Anguilla anguilla',
    name: { fi: 'Ankerias', sv: 'Ål', en: 'European eel' },
    fact: {
      fi: 'Käärmemäinen kala, joka syntyy kaukana Sargassomeressä ja vaeltaa Eurooppaan. Äärimmäisen uhanalainen.',
      sv: 'En ormlik fisk som föds långt borta i Sargassohavet och vandrar till Europa. Akut hotad.',
      en: 'A snake-like fish that is born far away in the Sargasso Sea and migrates to Europe. Critically endangered.',
    },
    photo: {
      file: 'images/european-eel.webp',
      credit: 'jujurenoult, CC BY 4.0',
      source: 'File:Anguilla anguilla Corse.jpg',
    },
  },
  {
    id: 'atlantic-mackerel',
    latin: 'Scomber scombrus',
    name: { fi: 'Makrilli', sv: 'Makrill', en: 'Atlantic mackerel' },
    fact: {
      fi: 'Virtaviivainen parvikala, jonka sinivihreässä selässä on mustia aaltoraitoja ja vatsa on hopeinen.',
      sv: 'En strömlinjeformad stimfisk med svarta vågiga ränder på den blågröna ryggen och silvrig buk.',
      en: 'A streamlined schooling fish with black wavy stripes on its blue-green back and a silvery belly.',
    },
    photo: {
      file: 'images/atlantic-mackerel.webp',
      credit: 'Mikael Nyman, CC BY 4.0',
      source: 'File:Scomber scombrus 217326414.jpg',
    },
  },
  {
    id: 'arctic-char',
    latin: 'Salvelinus alpinus',
    name: { fi: 'Nieriä', sv: 'Röding', en: 'Arctic char' },
    fact: {
      fi: 'Lohikala kylmistä tunturijärvistä. Kutuaikaan vatsa on kirkkaanpunainen ja evien etureunat valkoiset.',
      sv: 'En laxfisk i kalla fjällsjöar. Under leken är buken klarröd och fenornas framkanter vita.',
      en: 'A salmon-like fish of cold mountain lakes. At spawning time its belly is bright red and the front edges of its fins are white.',
    },
    photo: {
      file: 'images/arctic-char.webp',
      credit: 'Xepheid, CC BY-SA 4.0',
      source: 'File:Salvelinus alpinus Lake Inari.jpg',
    },
  },
];
