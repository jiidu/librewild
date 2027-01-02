/* Which species live in each region: the ids are those of REGIONS in js/regions.js. Add new countries here. */
/* Uses: speciesList (species/index.js); the lists of the countries (countries/*.js); DOMESTIC_ANIMALS, DOGS (species/) */
const REGION_SPECIES = {
  fi: speciesList(FINLAND),
  se: speciesList(SWEDEN),
  no: speciesList(NORWAY),
  us: speciesList(UNITED_STATES),
  au: speciesList(AUSTRALIA),
  domestic: DOMESTIC_ANIMALS.concat(DOGS),
};

/* the regions that are not countries: they stay out of "All countries" */
const THEME_REGIONS = ['domestic'];
