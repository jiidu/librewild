/* Loads the whole game into Node, with stand-ins for the browser. The game's scripts are plain scripts
   that share one scope, so they run here in the order index.html loads them. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { ROOT } = require('../tools/species-source.js');

const readFile = name => fs.readFileSync(path.join(ROOT, name), 'utf8');

/* stands for anything in the page: every property is another stand-in, and calls do nothing */
function createStandIn(known = {}) {
  const properties = new Map(Object.entries(known));
  return new Proxy(function () {}, {
    get(target, key) {
      if (key === Symbol.toPrimitive)
        return () => '';
      if (key === Symbol.iterator)
        return () => [][Symbol.iterator]();
      if (!properties.has(key))
        properties.set(key, createStandIn());
      return properties.get(key);
    },
    set(target, key, value) {
      properties.set(key, value);
      return true;
    },
    apply: () => createStandIn(),
    construct: () => createStandIn(),
  });
}

function createStorage() {
  const items = new Map();
  return {
    getItem: key => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
  };
}

/** Starts the game. Returns run(code), which evaluates code inside the scope of the game. */
function loadGame() {
  const elements = new Map();
  const elementById = id => {
    if (!elements.has(id))
      elements.set(id, createStandIn());
    return elements.get(id);
  };
  const runFile = name => vm.runInContext(readFile(name), page, { filename: name });
  /* a script added to the page runs at once, like one that loads without delay */
  const append = script => {
    runFile(script.src);
    script.onload();
  };
  const page = vm.createContext({
    document: createStandIn({
      head: createStandIn({ append }),
      createElement: () => createStandIn(),
      documentElement: createStandIn({ dataset: { preset: 'en' } }),
      getElementById: elementById,
      /* a button that can be pressed */
      querySelector: () => createStandIn({ disabled: false }),
      querySelectorAll: () => [],
    }),
    history: { state: null, pushState() {} },
    localStorage: createStorage(),
    location: { protocol: 'https:', href: 'https://librewild.org/en/' },
    matchMedia: () => ({ matches: true }),
    scrollTo() {},
    addEventListener() {},
    setTimeout: () => 0,
    setInterval: () => 0,
    clearTimeout() {},
    clearInterval() {},
    Image: createStandIn(),
    Audio: createStandIn(),
    AudioContext: createStandIn(),
    URL,
    console,
  });
  page.window = page;
  for (const [, name] of readFile('index.html').matchAll(/<script defer src="([^"]+)"/g))
    runFile(name);
  return code => vm.runInContext(code, page);
}

module.exports = { ROOT, readFile, loadGame };
