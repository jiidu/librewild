/* Reads the species as they are edited (js/species/ and js/countries/), for tools/build_data.js and the tests. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');

/* the files of a folder in js/, with index.js last, as it uses the others */
const folderFiles = folder => fs.readdirSync(path.join(ROOT, 'js', folder))
  .filter(name => name.endsWith('.js') && name !== 'index.js')
  .concat('index.js')
  .map(name => `js/${folder}/${name}`);

/** Returns run(code), which evaluates code inside the scope of the source files. */
function loadSpeciesSource() {
  const scope = vm.createContext({});
  for (const name of ['js/draw.js', 'js/modes.js', ...folderFiles('species'), ...folderFiles('countries')])
    vm.runInContext(fs.readFileSync(path.join(ROOT, name), 'utf8'), scope, { filename: name });
  return code => vm.runInContext(code, scope);
}

module.exports = { ROOT, loadSpeciesSource };
