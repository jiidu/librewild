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
      source: 'File:Flounder have sometimes different colors in his back.jpg',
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
  {
    id: 'largemouth-bass',
    latin: 'Micropterus salmoides',
    name: { fi: 'Isobassi', sv: 'Öringabborre', en: 'Largemouth bass' },
    fact: {
      fi: 'Vihreä ahvenkala, jolla on tumma kylkijuova ja suuri suu, joka ulottuu silmän taakse. Suosittu urheilukala.',
      sv: 'En grön abborrfisk med mörkt sidostreck och stor mun som når bakom ögat. Populär sportfisk.',
      en: 'A green sunfish with a dark side stripe and a big mouth that reaches past the eye. A popular sport fish.',
    },
    photo: {
      file: 'images/largemouth-bass.webp',
      credit: 'USFWS Mountain Prairie, public domain',
      source: 'File:Largemouth Bass (Micropterus salmoides) June 2023 (cropped).jpg',
    },
  },
  {
    id: 'rainbow-trout',
    latin: 'Oncorhynchus mykiss',
    name: { fi: 'Kirjolohi', sv: 'Regnbåge', en: 'Rainbow trout' },
    fact: {
      fi: 'Pilkullinen lohikala, jonka kyljessä kulkee punertava sateenkaarijuova.',
      sv: 'En prickig laxfisk med ett rödaktigt regnbågsband längs sidan.',
      en: 'A spotted salmon-like fish with a pinkish rainbow band along its side.',
    },
    photo: {
      file: 'images/rainbow-trout.webp',
      credit: 'Eric Engbretson, U.S. Fish and Wildlife Service, public domain',
      source: 'File:Close up of rainbow trout fish underwater oncorhynchus mykiss.jpg',
    },
  },
  {
    id: 'channel-catfish',
    latin: 'Ictalurus punctatus',
    name: { fi: 'Täplämonni', sv: 'Prickig dvärgmal', en: 'Channel catfish' },
    unverified: ['fi'],
    fact: {
      fi: 'Harmaa monni, jolla on pitkät viikset ja haarautunut pyrstö. Nuorilla on tummia täpliä.',
      sv: 'En grå mal med långa skäggtömmar och kluven stjärtfena. Unga fiskar har mörka prickar.',
      en: 'A grey catfish with long barbels and a forked tail. Young fish have dark spots.',
    },
    photo: {
      file: 'images/channel-catfish.webp',
      credit: 'Engbretson, Eric / U.S. Fish and Wildlife Service, public domain',
      source: 'File:Ictalurus punctatus 1.jpg',
    },
  },
  {
    id: 'bluegill',
    latin: 'Lepomis macrochirus',
    name: { fi: 'Isoaurinkoahven', sv: 'Blågälad solabborre', en: 'Bluegill' },
    fact: {
      fi: 'Pieni, korkea ja litteä kala, jonka kiduskannen kulmassa on musta laikku. Rinta on usein oranssi.',
      sv: 'En liten, hög och platt fisk med en svart fläck i gällockets hörn. Bröstet är ofta orange.',
      en: 'A small, deep, flat fish with a black spot at the corner of its gill cover. Its breast is often orange.',
    },
    photo: {
      file: 'images/bluegill.webp',
      credit: 'United States Fish and Wildlife Service, Public domain',
      source: 'File:Bluegill.jpg',
    },
  },
  {
    id: 'chinook-salmon',
    latin: 'Oncorhynchus tshawytscha',
    name: { fi: 'Kuningaslohi', sv: 'Kungslax', en: 'Chinook salmon' },
    fact: {
      fi: 'Tyynenmeren lohista suurin. Selässä ja pyrstössä on mustia pilkkuja, ja ikenet ovat mustat.',
      sv: 'Den största av Stillahavslaxarna. Har svarta prickar på ryggen och stjärten, och tandköttet är svart.',
      en: 'The largest of the Pacific salmon. It has black spots on its back and tail, and black gums.',
    },
    photo: {
      file: 'images/chinook-salmon.webp',
      credit: 'USFWS Fish and Aquatic Conservation, public domain',
      source: 'File:Chinook Salmon - 49588728982.jpg',
    },
  },
  {
    id: 'orange-clownfish',
    latin: 'Amphiprion percula',
    name: { fi: 'Kiilavuokkokala', sv: 'Clownfisk', en: 'Orange clownfish' },
    unverified: ['sv'],
    fact: {
      fi: 'Pieni oranssi kala, jossa on kolme mustareunaista valkoista vyötä. Asuu merivuokon pistävien lonkeroiden suojassa.',
      sv: 'En liten orange fisk med tre vita band med svarta kanter. Bor skyddad bland havsanemonens brännande tentakler.',
      en: 'A small orange fish with three black-edged white bands. It lives sheltered among the stinging tentacles of a sea anemone.',
    },
    photo: {
      file: 'images/orange-clownfish.webp',
      credit: 'CrisisRose, CC BY-SA 3.0',
      source: 'File:A. percula.jpg',
    },
  },
  {
    id: 'murray-cod',
    latin: 'Maccullochella peelii',
    name: { fi: 'Jättibassi', sv: 'Murraytorsk', en: 'Murray cod' },
    fact: {
      fi: 'Australian suurin makean veden kala. Vihreänkirjava kylki ja iso suu. Voi elää yli 40-vuotiaaksi.',
      sv: 'Australiens största sötvattensfisk. Grönspräcklig sida och stor mun. Kan bli över 40 år gammal.',
      en: 'Australia\'s largest freshwater fish. It has mottled green sides and a big mouth, and can live for over 40 years.',
    },
    photo: {
      file: 'images/murray-cod.webp',
      credit: 'Lek Khauv, CC BY 4.0',
      source: 'File:Murray Cod, Victoria, AU imported from iNaturalist photo 11430692.jpg',
    },
  },
  {
    id: 'barramundi',
    latin: 'Lates calcarifer',
    name: { fi: 'Barramundi', sv: 'Barramundi', en: 'Barramundi' },
    fact: {
      fi: 'Hopeinen ahvenmainen kala, jolla on terävä pää ja suuri suu. Elää jokisuistoissa ja on suosittu ruokakala.',
      sv: 'En silvrig abborrliknande fisk med spetsigt huvud och stor mun. Lever i flodmynningar och är en populär matfisk.',
      en: 'A silvery perch-like fish with a pointed head and a big mouth. It lives in estuaries and is a popular food fish.',
    },
    photo: {
      file: 'images/barramundi.webp',
      credit: 'Mitch Ames, CC BY-SA 4.0',
      source: 'File:Lates calcarifer, 2014-09-19a.jpg',
    },
  },
  {
    id: 'weedy-seadragon',
    latin: 'Phyllopteryx taeniolatus',
    name: { fi: 'Korulehvähevonen', sv: 'Sjödrake', en: 'Weedy seadragon' },
    fact: {
      fi: 'Merihevosen sukulainen, jonka kehossa on levää muistuttavia lehtimäisiä ulokkeita. Koiras kantaa munia hännässään.',
      sv: 'En släkting till sjöhästen med lövlika utskott som liknar tång. Hanen bär äggen på stjärten.',
      en: 'A relative of the seahorse with leaf-like flaps that look like seaweed. The male carries the eggs on its tail.',
    },
    photo: {
      file: 'images/weedy-seadragon.webp',
      credit: 'Richard Ling, CC BY-SA 3.0',
      source: 'File:Phyllopteryx taeniolatus1.jpg',
    },
  },
  {
    id: 'great-white-shark',
    latin: 'Carcharodon carcharias',
    kind: 'shark',
    name: { fi: 'Valkohai', sv: 'Vithaj', en: 'Great white shark' },
    fact: {
      fi: 'Iso hai, jonka selkä on harmaa ja vatsa valkoinen. Suurin saalistava kala.',
      sv: 'En stor haj med grå rygg och vit buk. Den största rovfisken.',
      en: 'A large shark with a grey back and a white belly. The largest predatory fish.',
    },
    photo: {
      file: 'images/great-white-shark.webp',
      credit: 'Terry Goss, CC BY 2.5',
      source: 'File:White shark.jpg',
    },
  },
  {
    id: 'leafy-seadragon',
    latin: 'Phycodurus eques',
    name: { fi: 'Raitalehvähevonen', sv: 'Flikfisk', en: 'Leafy seadragon' },
    fact: {
      fi: 'Merihevosen sukulainen, jonka lehtimäiset ulokkeet naamioivat sen levän sekaan. Koiras kantaa munat hännässään.',
      sv: 'En släkting till sjöhästen vars bladlika utskott döljer den bland tången. Hanen bär äggen på stjärten.',
      en: 'A relative of the seahorse whose leaf-like lobes hide it among seaweed. The male carries the eggs on his tail.',
    },
    photo: {
      file: 'images/leafy-seadragon.webp',
      credit: 'James Rosindell, CC BY-SA 4.0',
      source: 'File:Leafy Seadragon on Kangaroo Island.jpg',
    },
  },
  {
    id: 'australian-lungfish',
    latin: 'Neoceratodus forsteri',
    name: { fi: 'Australiankeuhkokala', sv: 'Australiensisk lungfisk', en: 'Australian lungfish' },
    fact: {
      fi: 'Ikivanha kalalaji, jolla on kidusten lisäksi yksi keuhko. Isot suomut ja lihaksikkaat, melamaiset evät.',
      sv: 'En uråldrig fiskart som har en lunga utöver gälarna. Stora fjäll och köttiga, paddellika fenor.',
      en: 'An ancient kind of fish that has a lung as well as gills. It has large scales and fleshy, paddle-like fins.',
    },
    photo: {
      file: 'images/australian-lungfish.webp',
      credit: 'Mitch Ames, CC BY-SA 4.0',
      source: 'File:Neoceratodus forsteri, 2014-09-19.JPG',
    },
  },
  {
    id: 'port-jackson-shark',
    latin: 'Heterodontus portusjacksoni',
    kind: 'shark',
    name: { fi: 'Australiansarvihai', sv: 'Port Jacksonhaj', en: 'Port Jackson shark' },
    fact: {
      fi: 'Pieni pohjahai, jolla on tylppä pää ja tummia, valjasmaisia juovia. Munakotelo on korkkiruuvin muotoinen.',
      sv: 'En liten bottenhaj med trubbigt huvud och mörka, selliknande band. Äggkapseln är formad som en korkskruv.',
      en: 'A small bottom-dwelling shark with a blunt head and dark, harness-like bands. Its egg case is shaped like a corkscrew.',
    },
    photo: {
      file: 'images/port-jackson-shark.webp',
      credit: 'Mark Norman / Museum Victoria, CC BY 3.0',
      source: 'File:Heterodontus portusjacksoni wilsons promontory.jpg',
    },
  },
  {
    id: 'spotted-wobbegong',
    latin: 'Orectolobus maculatus',
    kind: 'shark',
    name: { fi: 'Täpläpartahai', sv: 'Fläckig wobbegong', en: 'Spotted wobbegong' },
    unverified: ['sv'],
    fact: {
      fi: 'Litteä hai, jonka kuviot ja suuta reunustavat ihopoimut naamioivat sen merenpohjaan. Väijyy saalista paikallaan.',
      sv: 'En platt haj vars mönster och hudflikar runt munnen döljer den på botten. Ligger stilla och lurar på byten.',
      en: 'A flat shark whose pattern and skin flaps around the mouth hide it on the sea floor. It lies still and ambushes its prey.',
    },
    photo: {
      file: 'images/spotted-wobbegong.webp',
      credit: 'Rick Stuart-Smith / Reef Life Survey, CC BY 4.0',
      source: 'File:Orectolobus maculatus cod ground.jpg',
    },
  },
  {
    id: 'eastern-blue-groper',
    latin: 'Achoerodus viridis',
    name: { fi: 'Australiansinihuulikala', sv: 'Östlig blågylta', en: 'Eastern blue groper' },
    unverified: ['fi', 'sv'],
    fact: {
      fi: 'Iso ja utelias huulikala. Koiras on sininen, naaras ruskea tai punertava. Kaikki syntyvät naaraina, ja osa muuttuu koiraiksi.',
      sv: 'En stor och nyfiken läppfisk. Hanen är blå, honan brun eller rödaktig. Alla föds som honor, och en del blir hanar.',
      en: 'A large, curious wrasse. The male is blue, the female brown or reddish. All are born female, and some later become male.',
    },
    photo: {
      file: 'images/eastern-blue-groper.webp',
      credit: 'Andrew Harvey, CC BY 4.0',
      source: 'File:Eastern Blue Groper, Manly, New South Wales, Australia imported from iNaturalist photo 62196538 (cropped).jpg',
    },
  },
  {
    id: 'whale-shark',
    latin: 'Rhincodon typus',
    kind: 'shark',
    name: { fi: 'Valashai', sv: 'Valhaj', en: 'Whale shark' },
    fact: {
      fi: 'Maailman suurin kala, joka siivilöi vedestä planktonia. Selässä on vaaleita täpliä. Vierailee Ningaloon riutalla.',
      sv: 'Världens största fisk, som silar plankton ur vattnet. Har ljusa fläckar på ryggen. Besöker Ningaloorevet.',
      en: 'The largest fish in the world, which filters plankton from the water. It has pale spots on its back and visits Ningaloo Reef.',
    },
    photo: {
      file: 'images/whale-shark.webp',
      credit: 'Abe Khao Lak, CC BY-SA 4.0',
      source: 'File:Similan Dive Center - great whale shark.jpg',
    },
  },
  {
    id: 'tench',
    latin: 'Tinca tinca',
    name: { fi: 'Suutari', sv: 'Sutare', en: 'Tench' },
    fact: {
      fi: 'Vihertävän kullanruskea, limainen kala, jolla on pyöreät evät ja pienet punaiset silmät. Elää rehevissä, matalissa vesissä.',
      sv: 'En grönaktigt guldbrun, slemmig fisk med rundade fenor och små röda ögon. Lever i näringsrika, grunda vatten.',
      en: 'A greenish-gold, slimy fish with rounded fins and small red eyes. It lives in rich, shallow waters.',
    },
    photo: {
      file: 'images/tench.webp',
      credit: 'Mattia Nocciola, CC BY-SA 4.0',
      source: 'File:Tinca tinca Natural History Museum University of Pisa.jpg',
    },
  },
  {
    id: 'crucian-carp',
    latin: 'Carassius carassius',
    name: { fi: 'Ruutana', sv: 'Ruda', en: 'Crucian carp' },
    fact: {
      fi: 'Korkea, pronssinvärinen kala, jonka selkäevän reuna on kupera. Selviää talven hapettomassa lammessa kuukausia.',
      sv: 'En hög, bronsfärgad fisk med utåtböjd ryggfena. Klarar sig i månader i en syrefri damm på vintern.',
      en: 'A deep-bodied, bronze fish with a rounded back fin. It can survive for months in a pond without oxygen in winter.',
    },
    photo: {
      file: 'images/crucian-carp.webp',
      credit: 'Viridiflavus, CC BY-SA 3.0',
      source: 'File:CarassiusCarassius8.JPG',
    },
  },
  {
    id: 'three-spined-stickleback',
    latin: 'Gasterosteus aculeatus',
    name: { fi: 'Kolmipiikki', sv: 'Storspigg', en: 'Three-spined stickleback' },
    fact: {
      fi: 'Pikkukala, jonka selässä on kolme piikkiä. Keväällä koiraan vatsa on punainen, ja se rakentaa pesän ja vartioi sitä.',
      sv: 'En liten fisk med tre taggar på ryggen. På våren får hanen röd buk, och den bygger ett bo och vaktar det.',
      en: 'A small fish with three spines on its back. In spring the male has a red belly, and he builds a nest and guards it.',
    },
    photo: {
      file: 'images/three-spined-stickleback.webp',
      credit: 'Gilles San Martin, CC BY-SA 2.0',
      source: 'File:Gasterosteus aculeatus - Epinoche - Three-spined stickleback.jpg',
    },
  },
  {
    id: 'lumpfish',
    latin: 'Cyclopterus lumpus',
    name: { fi: 'Rasvakala', sv: 'Sjurygg', en: 'Lumpfish' },
    fact: {
      fi: 'Pullea, suomuton merikala, jonka kyljissä on nystyrivejä. Kiinnittyy kiviin vatsan imukupilla, ja koiras vartioi mätiä.',
      sv: 'En knubbig havsfisk utan fjäll, med rader av knölar längs sidorna. Suger sig fast vid stenar med en sugskål, och hanen vaktar rommen.',
      en: 'A plump sea fish without scales, with rows of knobs along its sides. It clings to rocks with a sucker on its belly, and the male guards the eggs.',
    },
    photo: {
      file: 'images/lumpfish.webp',
      credit: 'Clumpus, CC BY 4.0',
      source: 'File:Cyclopterus lumpus female.jpg',
    },
  },
  {
    id: 'longnose-gar',
    latin: 'Lepisosteus osseus',
    name: { fi: 'Luuhauki', sv: 'Långnosad bengädda', en: 'Longnose gar' },
    fact: {
      fi: 'Pitkä, panssarisuomuinen kala, jolla on hyvin pitkä ja kapea, hampaikas kuono. Voi hengittää myös ilmaa.',
      sv: 'En lång fisk med pansarfjäll och mycket lång, smal nos full av tänder. Kan även andas luft.',
      en: 'A long fish with armour-like scales and a very long, narrow snout full of teeth. It can also breathe air.',
    },
    photo: {
      file: 'images/longnose-gar.webp',
      credit: 'USFWS Mountain-Prairie, public domain',
      source: 'File:Longnose Gar (Lepisosteus osseus) (53084345984).jpg',
    },
  },
  {
    id: 'lake-sturgeon',
    latin: 'Acipenser fulvescens',
    name: { fi: 'Järvisampi', sv: 'Amerikansk stör', en: 'Lake sturgeon' },
    fact: {
      fi: 'Suurten järvien jättiläinen, jolla on luukilpiä kyljissä ja neljä viiksisäiettä. Naaras voi elää yli sata vuotta.',
      sv: 'De stora sjöarnas jätte, med benplattor längs sidorna och fyra skäggtömmar. Honan kan bli över hundra år.',
      en: 'The giant of the Great Lakes, with bony plates along its sides and four barbels. The female can live for over a hundred years.',
    },
    photo: {
      file: 'images/lake-sturgeon.webp',
      credit: 'USFWS Mountain Prairie, public domain',
      source: 'File:Juvenile Acipenser fulvescens black background.jpg',
    },
  },
  {
    id: 'bluespotted-ribbontail-ray',
    latin: 'Taeniura lymma',
    name: { fi: 'Täpläkeihäsrausku', sv: 'Blåfläckig stingrocka', en: 'Bluespotted ribbontail ray' },
    fact: {
      fi: 'Riuttojen rausku, jolla on kirkkaansinisiä täpliä ja siniset juovat hännässä. Hännän piikki on myrkyllinen.',
      sv: 'En rocka på korallrev med klarblå fläckar och blå band på svansen. Svanstaggen är giftig.',
      en: 'A ray of coral reefs with bright blue spots and blue stripes along its tail. The spine on its tail is venomous.',
    },
    photo: {
      file: 'images/bluespotted-ribbontail-ray.webp',
      credit: 'Diego Delso, CC BY-SA 4.0',
      source: 'File:Raya de arrecife (Taeniura lymma), mar Rojo, Egipto, 2023 (cropped).jpg',
    },
  },
  {
    id: 'big-belly-seahorse',
    latin: 'Hippocampus abdominalis',
    name: { fi: 'Vankkamerihevonen', sv: 'Storbukig sjöhäst', en: 'Big-belly seahorse' },
    unverified: ['sv'],
    fact: {
      fi: 'Yksi maailman suurimmista merihevosista, jopa 35 senttiä pitkä. Koiras kantaa poikaset isossa vatsapussissaan.',
      sv: 'En av världens största sjöhästar, upp till 35 centimeter lång. Hanen bär ungarna i sin stora bukpung.',
      en: 'One of the largest seahorses in the world, up to 35 centimetres long. The male carries the young in his big pouch.',
    },
    photo: {
      file: 'images/big-belly-seahorse.webp',
      credit: 'Brian Gratwicke, CC BY 2.0',
      source: 'File:Hippocampus abdominalis, macho.jpg',
    },
  },
  {
    id: 'grey-nurse-shark',
    latin: 'Carcharias taurus',
    kind: 'shark',
    name: { fi: 'Hietahai', sv: 'Sandtigerhaj', en: 'Grey nurse shark' },
    fact: {
      fi: 'Pelottavan näköinen hai, jonka terävät hampaat näkyvät aina, mutta se on rauhallinen. Itärannikon kanta on hyvin uhanalainen.',
      sv: 'En haj som ser skräckinjagande ut med sina synliga, vassa tänder men är lugn. Beståndet vid östkusten är akut hotat.',
      en: 'A shark that looks fierce, with sharp teeth that always show, but is calm. The east coast population is critically endangered.',
    },
    photo: {
      file: 'images/grey-nurse-shark.webp',
      credit: 'Bryce Watts-Parker, CC BY 4.0',
      source: 'File:Sand tiger shark (Carcharias taurus).jpg',
    },
  },
  {
    id: 'atlantic-wolffish',
    latin: 'Anarhichas lupus',
    name: { fi: 'Merikissa', sv: 'Havskatt', en: 'Atlantic wolffish' },
    fact: {
      fi: 'Pitkä, sinertävä pohjakala, jolla on tummia poikkiraitoja. Murskaa vahvoilla hampaillaan simpukoita ja merisiilejä.',
      sv: 'En lång, blåaktig bottenfisk med mörka tvärränder. Krossar musslor och sjöborrar med sina kraftiga tänder.',
      en: 'A long, bluish bottom fish with dark bars. It crushes shellfish and sea urchins with its strong teeth.',
    },
    photo: {
      file: 'images/atlantic-wolffish.webp',
      credit: 'Bjørn Christian Tørrissen, CC BY-SA 4.0',
      source: 'File:Anarhichas-lupus-Atlanterhavsparken.jpg',
    },
  },
  {
    id: 'basking-shark',
    latin: 'Cetorhinus maximus',
    kind: 'shark',
    name: { fi: 'Jättiläishai', sv: 'Brugd', en: 'Basking shark' },
    fact: {
      fi: 'Maailman toiseksi suurin kala. Ui suu ammollaan ja siivilöi vedestä planktonia. Ihmiselle vaaraton.',
      sv: 'Världens näst största fisk. Simmar med vidöppet gap och silar plankton ur vattnet. Ofarlig för människor.',
      en: 'The second largest fish in the world. It swims with its mouth wide open, filtering plankton. It is harmless to people.',
    },
    photo: {
      file: 'images/basking-shark.webp',
      credit: 'Greg Skomal / NOAA Fisheries Service, public domain',
      source: 'File:Cetorhinus maximus by greg skomal.JPG',
    },
  },
  {
    id: 'anglerfish',
    latin: 'Lophius piscatorius',
    name: { fi: 'Merikrotti', sv: 'Marulk', en: 'Angler' },
    fact: {
      fi: 'Litteä pohjakala, jolla on valtava suu. Houkuttelee saaliin lähelle otsassaan olevalla vieheellä.',
      sv: 'En platt bottenfisk med enorm mun. Lockar till sig byten med ett spröt på pannan.',
      en: 'A flat bottom fish with an enormous mouth. It draws prey close with a lure on its forehead.',
    },
    photo: {
      file: 'images/anglerfish.webp',
      credit: 'Libby Keatley, CC BY 4.0',
      source: 'File:Lophius piscatorius in situ off of northern Ireland.jpg',
    },
  },
  {
    id: 'wels-catfish',
    latin: 'Silurus glanis',
    name: { fi: 'Monni', sv: 'Mal', en: 'Wels catfish' },
    fact: {
      fi: 'Euroopan suurimpia makean veden kaloja. Suomuton, leveäpäinen kala, jolla on pitkät viiksisäikeet.',
      sv: 'En av Europas största sötvattensfiskar. En fjällös fisk med brett huvud och långa skäggtömmar.',
      en: 'One of Europe\'s largest freshwater fish. It has no scales, a broad head and long barbels.',
    },
    photo: {
      file: 'images/wels-catfish.webp',
      credit: 'Dieter Florian, CC BY-SA 3.0 de',
      source: 'File:Silurus glanis 02.jpg',
    },
  },
  {
    id: 'common-carp',
    latin: 'Cyprinus carpio',
    name: { fi: 'Karppi', sv: 'Karp', en: 'Common carp' },
    fact: {
      fi: 'Tukeva, isosuomuinen kala, jonka suupielissä on neljä viiksisäiettä. Levitetty istutuksilla ympäri maailmaa.',
      sv: 'En kraftig fisk med stora fjäll och fyra skäggtömmar vid munnen. Har planterats ut över hela världen.',
      en: 'A stout fish with large scales and four barbels at its mouth. It has been introduced all over the world.',
    },
    photo: {
      file: 'images/common-carp.webp',
      credit: 'George Chernilevsky, CC BY-SA 3.0',
      source: 'File:Cyprinus carpio 2008 G1 (cropped).jpg',
    },
  },
  {
    id: 'brook-trout',
    latin: 'Salvelinus fontinalis',
    name: { fi: 'Puronieriä', sv: 'Bäckröding', en: 'Brook trout' },
    fact: {
      fi: 'Itäisen Pohjois-Amerikan kylmien purojen kala. Selässä on vaaleita kiemuroita ja evien etureuna on valkoinen.',
      sv: 'En fisk i kalla bäckar i östra Nordamerika. Ryggen har ljusa slingor och fenorna har vit framkant.',
      en: 'A fish of cold streams in eastern North America. It has pale squiggles on its back and white front edges on its fins.',
    },
    photo: {
      file: 'images/brook-trout.webp',
      credit: 'Jay Fleming (U.S. National Park Service), public domain',
      source: 'File:Brook trout in water.jpg',
    },
  },
  {
    id: 'american-paddlefish',
    latin: 'Polyodon spathula',
    name: { fi: 'Lapasampi', sv: 'Skedstör', en: 'American paddlefish' },
    fact: {
      fi: 'Muinainen kala, jolla on pitkä, melamainen kuono. Siivilöi planktonia Mississippin vesistössä.',
      sv: 'En urtida fisk med lång, paddelformad nos. Silar plankton i Mississippis vattensystem.',
      en: 'An ancient fish with a long, paddle-shaped snout. It filters plankton in the Mississippi river system.',
    },
    photo: {
      file: 'images/american-paddlefish.webp',
      credit: 'U.S. Fish and Wildlife Service, public domain',
      source: 'File:Paddlefish-USFWS-Fish-and-Aquatic-Conservation-2160x1440.jpg',
    },
  },
  {
    id: 'red-lionfish',
    latin: 'Pterois volitans',
    name: { fi: 'Siipisimppu', sv: 'Drakfisk', en: 'Red lionfish' },
    fact: {
      fi: 'Punavalkoraitainen riuttakala, jolla on viuhkamaiset evät ja myrkylliset piikit. Vieraslaji Yhdysvaltain rannikolla.',
      sv: 'En rödvitrandig revfisk med solfjäderslika fenor och giftiga taggar. En främmande art vid USA:s kust.',
      en: 'A red-and-white striped reef fish with fan-like fins and venomous spines. It is an invasive species on the coast of the United States.',
    },
    photo: {
      file: 'images/red-lionfish.webp',
      credit: 'Jens Petersen, edited by Olegiwit and Fir0002, CC BY 2.5',
      source: 'File:Pterois volitans Manado-e edit.jpg',
    },
  },
  {
    id: 'giant-manta-ray',
    latin: 'Mobula birostris',
    name: { fi: 'Paholaisrausku', sv: 'Jättemanta', en: 'Giant manta ray' },
    fact: {
      fi: 'Maailman suurin rausku, leveys jopa seitsemän metriä. Syö planktonia ja on ihmiselle vaaraton.',
      sv: 'Världens största rocka, upp till sju meter bred. Äter plankton och är ofarlig för människor.',
      en: 'The largest ray in the world, up to seven metres wide. It eats plankton and is harmless to people.',
    },
    photo: {
      file: 'images/giant-manta-ray.webp',
      credit: 'jon hanson, CC BY-SA 2.0',
      source: 'File:Manta birostris-Thailand4.jpg',
    },
  },
  {
    id: 'clown-triggerfish',
    latin: 'Balistoides conspicillum',
    name: { fi: 'Pantterisäppikala', sv: 'Clowntryckare', en: 'Clown triggerfish' },
    fact: {
      fi: 'Tumma riuttakala, jonka vatsassa on suuria valkoisia täpliä ja jonka suu on keltainen. Lukitsee selkäpiikkinsä pystyyn.',
      sv: 'En mörk revfisk med stora vita fläckar på buken och gul mun. Kan låsa sin ryggtagg i upprätt läge.',
      en: 'A dark reef fish with big white spots on its belly and a yellow mouth. It can lock its back spine upright.',
    },
    photo: {
      file: 'images/clown-triggerfish.webp',
      credit: 'Amada44, CC BY-SA 3.0',
      source: 'File:Balistoides conspicillum 2607.jpg',
    },
  },
  {
    id: 'tiger-shark',
    latin: 'Galeocerdo cuvier',
    kind: 'shark',
    name: { fi: 'Tiikerihai', sv: 'Tigerhaj', en: 'Tiger shark' },
    fact: {
      fi: 'Suuri hai, jonka kyljissä on tummia raitoja etenkin nuorena. Syö lähes kaikkea, myös merikilpikonnia.',
      sv: 'En stor haj med mörka ränder på sidorna, särskilt som ung. Äter nästan allt, även havssköldpaddor.',
      en: 'A large shark with dark stripes on its sides, especially when young. It eats almost anything, even sea turtles.',
    },
    photo: {
      file: 'images/tiger-shark.webp',
      credit: 'Albert kok, CC BY-SA 3.0',
      source: 'File:Tiger shark.jpg',
    },
  },
  {
    id: 'blue-tang',
    latin: 'Paracanthurus hepatus',
    name: { fi: 'Palettivälskäri', sv: 'Palettkirurg', en: 'Blue tang' },
    fact: {
      fi: 'Kirkkaansininen riuttakala, jolla on musta kuvio ja keltainen pyrstö. Pyrstön tyvessä on terävä piikki.',
      sv: 'En klarblå revfisk med svart teckning och gul stjärt. Vid stjärtroten sitter en vass tagg.',
      en: 'A bright blue reef fish with a black pattern and a yellow tail. It has a sharp spine at the base of the tail.',
    },
    photo: {
      file: 'images/blue-tang.webp',
      credit: 'DerHans04, CC BY-SA 3.0',
      source: 'File:Paletten-Doktorfisch Münster.JPG',
    },
  },
  {
    id: 'grayling',
    latin: 'Thymallus thymallus',
    name: { fi: 'Harjus', sv: 'Harr', en: 'Grayling' },
    fact: {
      fi: 'Lohikala, jolla on valtava, purjemainen selkäevä. Viihtyy kirkkaissa ja virtaavissa koskivesissä.',
      sv: 'En laxfisk med en väldig, segelliknande ryggfena. Trivs i klara, strömmande forsar.',
      en: 'A salmon relative with a huge, sail-like back fin. It lives in clear, fast-flowing rivers.',
    },
    photo: {
      file: 'images/grayling.webp',
      credit: 'Original uploader was Orjatar at fi.wikipedia, CC BY-SA 3.0',
      source: 'File:Harjus.JPG',
    },
  },
  {
    id: 'european-smelt',
    latin: 'Osmerus eperlanus',
    name: { fi: 'Kuore', sv: 'Nors', en: 'European smelt' },
    fact: {
      fi: 'Pieni, läpikuultava hopeinen kala, joka tuoksuu kurkulta. Nousee keväällä jokiin kutemaan.',
      sv: 'En liten, genomskinlig silvrig fisk som luktar gurka. Går upp i åar för att leka på våren.',
      en: 'A small, see-through silvery fish that smells of cucumber. It swims up rivers to spawn in spring.',
    },
    photo: {
      file: 'images/european-smelt.webp',
      credit: 'WHell at German Wikipedia, public domain',
      source: 'File:Stint Portrait-kl.jpg',
    },
  },
  {
    id: 'atlantic-herring',
    latin: 'Clupea harengus',
    name: { fi: 'Silli', sv: 'Sill', en: 'Atlantic herring' },
    fact: {
      fi: 'Hopeinen parvikala, joka on yksi maailman runsaimmista kaloista. Itämeren pienempää muotoa kutsutaan silakaksi.',
      sv: 'En silvrig stimfisk som är en av världens talrikaste fiskar. Östersjöns mindre form kallas strömming.',
      en: 'A silvery schooling fish, one of the most numerous fish in the world. The smaller Baltic form is called Baltic herring.',
    },
    photo: {
      file: 'images/atlantic-herring.webp',
      credit: 'zakqaryroy, CC BY 4.0',
      source: 'File:Clupea harengus New Jersey.jpg',
    },
  },
  {
    id: 'common-bleak',
    latin: 'Alburnus alburnus',
    name: { fi: 'Salakka', sv: 'Löja', en: 'Common bleak' },
    fact: {
      fi: 'Pieni, hoikka ja kirkkaan hopeinen kala, joka uiskentelee parvina pinnan lähellä. Sen suomuista tehtiin ennen helmiä.',
      sv: 'En liten, smal och klart silvrig fisk som simmar i stim nära ytan. Av dess fjäll gjorde man förr pärlor.',
      en: 'A small, slim, bright silver fish that swims in shoals near the surface. Its scales were once used to make fake pearls.',
    },
    photo: {
      file: 'images/common-bleak.webp',
      credit: 'Piet Spaans, CC BY-SA 2.5',
      source: 'File:AlburnusAlburnus1.JPG',
    },
  },
  {
    id: 'asp',
    latin: 'Leuciscus aspius',
    name: { fi: 'Toutain', sv: 'Asp', en: 'Asp' },
    fact: {
      fi: 'Suuri, petokalaksi muuttunut särkikala, jolla on iso suu. Saalistaa pikkukaloja pinnassa näyttävin hyökkäyksin.',
      sv: 'En stor rovlevande karpfisk med stor mun. Jagar småfisk i ytan med våldsamma attacker.',
      en: 'A large predatory member of the carp family with a big mouth. It hunts small fish at the surface in splashy attacks.',
    },
    photo: {
      file: 'images/asp.webp',
      credit: 'Karelj, public domain',
      source: 'File:Aspius aspius Prague Vltava 1 (cropped).jpg',
    },
  },
  {
    id: 'common-minnow',
    latin: 'Phoxinus phoxinus',
    name: { fi: 'Mutu', sv: 'Elritsa', en: 'Common minnow' },
    fact: {
      fi: 'Pieni parvikala puroissa ja kirkkaissa järvissä. Kutuaikaan koiraan vatsa muuttuu punaiseksi.',
      sv: 'En liten stimfisk i bäckar och klara sjöar. Under leken blir hanens buk röd.',
      en: 'A small schooling fish of streams and clear lakes. In the spawning season the male\'s belly turns red.',
    },
    photo: {
      file: 'images/common-minnow.webp',
      credit: 'Adrien Pinot, CC BY-SA 3.0',
      source: 'File:Vairon WIKI800px (cropped).JPG',
    },
  },
  {
    id: 'eelpout',
    latin: 'Zoarces viviparus',
    name: { fi: 'Kivinilkka', sv: 'Tånglake', en: 'Eelpout' },
    fact: {
      fi: 'Ankeriasmainen pohjakala, joka synnyttää eläviä poikasia. Sen ruodot ovat vihreät.',
      sv: 'En ålliknande bottenfisk som föder levande ungar. Dess ben är gröna.',
      en: 'An eel-like fish of the seabed that gives birth to live young. Its bones are green.',
    },
    photo: {
      file: 'images/eelpout.webp',
      credit: 'Klaus Kevin Kristensen, CC BY 4.0',
      source: 'File:Zoarces viviparus 106938337.jpg',
    },
  },
  {
    id: 'european-plaice',
    latin: 'Pleuronectes platessa',
    name: { fi: 'Punakampela', sv: 'Rödspätta', en: 'European plaice' },
    fact: {
      fi: 'Litteä kampela, jonka ruskeassa yläpinnassa on oransseja täpliä. Molemmat silmät ovat samalla puolella päätä.',
      sv: 'En platt plattfisk med orange prickar på den bruna ovansidan. Båda ögonen sitter på samma sida av huvudet.',
      en: 'A flatfish with orange spots on its brown upper side. Both eyes are on the same side of its head.',
    },
    photo: {
      file: 'images/european-plaice.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Pleuronectes platessa.jpg',
    },
  },
  {
    id: 'turbot',
    latin: 'Scophthalmus maximus',
    name: { fi: 'Piikkikampela', sv: 'Piggvar', en: 'Turbot' },
    fact: {
      fi: 'Lähes pyöreä kampela, jonka ruskeassa nahassa on luunystyjä. Vaihtaa väriään pohjan mukaan.',
      sv: 'En nästan rund plattfisk med benknölar i den bruna huden. Byter färg efter botten.',
      en: 'An almost round flatfish with bony knobs in its brown skin. It changes colour to match the seabed.',
    },
    photo: {
      file: 'images/turbot.webp',
      credit: 'Jose Luis Cernadas Iglesias, CC BY 2.0',
      source: 'File:Rodaballo, Galiza.jpg',
    },
  },
  {
    id: 'atlantic-halibut',
    latin: 'Hippoglossus hippoglossus',
    name: { fi: 'Ruijanpallas', sv: 'Hälleflundra', en: 'Atlantic halibut' },
    fact: {
      fi: 'Maailman suurin kampela, joka voi kasvaa yli kahden metrin pituiseksi. Elää kylmissä syvissä vesissä.',
      sv: 'Världens största plattfisk, som kan bli över två meter lång. Lever i kallt, djupt vatten.',
      en: 'The largest flatfish in the world; it can grow over two metres long. It lives in cold, deep water.',
    },
    photo: {
      file: 'images/atlantic-halibut.webp',
      credit: 'Vsevolod Rudyi, CC BY 4.0',
      source: 'File:Hippoglossus hippoglossus 196509307.jpg',
    },
  },
  {
    id: 'saithe',
    latin: 'Pollachius virens',
    name: { fi: 'Seiti', sv: 'Gråsej', en: 'Saithe' },
    fact: {
      fi: 'Turskakala, jolla on tumma vihreänharmaa selkä ja vaalea kylkiviiva. Liikkuu suurina parvina.',
      sv: 'En torskfisk med mörk grågrön rygg och ljus sidolinje. Rör sig i stora stim.',
      en: 'A member of the cod family with a dark greenish-grey back and a pale lateral line. It travels in large shoals.',
    },
    photo: {
      file: 'images/saithe.webp',
      credit: 'Tino Strauss, CC BY-SA 3.0',
      source: 'File:Pollachius virens 01.jpg',
    },
  },
  {
    id: 'spiny-dogfish',
    latin: 'Squalus acanthias',
    kind: 'shark',
    name: { fi: 'Piikkihai', sv: 'Pigghaj', en: 'Spiny dogfish' },
    fact: {
      fi: 'Pieni, valkotäpläinen hai, jonka selkäevien edessä on myrkylliset piikit. Voi elää yli 70-vuotiaaksi.',
      sv: 'En liten, vitprickig haj med giftiga taggar framför ryggfenorna. Kan bli över 70 år.',
      en: 'A small, white-spotted shark with venomous spines in front of its back fins. It can live for over 70 years.',
    },
    photo: {
      file: 'images/spiny-dogfish.webp',
      credit: 'Haplochromis, public domain',
      source: 'File:Squalus acanthias2.jpg',
    },
  },
  {
    id: 'greenland-shark',
    latin: 'Somniosus microcephalus',
    kind: 'shark',
    name: { fi: 'Holkeri', sv: 'Håkäring', en: 'Greenland shark' },
    fact: {
      fi: 'Hidas arktinen hai, joka voi elää yli 250 vuotta, pidempään kuin mikään muu selkärankainen.',
      sv: 'En långsam arktisk haj som kan bli över 250 år, äldre än något annat ryggradsdjur.',
      en: 'A slow Arctic shark that can live for over 250 years, longer than any other animal with a backbone.',
    },
    photo: {
      file: 'images/greenland-shark.webp',
      credit: 'NOAA Okeanos Explorer Program, public domain',
      source: 'File:Somniosus microcephalus okeanos.jpg',
    },
  },
  {
    id: 'thornback-ray',
    latin: 'Raja clavata',
    name: { fi: 'Okarausku', sv: 'Knaggrocka', en: 'Thornback ray' },
    fact: {
      fi: 'Litteä rausku, jonka selässä ja hännässä on piikkinystyjä. Makaa hiekkapohjalla ja syö rapuja.',
      sv: 'En platt rocka med taggiga knölar på ryggen och stjärten. Ligger på sandbotten och äter krabbor.',
      en: 'A flat ray with thorny knobs on its back and tail. It lies on sandy seabeds and eats crabs.',
    },
    photo: {
      file: 'images/thornback-ray.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Raja clavata (juv).jpg',
    },
  },
  {
    id: 'european-river-lamprey',
    latin: 'Lampetra fluviatilis',
    name: { fi: 'Nahkiainen', sv: 'Flodnejonöga', en: 'European river lamprey' },
    fact: {
      fi: 'Ankeriasmainen leuaton kala, jolla on imukuppisuu. Nousee syksyllä jokiin, ja sitä pyydetään mertoilla.',
      sv: 'En ålliknande käklös fisk med sugmun. Går upp i älvarna på hösten och fångas i mjärdar.',
      en: 'An eel-like jawless fish with a sucker mouth. It swims up rivers in autumn and is caught in traps.',
    },
    photo: {
      file: 'images/european-river-lamprey.webp',
      credit: 'Tiit Hunt, CC BY-SA 3.0',
      source: 'File:Jõesilmud2.jpg',
    },
  },
  {
    id: 'cuckoo-wrasse',
    latin: 'Labrus mixtus',
    name: { fi: 'Sinihuulikala', sv: 'Blågylta', en: 'Cuckoo wrasse' },
    fact: {
      fi: 'Koiras on oranssi ja kirkkaansininen, naaras oranssinpunainen. Kaikki syntyvät naaraiksi, ja osa muuttuu myöhemmin koiraiksi.',
      sv: 'Hanen är orange och klarblå, honan orangeröd. Alla föds som honor, och en del blir senare hanar.',
      en: 'The male is orange and bright blue, the female orange-red. All are born female, and some later turn into males.',
    },
    photo: {
      file: 'images/cuckoo-wrasse.webp',
      credit: 'libbykeatley, CC BY 4.0',
      source: 'File:Labrus mixtus N Ireland male.jpg',
    },
  },
  {
    id: 'ocean-sunfish',
    latin: 'Mola mola',
    name: { fi: 'Möhkäkala', sv: 'Klumpfisk', en: 'Ocean sunfish' },
    fact: {
      fi: 'Maailman painavin luukala, joka näyttää pelkältä päältä. Lekottelee kyljellään meren pinnassa.',
      sv: 'Världens tyngsta benfisk, som ser ut som bara ett huvud. Solar sig liggande på sidan i havsytan.',
      en: 'The heaviest bony fish in the world; it looks like just a head. It basks on its side at the surface.',
    },
    photo: {
      file: 'images/ocean-sunfish.webp',
      credit: 'U.S. National Oceanic and Atmospheric Administration, public domain',
      source: 'File:Mola mola.jpg',
    },
  },
  {
    id: 'walleye',
    latin: 'Sander vitreus',
    name: { fi: 'Valkosilmäkuha', sv: 'Glasögongös', en: 'Walleye' },
    fact: {
      fi: 'Kuhan amerikkalainen sukulainen, jonka suuret silmät heijastavat valoa. Näkee hyvin hämärässä ja sameassa vedessä.',
      sv: 'En amerikansk släkting till gösen vars stora ögon reflekterar ljus. Ser bra i skymning och grumligt vatten.',
      en: 'An American relative of the zander whose big eyes reflect light. It sees well at dusk and in murky water.',
    },
    photo: {
      file: 'images/walleye.webp',
      credit: 'Engbretson, Eric / U.S. Fish and Wildlife Service, public domain',
      source: 'File:Sander vitreus.jpg',
    },
  },
  {
    id: 'yellow-perch',
    latin: 'Perca flavescens',
    name: { fi: 'Kelta-ahven', sv: 'Gul abborre', en: 'Yellow perch' },
    fact: {
      fi: 'Ahvenen amerikkalainen sukulainen, jolla on keltaiset kyljet ja tummat poikkiraidat.',
      sv: 'Abborrens amerikanska släkting, med gula sidor och mörka tvärband.',
      en: 'The American cousin of the European perch, with yellow sides and dark vertical bars.',
    },
    photo: {
      file: 'images/yellow-perch.webp',
      credit: 'Robert Colletta, public domain',
      source: 'File:D3149-1. yellow perch (Perca flavescens).jpg',
    },
  },
  {
    id: 'pumpkinseed',
    latin: 'Lepomis gibbosus',
    name: { fi: 'Aurinkoahven', sv: 'Solabborre', en: 'Pumpkinseed' },
    fact: {
      fi: 'Pieni, pyöreä ja värikäs ahvenkala, jonka kiduskannessa on punainen täplä. Vahtii pesäänsä tarkasti.',
      sv: 'En liten, rund och färggrann abborrfisk med röd fläck på gällocket. Vaktar sitt bo noga.',
      en: 'A small, round, colourful sunfish with a red spot on its gill cover. It guards its nest closely.',
    },
    photo: {
      file: 'images/pumpkinseed.webp',
      credit: 'Cephas, CC BY-SA 3.0',
      source: 'File:Lepomis gibbosus PAQ.jpg',
    },
  },
  {
    id: 'muskellunge',
    latin: 'Esox masquinongy',
    name: { fi: 'Jättihauki', sv: 'Maskalung', en: 'Muskellunge' },
    fact: {
      fi: 'Hauen jättimäinen amerikkalainen sukulainen, joka voi kasvaa puolentoista metrin mittaiseksi.',
      sv: 'Gäddans jättelika amerikanska släkting, som kan bli en och en halv meter lång.',
      en: 'A giant American relative of the pike that can grow one and a half metres long.',
    },
    photo: {
      file: 'images/muskellunge.webp',
      credit: 'Engbretson, Eric / U.S. Fish and Wildlife Service, public domain',
      source: 'File:Esox masquinongyeditcrop.jpg',
    },
  },
  {
    id: 'sockeye-salmon',
    latin: 'Oncorhynchus nerka',
    name: { fi: 'Punalohi', sv: 'Indianlax', en: 'Sockeye salmon' },
    fact: {
      fi: 'Kutuaikaan lohen ruumis muuttuu tulipunaiseksi ja pää vihreäksi. Nousee miljoonina Alaskan jokiin.',
      sv: 'Vid leken blir laxens kropp eldröd och huvudet grönt. Går upp i Alaskas älvar i miljoner.',
      en: 'At spawning time its body turns bright red and its head green. Millions swim up the rivers of Alaska.',
    },
    photo: {
      file: 'images/sockeye-salmon.webp',
      credit: 'USFWS - Pacific Region, CC BY 2.0',
      source: 'File:Sammamish kokanee (51666400632).jpg',
    },
  },
  {
    id: 'cutthroat-trout',
    latin: 'Oncorhynchus clarkii',
    name: { fi: 'Punakurkkulohi', sv: 'Strupsnittsöring', en: 'Cutthroat trout' },
    fact: {
      fi: 'Taimen, jonka alaleuan alla on punaiset juovat kuin viilto. Elää lännen vuoristopuroissa.',
      sv: 'En öring med röda streck under underkäken som ett snitt. Lever i bergsbäckar i västra USA.',
      en: 'A trout with red slashes under its lower jaw. It lives in the mountain streams of the West.',
    },
    photo: {
      file: 'images/cutthroat-trout.webp',
      credit: 'Kriscotta, public domain',
      source: 'File:Greenbackcutthroat.jpg',
    },
  },
  {
    id: 'alligator-gar',
    latin: 'Atractosteus spatula',
    name: { fi: 'Alligaattorikaimaani (tarkistettavana)', sv: 'Alligatorbengädda', en: 'Alligator gar' },
    fact: {
      fi: 'Ikivanha kala, jolla on leveä alligaattorimainen kuono ja panssarimaiset suomut. Voi kasvaa kolmen metrin pituiseksi.',
      sv: 'En urgammal fisk med bred, alligatorlik nos och pansarliknande fjäll. Kan bli tre meter lång.',
      en: 'An ancient fish with a broad, alligator-like snout and armoured scales. It can grow three metres long.',
    },
    photo: {
      file: 'images/alligator-gar.webp',
      credit: 'Cymothoa exigua, CC BY-SA 3.0',
      source: 'File:Atractosteus spatula (Alligatorhecht).jpg',
    },
  },
  {
    id: 'atlantic-tarpon',
    latin: 'Megalops atlanticus',
    name: { fi: 'Tarponi', sv: 'Tarpon', en: 'Atlantic tarpon' },
    fact: {
      fi: 'Iso hopeinen kala, jolla on isot suomut ja ylöspäin kääntynyt suu. Hyppii korkealle koukussa ollessaan.',
      sv: 'En stor silvrig fisk med stora fjäll och uppåtvänd mun. Hoppar högt när den har fastnat på kroken.',
      en: 'A large silver fish with big scales and an upturned mouth. It leaps high when hooked.',
    },
    photo: {
      file: 'images/atlantic-tarpon.webp',
      credit: 'Daiju Azuma, CC BY-SA 4.0',
      source: 'File:Megalops atlanticus by DaijuAzuma.jpg',
    },
  },
  {
    id: 'great-barracuda',
    latin: 'Sphyraena barracuda',
    name: { fi: 'Barrakuda', sv: 'Stor barracuda (under granskning)', en: 'Great barracuda' },
    fact: {
      fi: 'Pitkä, hopeinen petokala, jolla on näkyvät terävät hampaat. Ui hetkessä huippuvauhtiin.',
      sv: 'En lång silvrig rovfisk med synliga vassa tänder. Når toppfart på ett ögonblick.',
      en: 'A long, silvery predator with visible sharp teeth. It reaches top speed in an instant.',
    },
    photo: {
      file: 'images/great-barracuda.webp',
      credit: 'Diego Delso, CC BY-SA 4.0',
      source: 'File:Gran barracuda (Sphyraena barracuda), Yeda, Arabia Saudita, 2025-05-20, DD 118.jpg',
    },
  },
  {
    id: 'great-hammerhead',
    latin: 'Sphyrna mokarran',
    kind: 'shark',
    name: { fi: 'Isovasarahai', sv: 'Stor hammarhaj', en: 'Great hammerhead' },
    fact: {
      fi: 'Suurin vasarahai. Leveän pään ansiosta se näkee ympärilleen ja löytää hiekkaan piiloutuneet rauskut.',
      sv: 'Den största hammarhajen. Det breda huvudet hjälper den att se runt sig och hitta rockor som gömt sig i sanden.',
      en: 'The largest hammerhead. Its wide head helps it see around itself and find rays hidden in the sand.',
    },
    photo: {
      file: 'images/great-hammerhead.webp',
      credit: 'DataBase Center for Life Science (DBCLS), CC BY 4.0',
      source: 'File:202411 Sphyrna mokarran.svg',
    },
  },
  {
    id: 'bull-shark',
    latin: 'Carcharhinus leucas',
    kind: 'shark',
    name: { fi: 'Härkähai', sv: 'Tjurhaj', en: 'Bull shark' },
    fact: {
      fi: 'Tanakka hai, joka voi uida jokia pitkin kauas sisämaahan makeaan veteen.',
      sv: 'En kraftig haj som kan simma långt upp i floder i sötvatten.',
      en: 'A stocky shark that can swim far up rivers into fresh water.',
    },
    photo: {
      file: 'images/bull-shark.webp',
      credit: 'Pterantula, CC BY 2.5',
      source: 'File:Bullshark Beqa Fiji 2007.jpg',
    },
  },
  {
    id: 'mahi-mahi',
    latin: 'Coryphaena hippurus',
    name: { fi: 'Dolfiini', sv: 'Guldmakrill', en: 'Mahi-mahi' },
    fact: {
      fi: 'Kirkkaan kullanvihreä ja sininen avomeren kala. Koiraalla on korkea, pysty otsa.',
      sv: 'En klart guldgrön och blå fisk på öppet hav. Hanen har en hög, lodrät panna.',
      en: 'A bright golden-green and blue fish of the open ocean. The male has a high, steep forehead.',
    },
    photo: {
      file: 'images/mahi-mahi.webp',
      credit: 'Nick Tobler (Cowturtle), CC BY 4.0',
      source: 'File:Common Dolphinfish, Bali Sea, Bali, ID imported from iNaturalist photo 540579538 (cropped).jpg',
    },
  },
  {
    id: 'queen-angelfish',
    latin: 'Holacanthus ciliaris',
    name: { fi: 'Kuningatarenkelikala (tarkistettavana)', sv: 'Drottningkejsarfisk (under granskning)', en: 'Queen angelfish' },
    fact: {
      fi: 'Kirkkaan sininen ja keltainen koralliriuttojen kala. Otsassa on sinireunainen tumma täplä kuin kruunu.',
      sv: 'En klart blå och gul fisk på korallreven. Pannan har en blåkantad mörk fläck som en krona.',
      en: 'A bright blue and yellow reef fish. Its forehead has a blue-ringed dark spot like a crown.',
    },
    photo: {
      file: 'images/queen-angelfish.webp',
      credit: 'Stan Shebs, CC BY-SA 3.0',
      source: 'File:Holacanthus ciliaris 2.jpg',
    },
  },
  {
    id: 'garibaldi',
    latin: 'Hypsypops rubicundus',
    name: { fi: 'Garibaldiahven', sv: 'Garibaldifisk', en: 'Garibaldi' },
    fact: {
      fi: 'Kirkkaan oranssi kala Kalifornian rannikon levämetsissä. Koiras puolustaa pesäänsä jopa sukeltajilta.',
      sv: 'En klart orange fisk i tångskogarna vid Kaliforniens kust. Hanen försvarar sitt bo till och med mot dykare.',
      en: 'A bright orange fish of the Californian kelp forests. The male defends its nest even against divers.',
    },
    photo: {
      file: 'images/garibaldi.webp',
      credit: 'Stan Shebs, CC BY-SA 3.0',
      source: 'File:Hypsypops rubicundus adult.jpg',
    },
  },
  {
    id: 'spotted-eagle-ray',
    latin: 'Aetobatus narinari',
    name: { fi: 'Tähtikotkarausku', sv: 'Prickig örnrocka (under granskning)', en: 'Spotted eagle ray' },
    fact: {
      fi: 'Tumma rausku, jonka selässä on valkoisia täpliä. Liitää vedessä kuin lintu ja hyppää joskus pinnan yläpuolelle.',
      sv: 'En mörk rocka med vita prickar på ryggen. Glider genom vattnet som en fågel och hoppar ibland ur vattnet.',
      en: 'A dark ray with white spots on its back. It glides through the water like a bird and sometimes leaps out.',
    },
    photo: {
      file: 'images/spotted-eagle-ray.webp',
      credit: 'john norton, CC BY 2.0',
      source: 'File:Spotted Eagle Ray (Aetobatus narinari)2.jpg',
    },
  },
  {
    id: 'golden-perch',
    latin: 'Macquaria ambigua',
    name: { fi: 'Kultabassi', sv: 'Gul flodabborre', en: 'Golden perch' },
    fact: {
      fi: 'Kullankeltainen ahvenmainen kala Australian sisämaan joista. Kutee tulvien aikaan.',
      sv: 'En guldgul abborrliknande fisk från floderna i Australiens inland. Leker när floderna svämmar över.',
      en: 'A golden-yellow perch-like fish from the inland rivers of Australia. It spawns when the rivers flood.',
    },
    photo: {
      file: 'images/golden-perch.webp',
      credit: 'Codman, CC BY-SA 3.0',
      source: 'File:Golden perch.JPG',
    },
  },
  {
    id: 'leopard-coral-grouper',
    latin: 'Plectropomus leopardus',
    name: { fi: 'Leopardimeriahven (tarkistettavana)', sv: 'Leopardgrouper', en: 'Leopard coral grouper' },
    fact: {
      fi: 'Punainen riuttakala, jonka pinnassa on pieniä sinisiä täpliä. Vaihtaa sukupuoltaan naaraasta koiraaksi.',
      sv: 'En röd revfisk täckt av små blå prickar. Byter kön från hona till hane.',
      en: 'A red reef fish covered in tiny blue spots. It changes sex from female to male.',
    },
    photo: {
      file: 'images/leopard-coral-grouper.webp',
      credit: 'portioid, CC BY-SA 4.0',
      source: 'File:Plectropomus leopardus 326868772.jpg',
    },
  },
  {
    id: 'humphead-wrasse',
    latin: 'Cheilinus undulatus',
    name: { fi: 'Kyhmyhuulikala', sv: 'Napoleonfisk', en: 'Humphead wrasse' },
    fact: {
      fi: 'Valtava vihreänsininen huulikala, jonka otsassa on kyhmy. Syö myrkyllisiä piikkinahkaisia ja meritähtiä.',
      sv: 'En väldig grönblå läppfisk med en puckel på pannan. Äter giftiga taggsjöstjärnor.',
      en: 'A huge green-blue wrasse with a hump on its forehead. It eats poisonous crown-of-thorns starfish.',
    },
    photo: {
      file: 'images/humphead-wrasse.webp',
      credit: 'R Vasconcellos, CC BY 4.0',
      source: 'File:Cheilinus undulatus - R Vasconcellos - 582969181.jpeg',
    },
  },
  {
    id: 'moorish-idol',
    latin: 'Zanclus cornutus',
    name: { fi: 'Sarvikala', sv: 'Morisk idol (under granskning)', en: 'Moorish idol' },
    fact: {
      fi: 'Mustan, valkoisen ja keltaisen raidallinen kala, jolla on pitkä sirppimäinen selkäevä.',
      sv: 'En svart, vit och gul randig fisk med lång skärformad ryggfena.',
      en: 'A fish striped in black, white and yellow, with a long, sickle-shaped back fin.',
    },
    photo: {
      file: 'images/moorish-idol.webp',
      credit: 'Diego Delso, CC BY-SA 4.0',
      source: 'File:Ídolo moro (Zanclus cornutus), Los Cabos, Baja California, México, 2024-12-17, DD 54.jpg',
    },
  },
  {
    id: 'yellow-boxfish',
    latin: 'Ostracion cubicum',
    name: { fi: 'Keltalaatikkokala (tarkistettavana)', sv: 'Gul koffertfisk (under granskning)', en: 'Yellow boxfish' },
    fact: {
      fi: 'Nuori kala on kirkkaankeltainen ja mustatäpläinen kuutio. Iho erittää myrkkyä, kun kalaa uhataan.',
      sv: 'Ungfisken är en klargul kub med svarta prickar. Huden avger gift när fisken hotas.',
      en: 'Young fish are bright yellow cubes with black spots. The skin releases poison when the fish is threatened.',
    },
    photo: {
      file: 'images/yellow-boxfish.webp',
      credit: 'Rickard Zerpe, CC BY 2.0',
      source: 'File:Yellow boxfish (Ostracion cubicus) (40814638873).jpg',
    },
  },
  {
    id: 'reef-stonefish',
    latin: 'Synanceia verrucosa',
    name: { fi: 'Velhokala', sv: 'Stenfisk (under granskning)', en: 'Reef stonefish' },
    fact: {
      fi: 'Maailman myrkyllisin kala. Näyttää levän peittämältä kiveltä, ja selkäevän piikit pistävät myrkkyä.',
      sv: 'Världens giftigaste fisk. Ser ut som en algklädd sten, och ryggfenans taggar sprutar in gift.',
      en: 'The most venomous fish in the world. It looks like a weedy rock, and the spines of its back fin inject venom.',
    },
    photo: {
      file: 'images/reef-stonefish.webp',
      credit: 'DanielloFlorenco, CC BY-SA 4.0',
      source: 'File:Synanceia verrucosa2.jpg',
    },
  },
  {
    id: 'epaulette-shark',
    latin: 'Hemiscyllium ocellatum',
    kind: 'shark',
    name: { fi: 'Epolettihai', sv: 'Epåletthaj', en: 'Epaulette shark' },
    fact: {
      fi: 'Pieni hai, joka kävelee evillään riutan matalikoissa. Kestää pitkiä aikoja hapettomissa vesilammikoissa.',
      sv: 'En liten haj som går på fenorna i revets grunda vatten. Klarar sig länge i syrefattiga tidvattenpölar.',
      en: 'A small shark that walks on its fins in shallow reefs. It survives long spells in oxygen-poor rock pools.',
    },
    photo: {
      file: 'images/epaulette-shark.webp',
      credit: 'Citron, CC BY-SA 3.0',
      source: 'File:Hemiscyllium ocellatum Océanopolis.jpg',
    },
  },
  {
    id: 'emperor-angelfish',
    latin: 'Pomacanthus imperator',
    name: { fi: 'Keisarikala', sv: 'Nikobarkejsare', en: 'Emperor angelfish' },
    fact: {
      fi: 'Aikuinen on sinikeltaisen raidallinen ja nuori sininen ja valkokiemurainen. Ne näyttävät aivan eri lajeilta.',
      sv: 'Den vuxna är randig i blått och gult, ungfisken blå med vita virvlar. De ser ut som helt olika arter.',
      en: 'Adults are striped blue and yellow, while the young are blue with white swirls. They look like different species.',
    },
    photo: {
      file: 'images/emperor-angelfish.webp',
      credit: 'Diego Delso, CC BY-SA 4.0',
      source: 'File:Pez ángel emperador (Pomacanthus imperator), mar Rojo, Egipto, 2023-04-17, DD 104.jpg',
    },
  },
  {
    id: 'harlequin-tuskfish',
    latin: 'Choerodon fasciatus',
    name: { fi: 'Harlekiinihuulikala', sv: 'Harlekinläppfisk (under granskning)', en: 'Harlequin tuskfish' },
    fact: {
      fi: 'Oranssin ja sinisen raidallinen huulikala, jolla on kirkkaansiniset hampaat. Käyttää kiveä apuna avatakseen simpukoita.',
      sv: 'En orange- och blårandig läppfisk med klarblå tänder. Använder en sten för att knäcka musslor.',
      en: 'An orange-and-blue striped wrasse with bright blue teeth. It uses a rock to crack open shellfish.',
    },
    photo: {
      file: 'images/harlequin-tuskfish.webp',
      credit: 'Leonard Low from Australia, CC BY 2.0',
      source: 'File:Choerodon fasciatus.jpg',
    },
  },
  {
    id: 'common-whitefish',
    latin: 'Coregonus lavaretus',
    name: { fi: 'Siika', sv: 'Sik', en: 'Common whitefish' },
    fact: {
      fi: 'Hopeinen lohikala, jolla on pieni pää ja rasvaevä. Arvostettu ruokakala järvissä ja Itämeressä.',
      sv: 'En silverglänsande laxfisk med litet huvud och fettfena. En uppskattad matfisk i sjöar och i Östersjön.',
      en: 'A silvery salmon relative with a small head and an adipose fin. A prized food fish in lakes and the Baltic Sea.',
    },
    photo: {
      file: 'images/common-whitefish.webp',
      credit: 'see Iduns kokbok, public domain',
      source: 'File:Sik, Iduns kokbok.jpg',
    },
  },
  {
    id: 'european-sprat',
    latin: 'Sprattus sprattus',
    name: { fi: 'Kilohaili', sv: 'Skarpsill', en: 'European sprat' },
    fact: {
      fi: 'Pieni hopeinen parvikala, sillin sukulainen. Siitä tehdään anjovista ja savustettuja kilohaileja.',
      sv: 'En liten silvrig stimfisk, släkt med sillen. Används till ansjovis och rökta skarpsillar.',
      en: 'A small silvery schooling fish related to the herring. It is used for tinned and smoked sprats.',
    },
    photo: {
      file: 'images/european-sprat.webp',
      credit: 'andyjordan, CC BY 4.0',
      source: 'File:Sprattus sprattus England.jpg',
    },
  },
  {
    id: 'silver-bream',
    latin: 'Blicca bjoerkna',
    name: { fi: 'Pasuri', sv: 'Björkna', en: 'Silver bream' },
    fact: {
      fi: 'Lattea, hopeinen särkikala, jonka evät ovat tyveltään punertavat. Muistuttaa nuorta lahnaa.',
      sv: 'En hög, silvrig karpfisk med rödaktiga fenbaser. Liknar en ung braxen.',
      en: 'A deep-bodied silvery carp fish with reddish fin bases. It looks like a young bream.',
    },
    photo: {
      file: 'images/silver-bream.webp',
      credit: 'Viridiflavus, CC BY-SA 3.0',
      source: 'File:SilverBreamBliccaBjoerknaCropped.JPG',
    },
  },
  {
    id: 'common-dace',
    latin: 'Leuciscus leuciscus',
    name: { fi: 'Seipi', sv: 'Stäm', en: 'Common dace' },
    fact: {
      fi: 'Hoikka hopeinen särkikala, joka elää virtaavissa joissa.',
      sv: 'En smal silvrig karpfisk som lever i strömmande vatten.',
      en: 'A slim silvery member of the carp family that lives in flowing rivers.',
    },
    photo: {
      file: 'images/common-dace.webp',
      credit: 'Alexander Suvorov, public domain',
      source: 'File:Leuciscus leuciscus.jpg',
    },
  },
  {
    id: 'common-rudd',
    latin: 'Scardinius erythrophthalmus',
    name: { fi: 'Sorva', sv: 'Sarv', en: 'Common rudd' },
    fact: {
      fi: 'Särjen näköinen kala, jolla on kirkkaanpunaiset evät ja kultainen silmä. Syö kasveja pinnan läheltä.',
      sv: 'En mörtliknande fisk med klarröda fenor och gyllene öga. Äter växter nära ytan.',
      en: 'A roach-like fish with bright red fins and a golden eye. It eats plants near the surface.',
    },
    photo: {
      file: 'images/common-rudd.webp',
      credit: 'George Chernilevsky, public domain',
      source: 'File:Scardinius erythropthalmus 2009 G1.jpg',
    },
  },
  {
    id: 'vimba-bream',
    latin: 'Vimba vimba',
    name: { fi: 'Vimpa', sv: 'Vimma', en: 'Vimba bream' },
    fact: {
      fi: 'Särkikala, jolla on ulkoneva kuono. Kutuaikaan koiraan vatsa muuttuu oranssiksi.',
      sv: 'En karpfisk med utskjutande nos. Under leken blir hanens buk orange.',
      en: 'A carp fish with a protruding snout. In the spawning season the male\'s belly turns orange.',
    },
    photo: {
      file: 'images/vimba-bream.webp',
      credit: 'Tokic, CC BY-SA 2.5',
      source: 'File:Vimba vimba.jpg',
    },
  },
  {
    id: 'gudgeon',
    latin: 'Gobio gobio',
    name: { fi: 'Törö', sv: 'Sandkrypare', en: 'Gudgeon' },
    fact: {
      fi: 'Pieni pohjakala, jolla on suupielissä kaksi viiksisäiettä. Elää hiekkapohjilla.',
      sv: 'En liten bottenfisk med två skäggtömmar vid munnen. Lever på sandbottnar.',
      en: 'A small bottom-living fish with two barbels at the corners of its mouth. It lives on sandy beds.',
    },
    photo: {
      file: 'images/gudgeon.webp',
      credit: 'Piet Spaans, CC BY-SA 3.0',
      source: 'File:Riviergrondel.jpg',
    },
  },
  {
    id: 'stone-loach',
    latin: 'Barbatula barbatula',
    name: { fi: 'Kivennuoliainen', sv: 'Grönling', en: 'Stone loach' },
    fact: {
      fi: 'Pieni, laikukas pohjakala, jolla on kuusi viiksisäiettä. Piiloutuu päivisin kivien alle.',
      sv: 'En liten fläckig bottenfisk med sex skäggtömmar. Gömmer sig under stenar på dagen.',
      en: 'A small, mottled bottom fish with six barbels. It hides under stones by day.',
    },
    photo: {
      file: 'images/stone-loach.webp',
      credit: 'Michal Maňas, CC BY 3.0',
      source: 'File:Barbatula barbatula.jpg',
    },
  },
  {
    id: 'european-bullhead',
    latin: 'Cottus gobio',
    name: { fi: 'Kivisimppu', sv: 'Stensimpa', en: 'European bullhead' },
    fact: {
      fi: 'Leveäpäinen pikkukala, joka lepää purojen kivien välissä. Koiras vartioi mätiä.',
      sv: 'En bredhövdad liten fisk som vilar mellan stenar i bäckar. Hanen vaktar rommen.',
      en: 'A small broad-headed fish that rests between stones in streams. The male guards the eggs.',
    },
    photo: {
      file: 'images/european-bullhead.webp',
      credit: 'Hans Hillewaert, CC BY-SA 4.0',
      source: 'File:Cottus gobio (in situ).jpg',
    },
  },
  {
    id: 'common-ling',
    latin: 'Molva molva',
    name: { fi: 'Molva', sv: 'Långa', en: 'Common ling' },
    fact: {
      fi: 'Pitkä, ankeriasmainen turskakala, jolla on viiksisäie leuassa. Elää syvällä kallioisilla pohjilla.',
      sv: 'En lång, ålliknande torskfisk med skäggtöm på hakan. Lever djupt på klippbottnar.',
      en: 'A long, eel-like member of the cod family with a chin barbel. It lives deep over rocky seabeds.',
    },
    photo: {
      file: 'images/common-ling.webp',
      credit: 'Krüger, public domain',
      source: 'File:Molva molva.png',
    },
  },
  {
    id: 'small-spotted-catshark',
    latin: 'Scyliorhinus canicula',
    kind: 'shark',
    name: { fi: 'Pistepunahai', sv: 'Småfläckig rödhaj', en: 'Small-spotted catshark' },
    fact: {
      fi: 'Pieni, tiheästi täplikäs hai. Munii kotelomaisia munia, joita kutsutaan merenneidon kukkaroiksi.',
      sv: 'En liten, tätt prickig haj. Lägger äggkapslar som kallas sjöjungfruns handväskor.',
      en: 'A small, densely spotted shark. It lays egg cases known as mermaid\'s purses.',
    },
    photo: {
      file: 'images/small-spotted-catshark.webp',
      credit: 'Ernstla, CC BY-SA 2.5',
      source: 'File:Kleingefleckter Katzenhai.jpg',
    },
  },
  {
    id: 'smallmouth-bass',
    latin: 'Micropterus dolomieu',
    name: { fi: 'Pikkubassi', sv: 'Svartabborre', en: 'Smallmouth bass' },
    fact: {
      fi: 'Ruskeanvihreä ahvenkala, jolla on tummat pystyraidat. Viihtyy kirkkaissa ja kivisissä joissa.',
      sv: 'En brungrön abborrfisk med mörka lodränder. Trivs i klara, steniga floder.',
      en: 'A brown-green perch-like fish with dark vertical bars. It likes clear, rocky rivers.',
    },
    photo: {
      file: 'images/smallmouth-bass.webp',
      credit: 'Eric Engbretson, U.S. Fish and Wildlife Service, public domain',
      source: 'File:Micropterus dolomieu.jpg',
    },
  },
  {
    id: 'striped-bass',
    latin: 'Morone saxatilis',
    name: { fi: 'Juovabassi', sv: 'Strimmig havsabborre', en: 'Striped bass' },
    fact: {
      fi: 'Hopeinen kala, jonka kyljissä on tummia pitkittäisraitoja. Nousee merestä jokiin kutemaan.',
      sv: 'En silvrig fisk med mörka längsränder på sidorna. Går upp från havet i floder för att leka.',
      en: 'A silvery fish with dark stripes along its sides. It swims up rivers from the sea to spawn.',
    },
    photo: {
      file: 'images/striped-bass.webp',
      credit: 'Steven G. Johnson, CC BY-SA 3.0',
      source: 'File:Striped bass, Boston Aquarium.JPG',
    },
  },
  {
    id: 'black-crappie',
    latin: 'Pomoxis nigromaculatus',
    name: { fi: 'Mustapilkkuahven', sv: 'Svart solabborre', en: 'Black crappie' },
    fact: {
      fi: 'Litteä, hopeinen ahvenkala, jonka pinnassa on mustia pilkkuja. Liikkuu parvina.',
      sv: 'En platt, silvrig abborrfisk med svarta prickar. Rör sig i stim.',
      en: 'A flat, silvery sunfish covered in black speckles. It moves in schools.',
    },
    photo: {
      file: 'images/black-crappie.webp',
      credit: 'USFWS Mountain-Prairie, public domain',
      source: 'File:Black Crappie (Pomoxis nigromaculatus) (53084649608).jpg',
    },
  },
  {
    id: 'lake-trout',
    latin: 'Salvelinus namaycush',
    name: { fi: 'Harmaanieriä', sv: 'Kanadaröding', en: 'Lake trout' },
    fact: {
      fi: 'Iso nieriä, jonka tumman kyljen peittävät vaaleat täplät. Elää kylmissä ja syvissä järvissä.',
      sv: 'En stor röding vars mörka sidor är täckta av ljusa prickar. Lever i kalla, djupa sjöar.',
      en: 'A large char with pale spots covering its dark sides. It lives in cold, deep lakes.',
    },
    photo: {
      file: 'images/lake-trout.webp',
      credit: 'Knepp Timothy, U.S. Fish and Wildlife Service, public domain',
      source: 'File:Lake trout fishes salvelinus namaycush.jpg',
    },
  },
  {
    id: 'bowfin',
    latin: 'Amia calva',
    name: { fi: 'Amia', sv: 'Bågfena', en: 'Bowfin' },
    fact: {
      fi: 'Ikivanha kala, jonka pitkä selkäevä ulottuu lähes koko selän mittaiseksi. Voi hengittää ilmaa.',
      sv: 'En urgammal fisk med lång ryggfena längs nästan hela ryggen. Kan andas luft.',
      en: 'An ancient fish with a long back fin that runs almost the whole length of its back. It can breathe air.',
    },
    photo: {
      file: 'images/bowfin.webp',
      credit: 'Stan Shebs, CC BY-SA 3.0',
      source: 'File:Amia calva 4.jpg',
    },
  },
  {
    id: 'australian-bass',
    latin: 'Percalates novemaculeata',
    name: { fi: 'Australianbassi (tarkistettavana)', sv: 'Australisk bass (under granskning)', en: 'Australian bass' },
    fact: {
      fi: 'Pronssinruskea ahvenkala Itä-Australian joista. Vaeltaa talvella jokisuistoihin kutemaan.',
      sv: 'En bronsbrun abborrfisk från floder i östra Australien. Vandrar till flodmynningarna för att leka på vintern.',
      en: 'A bronze-brown perch-like fish from rivers in eastern Australia. It migrates to estuaries to spawn in winter.',
    },
    photo: {
      file: 'images/australian-bass.webp',
      credit: 'Codman at en.wikipedia, CC BY-SA 3.0',
      source: 'File:Australian bass 2.jpg',
    },
  },
  {
    id: 'potato-grouper',
    latin: 'Epinephelus tukula',
    name: { fi: 'Hiilimeriahven', sv: 'Potatisgrouper', en: 'Potato grouper' },
    fact: {
      fi: 'Iso meriahven, jonka kyljissä on suuria tummia perunanmuotoisia läikkiä. Utelias sukeltajia kohtaan.',
      sv: 'En stor havsabborre med stora mörka potatisformade fläckar. Nyfiken på dykare.',
      en: 'A large grouper with big dark potato-shaped blotches. It is curious about divers.',
    },
    photo: {
      file: 'images/potato-grouper.webp',
      credit: 'Richard Ling, CC BY-SA 2.0',
      source: 'File:Epinephelus tukula is cleaned by two Labroides dimidiatus.jpg',
    },
  },
  {
    id: 'giant-trevally',
    latin: 'Caranx ignobilis',
    name: { fi: 'Jättipiikkimakrilli', sv: 'Jättetaggmakrill (under granskning)', en: 'Giant trevally' },
    fact: {
      fi: 'Iso, hopeinen petokala, joka voi hypätä vedestä napatakseen lintuja.',
      sv: 'En stor silvrig rovfisk som kan hoppa ur vattnet för att fånga fåglar.',
      en: 'A large silvery predator that can leap out of the water to catch birds.',
    },
    photo: {
      file: 'images/giant-trevally.webp',
      credit: 'Dr. Dwayne Meadows, NOAA/NMFS/OPR, public domain',
      source: 'File:Caranx ignobilis.jpg',
    },
  },
];
