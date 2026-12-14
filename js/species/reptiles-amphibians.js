/* Reptiles and amphibians. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */

const REPTILES_AMPHIBIANS = [
  {
    id: 'common-european-adder',
    latin: 'Vipera berus',
    kind: 'reptile',
    name: { fi: 'Kyy', sv: 'Huggorm', en: 'Common European adder' },
    fact: {
      fi: 'Suomen ainoa myrkkykäärme. Selässä on tumma siksak-kuvio. Väri vaihtelee harmaasta ruskeaan ja mustaan.',
      sv: 'Finlands enda giftorm. Har ett mörkt sicksackmönster längs ryggen. Färgen varierar från grå till brun och svart.',
      en: 'Finland\'s only venomous snake. It has a dark zigzag pattern along its back. Its colour ranges from grey to brown or black.',
    },
    photo: {
      file: 'images/common-european-adder.webp',
      credit: 'Benny Trapp, CC BY 3.0',
      source: 'File:Benny Trapp Vipera berus.jpg',
    },
  },
  {
    id: 'viviparous-lizard',
    latin: 'Zootoca vivipara',
    kind: 'reptile',
    name: { fi: 'Sisilisko', sv: 'Skogsödla', en: 'Viviparous lizard' },
    fact: {
      fi: 'Pieni ruskea lisko, joka lämmittelee auringossa kivillä ja kannoilla. Synnyttää eläviä poikasia.',
      sv: 'En liten brun ödla som solar sig på stenar och stubbar. Föder levande ungar.',
      en: 'A small brown lizard that basks in the sun on rocks and stumps. It gives birth to live young.',
    },
    photo: {
      file: 'images/viviparous-lizard.webp',
      credit: 'Marek Szczepanek, CC BY-SA 3.0',
      source: 'File:Lacerta vivipara 1 (Marek Szczepanek).jpg',
    },
  },
  {
    id: 'common-frog',
    latin: 'Rana temporaria',
    kind: 'frog',
    name: { fi: 'Ruskosammakko', sv: 'Vanlig groda', en: 'Common frog' },
    fact: {
      fi: 'Ruskea sammakko, jolla on tumma laikku silmän takana. Kutee aikaisin keväällä, ja koiraat kurnuttavat matalasti.',
      sv: 'En brun groda med en mörk fläck bakom ögat. Leker tidigt på våren, då hanarna kurrar dovt.',
      en: 'A brown frog with a dark patch behind the eye. It spawns early in spring, when the males give low, purring croaks.',
    },
    photo: {
      file: 'images/common-frog.webp',
      credit: 'Richard Bartz, CC BY-SA 2.5',
      source: 'File:European Common Frog Rana temporaria.jpg',
    },
    sound: {
      file: 'sounds/common-frog.mp3',
      credit: 'Gilles San Martin, CC BY-SA 3.0',
      source: 'File:Rana temporaria 120329-015849.ogg',
    },
  },
  {
    id: 'common-toad',
    latin: 'Bufo bufo',
    kind: 'frog',
    name: { fi: 'Rupikonna', sv: 'Vanlig padda', en: 'Common toad' },
    fact: {
      fi: 'Tanakka, nystyräinen ja ruskea. Kävelee kömpelösti hyppimisen sijaan ja liikkuu etenkin iltaisin.',
      sv: 'Kraftig, vårtig och brun. Går klumpigt i stället för att hoppa och är mest aktiv på kvällen.',
      en: 'Stocky, warty and brown. It walks clumsily rather than hops, and is most active in the evening.',
    },
    photo: {
      file: 'images/common-toad.webp',
      credit: 'Taka, CC BY-SA 3.0',
      source: 'File:Bufo bufo 2 (2005 07 11).jpg',
    },
    sound: {
      file: 'sounds/common-toad.mp3',
      credit: 'Eric Nobles / The British Library, CC BY 4.0',
      source: 'File:Common Toad (Bufo bufo) (W BUFO BUFO R3 C2).ogg',
    },
  },
  {
    id: 'smooth-newt',
    latin: 'Lissotriton vulgaris',
    kind: 'newt',
    name: { fi: 'Vesilisko', sv: 'Mindre vattensalamander', en: 'Smooth newt' },
    fact: {
      fi: 'Pieni sammakkoeläin, joka näyttää liskolta. Vatsa on oranssi ja mustatäpläinen. Koiraalla on keväällä aaltoileva harja.',
      sv: 'Ett litet groddjur som ser ut som en ödla. Buken är orange med svarta prickar. Hanen har en vågig kam på våren.',
      en: 'A small amphibian that looks like a lizard. The belly is orange with black spots. In spring the male has a wavy crest.',
    },
    photo: {
      file: 'images/smooth-newt.webp',
      credit: 'Kristian Peters, CC BY-SA 3.0',
      source: 'File:Triturus vulgaris maennchen cropped.jpg',
    },
  },
  {
    id: 'slow-worm',
    latin: 'Anguis fragilis',
    kind: 'reptile',
    name: { fi: 'Vaskitsa', sv: 'Kopparödla', en: 'Slow worm' },
    fact: {
      fi: 'Jalaton lisko, jota luullaan usein käärmeeksi. Kiiltävä ja vaskenruskea. Toisin kuin käärme, se voi räpyttää silmiään.',
      sv: 'En benlös ödla som ofta tas för en orm. Blank och kopparbrun. Kan blinka, till skillnad från ormar.',
      en: 'A legless lizard often mistaken for a snake. Shiny and copper-brown. Unlike a snake, it can blink.',
    },
    photo: {
      file: 'images/slow-worm.webp',
      credit: 'Svdmolen (uploader), CC BY-SA 3.0',
      source: 'File:Anguidae.jpg',
    },
  },
  {
    id: 'grass-snake',
    latin: 'Natrix natrix',
    kind: 'reptile',
    name: { fi: 'Rantakäärme', sv: 'Snok', en: 'Grass snake' },
    fact: {
      fi: 'Vaaraton käärme, jonka tunnistaa niskan keltaisista laikuista. Viihtyy rannoilla ja ui hyvin.',
      sv: 'En ofarlig orm som känns igen på de gula fläckarna i nacken. Trivs vid stränder och simmar bra.',
      en: 'A harmless snake known by the yellow patches on its neck. It likes shores and swims well.',
    },
    photo: {
      file: 'images/grass-snake.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Grass snake (Natrix natrix) Pieniny.jpg',
    },
  },
  {
    id: 'moor-frog',
    latin: 'Rana arvalis',
    kind: 'frog',
    name: { fi: 'Viitasammakko', sv: 'Åkergroda', en: 'Moor frog' },
    fact: {
      fi: 'Ruskea sammakko, jolla on terävä kuono. Koiras muuttuu keväällä kutuaikaan sinertäväksi.',
      sv: 'En brun groda med spetsig nos. Hanen blir blåaktig under leken på våren.',
      en: 'A brown frog with a pointed snout. In spring, during spawning, the male turns bluish.',
    },
    photo: {
      file: 'images/moor-frog.webp',
      credit: 'Charles J. Sharp, CC BY-SA 4.0',
      source: 'File:Moor frog (Rana arvalis) Uckermark.jpg',
    },
  },
  {
    id: 'great-crested-newt',
    latin: 'Triturus cristatus',
    kind: 'newt',
    name: { fi: 'Rupilisko', sv: 'Större vattensalamander', en: 'Great crested newt' },
    fact: {
      fi: 'Iso, tumma ja nystyräinen vesilisko, jonka vatsa on oranssi ja mustatäpläinen. Koiraalla on keväällä korkea, sahalaitainen harja.',
      sv: 'En stor, mörk och vårtig salamander med orange buk och svarta fläckar. Hanen har en hög, taggig kam på våren.',
      en: 'A large, dark, warty newt with an orange, black-spotted belly. In spring the male has a tall, jagged crest.',
    },
    photo: {
      file: 'images/great-crested-newt.webp',
      credit: 'Rainer Theuer., public domain',
      source: 'File:Kammmolchmaennchen.jpg',
    },
  },
  {
    id: 'american-alligator',
    latin: 'Alligator mississippiensis',
    kind: 'reptile',
    name: { fi: 'Mississipinalligaattori', sv: 'Mississippialligator', en: 'American alligator' },
    fact: {
      fi: 'Iso tummanharmaa matelija, jolla on leveä, pyöreäkärkinen kuono. Elää Kaakkois-Yhdysvaltain soilla.',
      sv: 'En stor mörkgrå reptil med bred, rundad nos. Lever i träskmarker i sydöstra USA.',
      en: 'A large dark grey reptile with a broad, rounded snout. It lives in the swamps of the southeastern United States.',
    },
    photo: {
      file: 'images/american-alligator.webp',
      credit: 'Postdlf, CC BY-SA 3.0',
      source: 'File:American Alligator.jpg',
    },
  },
  {
    id: 'american-bullfrog',
    latin: 'Lithobates catesbeianus',
    kind: 'frog',
    name: { fi: 'Härkäsammakko', sv: 'Oxgroda', en: 'American bullfrog' },
    fact: {
      fi: 'Iso vihreä sammakko, jolla on suuri tärykalvo silmän takana. Koiraan ääni muistuttaa härän ammumista.',
      sv: 'En stor grön groda med stor trumhinna bakom ögat. Hanens läte påminner om en tjurs råmande.',
      en: 'A large green frog with a big eardrum behind the eye. The male\'s call sounds like a bull\'s bellow.',
    },
    photo: {
      file: 'images/american-bullfrog.webp',
      credit: 'Carl D. Howe, CC BY-SA 2.5',
      source: 'File:North-American-bullfrog1.jpg',
    },
  },
  {
    id: 'western-diamondback-rattlesnake',
    latin: 'Crotalus atrox',
    kind: 'reptile',
    name: { fi: 'Timanttikalkkarokäärme', sv: 'Diamantskallerorm', en: 'Western diamondback rattlesnake' },
    fact: {
      fi: 'Myrkyllinen käärme, jonka selässä on vinoneliökuvio. Häntä on mustavalkoraitainen ja päättyy kalkattimeen.',
      sv: 'En giftig orm med rutmönster på ryggen. Svansen är svartvitrandig och slutar i en skallra.',
      en: 'A venomous snake with a diamond pattern on its back. Its tail is banded black and white and ends in a rattle.',
    },
    photo: {
      file: 'images/western-diamondback-rattlesnake.webp',
      credit: 'Turner Brockman, CC BY-SA 4.0',
      source: 'File:Crotalus atrox - Turner Brockman - 703977785.jpeg',
    },
  },
  {
    id: 'common-garter-snake',
    latin: 'Thamnophis sirtalis',
    kind: 'reptile',
    name: { fi: 'Sukkanauhakäärme', sv: 'Strumpebandsorm', en: 'Common garter snake' },
    fact: {
      fi: 'Harmiton käärme, jonka kyljissä ja selässä kulkee kolme keltaista pitkittäisjuovaa.',
      sv: 'En ofarlig orm med tre gula längsgående ränder på ryggen och sidorna.',
      en: 'A harmless snake with three yellow stripes running along its back and sides.',
    },
    photo: {
      file: 'images/common-garter-snake.webp',
      credit: 'Wilson44691, public domain',
      source: 'File:Thamnophis sirtalis sirtalis Wooster.jpg',
    },
  },
  {
    id: 'painted-turtle',
    latin: 'Chrysemys picta',
    kind: 'reptile',
    name: { fi: 'Maalattukilpikonna', sv: 'Målad sköldpadda', en: 'Painted turtle' },
    fact: {
      fi: 'Pieni kilpikonna, jonka kilven reunassa on punaista ja kaulassa keltaisia juovia. Paistattelee lammen tukeilla.',
      sv: 'En liten sköldpadda med rött längs skölden och gula ränder på halsen. Solar på stockar i dammen.',
      en: 'A small turtle with red along its shell edge and yellow stripes on its neck. It basks on logs in ponds.',
    },
    photo: {
      file: 'images/painted-turtle.webp',
      credit: 'MH Herpetology, CC BY-SA 4.0',
      source: 'File:Painted turtle (Chrysemys picta) Madden Haag.jpg',
    },
  },
  {
    id: 'saltwater-crocodile',
    latin: 'Crocodylus porosus',
    kind: 'reptile',
    name: { fi: 'Suistokrokotiili', sv: 'Saltvattenkrokodil', en: 'Saltwater crocodile' },
    fact: {
      fi: 'Maailman suurin matelija, jopa yli kuusi metriä pitkä. Elää Pohjois-Australian jokisuistoissa ja rannikoilla.',
      sv: 'Världens största kräldjur, över sex meter lång. Lever i flodmynningar och längs kusterna i norra Australien.',
      en: 'The largest reptile in the world, over six metres long. It lives in river mouths and along the coasts of northern Australia.',
    },
    photo: {
      file: 'images/saltwater-crocodile.webp',
      credit: 'Molly Ebersold, St. Augustine Alligator Farm, public domain',
      source: 'File:SaltwaterCrocodile(\'Maximo\').jpg',
    },
  },
  {
    id: 'frilled-lizard',
    latin: 'Chlamydosaurus kingii',
    kind: 'reptile',
    name: { fi: 'Kaulusagama', sv: 'Kragödla', en: 'Frilled-neck lizard' },
    fact: {
      fi: 'Lisko, joka levittää uhattuna kaulansa ympärille ison kauluksen ja juoksee takajaloillaan.',
      sv: 'En ödla som vid hot fäller ut en stor krage runt halsen och springer på bakbenen.',
      en: 'A lizard that spreads a large frill around its neck when threatened and runs on its hind legs.',
    },
    photo: {
      file: 'images/frilled-lizard.webp',
      credit: 'Matt (Melbourne), CC BY 2.0',
      source: 'File:Frill-necked Lizard (Chlamydosaurus kingii) (8692622586).jpg',
    },
  },
  {
    id: 'thorny-devil',
    latin: 'Moloch horridus',
    kind: 'reptile',
    name: { fi: 'Piikkipiru', sv: 'Molok', en: 'Thorny devil' },
    fact: {
      fi: 'Aavikon lisko, jonka koko keho on piikkien peitossa. Syö pelkkiä muurahaisia.',
      sv: 'En ökenödla vars hela kropp är täckt av taggar. Äter bara myror.',
      en: 'A desert lizard whose whole body is covered in spikes. It eats nothing but ants.',
    },
    photo: {
      file: 'images/thorny-devil.webp',
      credit: 'Bäras, CC BY-SA 3.0',
      source: 'File:Thornydevil.jpg',
    },
  },
  {
    id: 'eastern-blue-tongued-skink',
    latin: 'Tiliqua scincoides',
    kind: 'reptile',
    name: { fi: 'Sinikielirinkko', sv: 'Blåtungad skink', en: 'Eastern blue-tongued skink' },
    fact: {
      fi: 'Iso, lyhytjalkainen sileäsuomuinen lisko. Uhattuna se avaa suunsa ja näyttää kirkkaansinisen kielensä.',
      sv: 'En stor, kortbent ödla med släta fjäll. Vid hot gapar den och visar sin klarblå tunga.',
      en: 'A large, short-legged lizard with smooth scales. When threatened it opens its mouth to show its bright blue tongue.',
    },
    photo: {
      file: 'images/eastern-blue-tongued-skink.webp',
      credit: 'Doug Beckers, CC BY-SA 2.0',
      source: 'File:Tiliqua scincoides tongue.jpg',
    },
  },
  {
    id: 'australian-green-tree-frog',
    latin: 'Ranoidea caerulea',
    kind: 'frog',
    name: { fi: 'Valkohuulipuusammakko', sv: 'Korallfingergroda', en: 'Australian green tree frog' },
    fact: {
      fi: 'Pullea, kirkkaanvihreä puusammakko, jolla on isot tarttumalevyt varpaissa. Viihtyy usein ihmisten asumuksissa.',
      sv: 'En knubbig, klargrön lövgroda med stora fästskivor på tårna. Trivs ofta i människors bostäder.',
      en: 'A plump, bright green tree frog with large toe pads. It often lives around people\'s houses.',
    },
    photo: {
      file: 'images/australian-green-tree-frog.webp',
      credit: 'LiquidGhoul, public domain',
      source: 'File:Australia green tree frog (Litoria caerulea) crop.jpg',
    },
  },
  {
    id: 'eastern-brown-snake',
    latin: 'Pseudonaja textilis',
    kind: 'reptile',
    name: { fi: 'Itäruskokäärme', sv: 'Östlig brunorm', en: 'Eastern brown snake' },
    fact: {
      fi: 'Hoikka, ruskea ja nopea käärme. Yksi maailman myrkyllisimmistä maakäärmeistä.',
      sv: 'En smal, brun och snabb orm. En av världens giftigaste landormar.',
      en: 'A slender, brown and fast snake. One of the most venomous land snakes in the world.',
    },
    photo: {
      file: 'images/eastern-brown-snake.webp',
      credit: 'Peter Woodard (Poyt448), public domain',
      source: 'File:Eastern Brown Snake - Kempsey NSW.jpg',
    },
  },
  {
    id: 'lace-monitor',
    latin: 'Varanus varius',
    kind: 'reptile',
    name: { fi: 'Pitsivaraani', sv: 'Spetsvaran', en: 'Lace monitor' },
    fact: {
      fi: 'Iso tumma varaani, jossa on vaaleita pilkkuja ja juovia. Kiipeää taitavasti puihin.',
      sv: 'En stor mörk varan med ljusa prickar och band. Klättrar skickligt i träd.',
      en: 'A large dark monitor lizard with pale spots and bands. It is a skilled tree climber.',
    },
    photo: {
      file: 'images/lace-monitor.webp',
      credit: 'Bidgee, CC BY-SA 3.0 au',
      source: 'File:Lace monitor (Varanus varius), photographed in the Kindra State Forest.jpg',
    },
  },
];
