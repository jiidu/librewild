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
];
