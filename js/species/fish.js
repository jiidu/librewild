/* Fish. One record per species; the id is used by the regions and the synthesised sounds.
   A drawing (draw) is only a fallback for species without a photo. */

export default [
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
];
