/* All species, from every group. Each region lists the ids of its species (see js/countries/). */
import birds from './birds.js';
import mammals from './mammals.js';
import reptilesAmphibians from './reptiles-amphibians.js';
import fish from './fish.js';
import plantsFungi from './plants-fungi.js';
import insects from './insects.js';

const GROUPS = {
  bird: birds,
  mammal: mammals,
  herp: reptilesAmphibians,
  fish,
  plant: plantsFungi,
  insect: insects,
};

/* every species record gets its group from the file it is in */
export const SPECIES = Object.entries(GROUPS).flatMap(([group, list]) => list.map(sp => Object.assign(sp, { group })));
export const BY_ID = {};

for (const sp of SPECIES) {
  if (BY_ID[sp.id])
    throw new Error('Duplicate species id: ' + sp.id);
  BY_ID[sp.id] = sp;
}

/* turn a list of ids into species records; an unknown id is a mistake in the data, so it fails loudly */
export function speciesList(ids) {
  return ids.map(id => {
    if (!BY_ID[id])
      throw new Error('Unknown species id: ' + id);
    return BY_ID[id];
  });
}
