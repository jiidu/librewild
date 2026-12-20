/* Countries, other regions (domestic animals) and languages. Add new countries here. */
/* Uses: speciesList (species/index.js); FINLAND (countries/finland.js); SWEDEN (countries/sweden.js); NORWAY (countries/norway.js);
   UNITED_STATES (countries/united-states.js); AUSTRALIA (countries/australia.js); DOMESTIC_ANIMALS (species/domestic-animals.js); DOGS (species/dogs.js) */

/* the stripes and stars of the US flag */
const US_STRIPES = [0, 2, 4, 6, 8, 10, 12]
  .map(i => `<rect y="${i * 20 / 13}" width="30" height="${20 / 13}" fill="#b22234"/>`)
  .join('');

const US_STARS = [
  [2, 2], [5, 2], [8, 2], [11, 2],
  [3.5, 4.5], [6.5, 4.5], [9.5, 4.5],
  [2, 7], [5, 7], [8, 7], [11, 7],
  [3.5, 9], [6.5, 9], [9.5, 9],
].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".6" fill="#fff"/>`).join('');

/* the Southern Cross and the Commonwealth Star of the Australian flag: [x, y, radius] */
const AU_STARS = [[7.5, 15, 1.6], [22, 4, .9], [25.5, 9, .9], [22, 16, .9], [19, 10, .9]]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`)
  .join('');

/* the Union Jack, in the size given (the whole flag for Britain, the corner for Australia) */
const UNION_JACK_AU = '<rect width="30" height="20" fill="#012169"/>'
  + '<path d="M0,0 L15,10 M15,0 L0,10" stroke="#fff" stroke-width="2"/>'
  + '<path d="M0,0 L15,10 M15,0 L0,10" stroke="#c8102e" stroke-width=".8"/>'
  + '<rect x="6" width="3" height="10" fill="#fff"/>'
  + '<rect y="3.5" width="15" height="3" fill="#fff"/>'
  + '<rect x="6.75" width="1.5" height="10" fill="#c8102e"/>'
  + '<rect y="4.25" width="15" height="1.5" fill="#c8102e"/>';

/* flags drawn in a 30 × 20 box, by country code */
const FLAGS = {
  fi: '<rect width="30" height="20" fill="#fff"/>'
    + '<rect x="8" width="5" height="20" fill="#003580"/>'
    + '<rect y="7.5" width="30" height="5" fill="#003580"/>',
  se: '<rect width="30" height="20" fill="#006aa7"/>'
    + '<rect x="8" width="4" height="20" fill="#fecc00"/>'
    + '<rect y="8" width="30" height="4" fill="#fecc00"/>',
  no: '<rect width="30" height="20" fill="#ba0c2f"/>'
    + '<rect x="7.5" width="6" height="20" fill="#fff"/>'
    + '<rect y="7" width="30" height="6" fill="#fff"/>'
    + '<rect x="9" width="3" height="20" fill="#00205b"/>'
    + '<rect y="8.5" width="30" height="3" fill="#00205b"/>',
  gb: '<rect width="30" height="20" fill="#012169"/>'
    + '<path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4"/>'
    + '<path d="M0,0 L30,20 M30,0 L0,20" stroke="#c8102e" stroke-width="1.4"/>'
    + '<path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6"/>'
    + '<path d="M15,0 V20 M0,10 H30" stroke="#c8102e" stroke-width="3.4"/>',
  us: '<rect width="30" height="20" fill="#fff"/>' + US_STRIPES + '<rect width="13" height="10.8" fill="#3c3b6e"/>' + US_STARS,
  au: UNION_JACK_AU + AU_STARS,
};

const flag = id => `<svg viewBox="0 0 30 20" aria-hidden="true">${FLAGS[id] || ''}</svg>`;

/* icon of the domestic animals region: a paw print */
const PAW_ICON = '<svg viewBox="0 0 30 20" aria-hidden="true">'
  + '<rect width="30" height="20" fill="#2b5a4a"/>'
  + '<g fill="#f4a63a">'
  + '<ellipse cx="15" cy="13" rx="4.2" ry="3.6"/>'
  + '<ellipse cx="9.6" cy="8.6" rx="1.7" ry="2.2"/>'
  + '<ellipse cx="13" cy="5.6" rx="1.7" ry="2.3"/>'
  + '<ellipse cx="17" cy="5.6" rx="1.7" ry="2.3"/>'
  + '<ellipse cx="20.4" cy="8.6" rx="1.7" ry="2.2"/>'
  + '</g></svg>';

/* icon of "All countries": a globe */
const GLOBE_ICON = '<svg viewBox="0 0 30 20" aria-hidden="true">'
  + '<rect width="30" height="20" fill="#2b5a4a"/>'
  + '<g fill="none" stroke="#f4a63a" stroke-width="1.2">'
  + '<circle cx="15" cy="10" r="7.5"/>'
  + '<ellipse cx="15" cy="10" rx="3.2" ry="7.5"/>'
  + '<path d="M7.5 10h15M8.7 6.2h12.6M8.7 13.8h12.6"/>'
  + '</g></svg>';

/* Every region of the game. The id of a country is its flag's code (FLAGS).
   A region with `soon: 1` shows as "coming soon" and cannot be played. */
const REGIONS = [
  { id: 'fi', name: { fi: 'Suomi', sv: 'Finland', en: 'Finland' }, species: speciesList(FINLAND) },
  { id: 'se', name: { fi: 'Ruotsi', sv: 'Sverige', en: 'Sweden' }, species: speciesList(SWEDEN) },
  { id: 'no', name: { fi: 'Norja', sv: 'Norge', en: 'Norway' }, species: speciesList(NORWAY) },
  { id: 'us', name: { fi: 'Yhdysvallat', sv: 'USA', en: 'United States' }, species: speciesList(UNITED_STATES) },
  { id: 'au', name: { fi: 'Australia', sv: 'Australien', en: 'Australia' }, species: speciesList(AUSTRALIA) },
  /* a theme region, not a country: it has its own icon and stays out of "All countries" */
  {
    id: 'domestic',
    theme: 1,
    icon: PAW_ICON,
    name: { fi: 'Kotieläimet', sv: 'Husdjur', en: 'Domestic animals' },
    species: DOMESTIC_ANIMALS.concat(DOGS),
  },
];

const LIVE_REGIONS = REGIONS.filter(region => !region.soon);

/* everything in the game, for the species browser and the credits */
const ALL_SPECIES = [...new Set(LIVE_REGIONS.flatMap(region => region.species))];

/* the wild species of every country, for "All countries" */
const WILD_SPECIES = [...new Set(LIVE_REGIONS.filter(region => !region.theme).flatMap(region => region.species))];

/* the languages of the game; `flag` is the code of the flag shown on the language button */
const LANGS = [
  { id: 'fi', flag: 'fi', name: 'Suomi' },
  { id: 'sv', flag: 'se', name: 'Svenska' },
  { id: 'en', flag: 'gb', name: 'English' },
];
