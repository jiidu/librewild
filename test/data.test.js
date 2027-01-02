/* The species, the countries and the texts: what is easy to forget when adding a species or a country */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, loadSpeciesSource } = require('../tools/species-source.js');
const { readFile, loadGame } = require('./load-game.js');

const run = loadGame();
const source = loadSpeciesSource();
const SPECIES = source('SPECIES');
const REGION_SPECIES = source('REGION_SPECIES');
const REGIONS = run('REGIONS');
const LANGUAGES = [...run('LANGS.map(lang => lang.id)')];
const MEDIA = { photo: 'images', sound: 'sounds' };
const FREE_LICENCE = /\b(CC BY(-SA)? \d|CC0|public domain)/i;
const NOT_FREE = /\bCC BY-(NC|ND|SA-NC)/i;

/* the problems are collected into a list, so that one run shows all of them */
const noProblems = problems => assert.deepEqual(problems, []);

test('every species has its names and field marks in every language', () => {
  const problems = [];
  for (const sp of SPECIES) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(sp.id))
      problems.push(`${sp.id}: id`);
    if (!sp.latin?.trim())
      problems.push(`${sp.id}: latin`);
    for (const field of ['name', 'fact'])
      for (const lang of LANGUAGES)
        if (!sp[field]?.[lang]?.trim())
          problems.push(`${sp.id}: ${field}.${lang}`);
  }
  noProblems(problems);
});

test('every species has a photo or a drawing', () => {
  noProblems(SPECIES.filter(sp => !sp.photo && !sp.draw).map(sp => sp.id));
});

/* compared with the folder listing, as a web server tells a.webp from A.webp and Windows does not */
test('every photo and recording is in the repository, and nothing is left over', () => {
  for (const [media, folder] of Object.entries(MEDIA)) {
    const used = new Set(SPECIES.filter(sp => sp[media]).map(sp => sp[media].file));
    const files = new Set(fs.readdirSync(path.join(ROOT, folder)).map(name => `${folder}/${name}`));
    noProblems([...used].filter(file => !files.has(file)).map(file => `missing: ${file}`));
    noProblems([...files].filter(file => !used.has(file)).map(file => `unused: ${file}`));
  }
});

test('every photo and recording is credited, with a free licence', () => {
  const credits = readFile('CREDITS.md');
  const problems = [];
  for (const media of Object.keys(MEDIA))
    for (const sp of SPECIES.filter(species => species[media])) {
      const { file, credit, source } = sp[media];
      if (!credit || !source)
        problems.push(`${file}: credit or source`);
      else if (!FREE_LICENCE.test(credit) || NOT_FREE.test(credit))
        problems.push(`${file}: licence in "${credit}"`);
      if (!credits.includes('`' + file + '`'))
        problems.push(`${file}: not in CREDITS.md`);
    }
  noProblems(problems);
});

test('every species lives somewhere, and no region lists one twice', () => {
  const problems = [];
  const listed = new Set();
  for (const [region, species] of Object.entries(REGION_SPECIES)) {
    const inRegion = new Set();
    for (const sp of species) {
      if (inRegion.has(sp))
        problems.push(`${region}: ${sp.id} twice`);
      inRegion.add(sp);
      listed.add(sp);
    }
  }
  for (const sp of SPECIES)
    if (!listed.has(sp))
      problems.push(`${sp.id}: in no region`);
  noProblems(problems);
});

test('every region that can be played has species', () => {
  const live = REGIONS.filter(region => !region.soon).map(region => region.id);
  assert.deepEqual([...live], Object.keys(REGION_SPECIES));
  assert.deepEqual([...REGIONS.filter(region => region.theme).map(region => region.id)], [...source('THEME_REGIONS')]);
});

test('each region loads exactly its own species, and the counts shown before that are right', async () => {
  const { regions, media } = run('SPECIES_INDEX');
  for (const [region, { counts }] of Object.entries(regions)) {
    const page = loadGame();
    await page(`loadSpecies('${region}')`);
    const expected = region === 'all'
      ? SPECIES.filter(sp => !source('THEME_REGIONS').some(theme => REGION_SPECIES[theme].includes(sp)))
      : [...REGION_SPECIES[region]];
    const ids = list => [...list].map(sp => sp.id).sort();
    assert.deepEqual(ids(page(`regionSpecies('${region}')`)), ids(expected), region);
    assert.equal(page('loadedSpecies.size'), expected.length, `${region}: nothing else is loaded`);
    for (const mode of run('MODES'))
      assert.equal(page(`speciesPool('${region}', '${mode}').length`), counts[mode], `${region}, ${mode}`);
  }
  for (const kind of Object.keys(MEDIA))
    assert.equal(media[kind], SPECIES.filter(sp => sp[kind]).length);
});

test('every region has a name in every language, and a flag or an icon', () => {
  const problems = [];
  for (const region of REGIONS) {
    for (const lang of LANGUAGES)
      if (!region.name[lang])
        problems.push(`${region.id}: name.${lang}`);
    if (!region.icon && !run('FLAGS')[region.id])
      problems.push(`${region.id}: flag`);
  }
  noProblems(problems);
});

test('every UI text is in every language', () => {
  const texts = run('I18N');
  const keys = new Set(LANGUAGES.flatMap(lang => Object.keys(texts[lang])));
  const problems = [];
  for (const key of keys)
    for (const lang of LANGUAGES)
      if (typeof texts[lang][key] !== typeof texts.en[key])
        problems.push(`${lang}: ${key}`);
  noProblems(problems);
});
