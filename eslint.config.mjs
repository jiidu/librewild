import fs from 'node:fs';
import js from '@eslint/js';
import globals from 'globals';
import { createSharedScope } from './tools/shared-scope.mjs';

const filesIn = folder => fs.readdirSync(folder)
  .filter(name => name.endsWith('.js'))
  .map(name => `${folder}/${name}`);

/* the scripts share one scope in the page, and the species and the countries in tools/species-source.js */
const SHARED = ['js', 'js/data', 'js/species', 'js/countries'].flatMap(filesIn);
const shared = createSharedScope(SHARED, ['REGION_SPECIES', 'THEME_REGIONS']);

/* only rules that find mistakes, not those about the layout */
export default [
  js.configs.recommended,
  {
    files: SHARED,
    plugins: { shared: shared.plugin },
    languageOptions: { sourceType: 'script', globals: { ...globals.browser, ...shared.globals } },
    rules: {
      'no-redeclare': ['error', { builtinGlobals: false }],
      'no-unused-vars': ['error', { vars: 'local' }],
      'shared/no-unused': 'error',
    },
  },
  { files: ['tools/*.js', 'test/*.js'], languageOptions: { sourceType: 'commonjs', globals: globals.node } },
  { files: ['**/*.mjs'], languageOptions: { globals: globals.node } },
];
