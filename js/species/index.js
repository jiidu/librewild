/* All species, from every group (the files in js/species/). Each region lists the ids of its species (see js/countries/). */

const GROUPS = {
  bird: BIRDS,
  mammal: MAMMALS,
  herp: REPTILES_AMPHIBIANS,
  fish: FISH,
  plant: PLANTS_FUNGI,
  insect: INSECTS,
  domestic: DOMESTIC_ANIMALS,
  dog: DOGS,
};

/* every species record gets its group from the file it is in */
const SPECIES = Object.entries(GROUPS).flatMap(([group, list]) => list.map(sp => Object.assign(sp, { group })));
const BY_ID = {};

for (const sp of SPECIES) {
  if (BY_ID[sp.id])
    throw new Error('Duplicate species id: ' + sp.id);
  BY_ID[sp.id] = sp;
}

/* turn a list of ids into species records; an unknown id is a mistake in the data, so it fails loudly */
function speciesList(ids) {
  return ids.map(id => {
    if (!BY_ID[id])
      throw new Error('Unknown species id: ' + id);
    return BY_ID[id];
  });
}
