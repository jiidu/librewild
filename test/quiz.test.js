/* Plays the quiz from the first question to the results, in every region, game mode and language */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { loadGame } = require('./load-game.js');

const GAMES_EACH = 5;
const OPTIONS = 4;
/* 10 right answers on the first try: 100 points and 20 more for each of a streak, up to 200 */
const PERFECT_SCORE = 1700;

const run = loadGame();
const regions = [...run('Object.keys(SPECIES_INDEX.regions)')];
const modes = [...run('MODES')];

/* presses the option with the right answer (or a wrong one) of the current question */
const press = right =>
  run(`answer(currentOptions().findIndex(sp => (sp === currentSpecies()) === ${right}))`);

function start(region, mode) {
  run(`settings.mode = ${JSON.stringify(mode)}; startGame(${JSON.stringify(region)})`);
}

function checkQuestion(where) {
  const options = [...run('currentOptions()')];
  assert.equal(new Set(options).size, OPTIONS, `${where}: four different options`);
  assert.ok(options.includes(run('currentSpecies()')), `${where}: the answer is among the options`);
  const names = options.map(sp => run('speciesName')(sp));
  assert.equal(new Set(names).size, OPTIONS, `${where}: two options have the same name: ${names.join(', ')}`);
}

test.before(() => run('loadSpecies(...ALL_REGIONS)'));

for (const lang of run('LANGS.map(lang => lang.id)'))
  for (const region of regions)
    for (const mode of modes) {
      if (run(`speciesCount('${region}', '${mode}') < MIN_POOL`))
        continue;
      test(`${lang}, ${region}, ${mode}: the quiz can be played to the end`, () => {
        run(`settings.lang = '${lang}'`);
        for (let n = 0; n < GAMES_EACH; n++) {
          start(region, mode);
          const questions = run('game.questions.length');
          for (let i = 0; i < questions; i++) {
            checkQuestion(`question ${i + 1}`);
            press(true);
            run('nextQuestion()');
          }
          assert.equal(run('currentView'), 'endView');
          assert.equal(run('game.correct'), questions);
          if (questions === run('ROUNDS'))
            assert.equal(run('game.score'), PERFECT_SCORE);
        }
      });
    }

test('a wrong answer ends the streak, and the species is shown again in the results', () => {
  start('fi', 'pic');
  press(true);
  run('nextQuestion()');
  const missed = run('currentSpecies()');
  press(false);
  assert.equal(run('game.answered'), false);
  assert.equal(run('game.streak'), 0);
  press(true);
  assert.equal(run('game.score'), 150);
  assert.deepEqual([...run('game.missed')], [missed]);
});
