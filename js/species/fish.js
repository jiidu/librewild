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
];
