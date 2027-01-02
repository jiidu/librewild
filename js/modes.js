/* The game modes and which species each of them can ask. Also used by tools/build_data.js, which counts the species of each mode. */

/* pic = by picture, latin = by scientific name, sound = by sound. The Latin and sound modes use animals only;
   dog breeds are all one species, so they have no Latin question. */
const MODES = ['pic', 'latin', 'sound'];
const isAnimal = sp => sp.group !== 'plant';

/* a species has a sound only when it has a real recording */
const hasSound = sp => !!sp.sound;

const MODE_FILTER = {
  pic: () => true,
  latin: sp => isAnimal(sp) && sp.group !== 'dog',
  sound: sp => isAnimal(sp) && hasSound(sp),
};
