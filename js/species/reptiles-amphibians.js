/* Reptiles and amphibians. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */

const REPTILES_AMPHIBIANS = [
  {
    id: 'common-european-adder',
    latin: 'Vipera berus',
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
];
