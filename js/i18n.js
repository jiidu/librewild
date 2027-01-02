/* UI texts in Finnish, Swedish and English, and the helpers that pick the current language. */
/* Uses: settings (state.js) */

/* Some texts are functions, because a number goes inside them. The keys are also used in index.html (data-t). */
const I18N = {
  fi: {
    langTagline: 'Ilmainen luontovisa',
    tagline: 'Tunnista laji kuvasta ja äänestä',
    pickCountry: 'Valitse alue',
    countrySub: 'Katso kuvaa, kuuntele ääntä ja valitse oikea laji.',
    all: 'Kaikki maat',
    soon: 'Tulossa',
    nSpecies: count => `${count} lajia`,
    nAnimals: count => `${count} eläintä`,

    version: 'Versio',
    about: 'Tietoja pelistä',
    sourceCode: 'Lähdekoodi GitHubissa',

    purpose: 'LibreWild on ilmainen peli luonnon oppimiseen. Sen tarkoitus on opettaa luonnon monimuotoisuutta ja auttaa tunnistamaan lajeja luonnossa liikkuessa.',
    stats: count => `Tietokannassa on ${count.total} lajia: ${count.bird} lintua, ${count.mammal} nisäkästä, ${count.herp} matelijaa ja sammakkoeläintä, ${count.fish} kalaa, ${count.plant} kasvia ja sientä ja ${count.insect} hyönteistä. Lisäksi mukana on ${count.domestic} kotieläintä ja ${count.dog} koirarotua. ${count.withSound} lajilla on ääni, ja niistä ${count.recordings} on oikeita äänitteitä.`,

    changes: 'Muutokset',
    credits: 'Äänten lähteet',
    creditsNote: 'Oikeat äänitteet ovat Wikimedia Commonsista vapailla lisensseillä.',
    source: 'lähde',

    browse: 'Selaa lajeja',
    browseTitle: 'Lajit',
    domesticAnimals: 'Kotieläimet',
    dogBreeds: 'Koirarodut',
    browseSub: 'Opettele tuntomerkit ennen peliä.',
    sfxOn: 'Äänet päällä',
    sfxOff: 'Äänet pois',
    menu: 'Valikko',

    pickMode: 'Valitse pelimuoto',
    changeMode: 'Vaihda pelimuotoa',
    mode_pic: 'Kuvasta',
    mode_pic_d: 'Tunnista laji valokuvasta',
    mode_latin: 'Latinaksi',
    mode_latin_d: 'Valitse eläin tieteellisen nimen perusteella',
    mode_sound: 'Äänestä',
    mode_sound_d: 'Kuuntele ja tunnista eläin',

    q_latin: 'Mikä eläin on kyseessä?',
    q_sound: 'Kenen ääni tämä on?',
    latinLabel: 'Tieteellinen nimi',
    unverified: 'tarkistettavana',

    round: 'Kierros',
    points: 'Pisteet',
    streak: 'Putki',
    q: 'Mikä laji kuvassa on?',
    q_domestic: 'Mikä kotieläin kuvassa on?',
    q_dog: 'Mikä koirarotu kuvassa on?',
    listen: 'Kuuntele',
    sndLabel: 'Kuuntele lajin ääni',

    tryAgain: 'Ei aivan. Yritä uudelleen!',
    oneLeft: 'Vielä yksi vaihtoehto jäljellä.',
    ok1: 'Oikein!',
    okStreak: count => `Oikein! ${count} peräkkäin`,
    ok2: 'Oikein toisella yrityksellä',
    ok3: 'Oikein kolmannella yrityksellä',
    ok4: 'Nyt löytyi!',

    soundBy: 'Ääni',
    photoBy: 'Kuva',
    photoCredits: 'Kuvien lähteet',
    photoCreditsNote: 'Valokuvat ovat Wikimedia Commonsista vapailla lisensseillä.',
    loadFailed: 'Lajien lataaminen ei onnistunut. Yritä uudelleen.',
    sndFailed: 'Äänitettä ei voitu soittaa. Yritä uudelleen.',
    next: 'Seuraava',
    results: 'Katso tulokset',
    gameOver: 'Peli päättyi',
    firstTry: (correct, total) => `${correct}/${total} oikein ensimmäisellä yrityksellä`,
    newBest: 'Uusi ennätys!',

    msgs: [
      'Täydellinen tulos! Olet todellinen luontotietäjä.',
      'Hienoa! Tunnet luontoa hyvin.',
      'Hyvä alku. Harjoittele vielä vähän.',
      'Luonnossa riittää opittavaa. Kokeile uudelleen!',
    ],

    review: 'Kertaa nämä lajit',
    play: 'Pelaa',
    again: 'Pelaa uudelleen',
    changeCountry: 'Vaihda maata',
    best: score => `Paras tulos: ${score} pistettä`,

    keys: 'Näppäimet: nuolinäppäimet liikkuvat vaihtoehdoissa, Enter valitsee, 1–4 valitsee vastauksen suoraan ja K soittaa äänen.',
    home: 'Alkuun',
  },
  sv: {
    langTagline: 'Ett gratis naturquiz',
    tagline: 'Känn igen arten på bild och läte',
    pickCountry: 'Välj område',
    countrySub: 'Titta på bilden, lyssna på lätet och välj rätt art.',
    all: 'Alla länder',
    soon: 'Kommer snart',
    nSpecies: count => `${count} arter`,
    nAnimals: count => `${count} djur`,

    version: 'Version',
    about: 'Om spelet',
    sourceCode: 'Källkoden på GitHub',

    purpose: 'LibreWild är ett gratis spel för att lära sig om naturen. Syftet är att lära ut naturens mångfald och att hjälpa dig att känna igen arter när du rör dig i naturen.',
    stats: count => `Databasen har ${count.total} arter: ${count.bird} fåglar, ${count.mammal} däggdjur, ${count.herp} kräldjur och groddjur, ${count.fish} fiskar, ${count.plant} växter och svampar och ${count.insect} insekter. Dessutom finns ${count.domestic} husdjur och ${count.dog} hundraser. ${count.withSound} arter har läte, och ${count.recordings} av dem är riktiga inspelningar.`,

    changes: 'Ändringar',
    credits: 'Ljudkällor',
    creditsNote: 'De riktiga inspelningarna kommer från Wikimedia Commons med fria licenser.',
    source: 'källa',

    browse: 'Bläddra bland arterna',
    browseTitle: 'Arter',
    domesticAnimals: 'Husdjur',
    dogBreeds: 'Hundraser',
    browseSub: 'Lär dig kännetecknen före spelet.',
    sfxOn: 'Ljud på',
    sfxOff: 'Ljud av',
    menu: 'Meny',

    pickMode: 'Välj spelläge',
    changeMode: 'Byt spelläge',
    mode_pic: 'Från bild',
    mode_pic_d: 'Känn igen arten på fotot',
    mode_latin: 'På latin',
    mode_latin_d: 'Välj djuret utifrån det vetenskapliga namnet',
    mode_sound: 'Från läte',
    mode_sound_d: 'Lyssna och känn igen djuret',

    q_latin: 'Vilket djur är det?',
    q_sound: 'Vems läte är det här?',
    latinLabel: 'Vetenskapligt namn',
    unverified: 'kontrolleras',

    round: 'Runda',
    points: 'Poäng',
    streak: 'Svit',
    q: 'Vilken art är det på bilden?',
    q_domestic: 'Vilket husdjur är det på bilden?',
    q_dog: 'Vilken hundras är det på bilden?',
    listen: 'Lyssna',
    sndLabel: 'Lyssna på artens läte',

    tryAgain: 'Inte riktigt. Försök igen!',
    oneLeft: 'Ett alternativ kvar.',
    ok1: 'Rätt!',
    okStreak: count => `Rätt! ${count} i rad`,
    ok2: 'Rätt på andra försöket',
    ok3: 'Rätt på tredje försöket',
    ok4: 'Där satt den!',

    soundBy: 'Ljud',
    photoBy: 'Bild',
    photoCredits: 'Bildkällor',
    photoCreditsNote: 'Fotona kommer från Wikimedia Commons med fria licenser.',
    loadFailed: 'Arterna kunde inte laddas. Försök igen.',
    sndFailed: 'Inspelningen kunde inte spelas upp. Försök igen.',
    next: 'Nästa',
    results: 'Se resultat',
    gameOver: 'Spelet är slut',
    firstTry: (correct, total) => `${correct}/${total} rätt på första försöket`,
    newBest: 'Nytt rekord!',

    msgs: [
      'Perfekt resultat! Du är en riktig naturkännare.',
      'Snyggt! Du känner naturen väl.',
      'En bra början. Öva lite till.',
      'Naturen har mycket att lära ut. Försök igen!',
    ],

    review: 'Repetera de här arterna',
    play: 'Spela',
    again: 'Spela igen',
    changeCountry: 'Byt land',
    best: score => `Bästa resultat: ${score} poäng`,

    keys: 'Tangenter: piltangenterna flyttar mellan alternativen, Enter väljer, 1–4 väljer svar direkt och K spelar lätet.',
    home: 'Till början',
  },
  en: {
    langTagline: 'A Free Nature Quiz Game',
    tagline: 'Identify species by picture and sound',
    pickCountry: 'Choose a region',
    countrySub: 'Look at the picture, listen to the sound and pick the right species.',
    all: 'All countries',
    soon: 'Coming soon',
    nSpecies: count => `${count} species`,
    nAnimals: count => `${count} animals`,

    version: 'Version',
    about: 'About the game',
    sourceCode: 'Source code on GitHub',

    purpose: 'LibreWild is a free game for learning about nature. Its purpose is to teach the diversity of nature and to help you recognise species when you are out in nature.',
    stats: count => `The database has ${count.total} species: ${count.bird} birds, ${count.mammal} mammals, ${count.herp} reptiles and amphibians, ${count.fish} fish, ${count.plant} plants and fungi and ${count.insect} insects. There are also ${count.domestic} domestic animals and ${count.dog} dog breeds. ${count.withSound} species have a sound, and ${count.recordings} of them are real recordings.`,

    changes: 'Changes',
    credits: 'Sound credits',
    creditsNote: 'The real recordings come from Wikimedia Commons under free licences.',
    source: 'source',

    browse: 'Browse species',
    browseTitle: 'Species',
    domesticAnimals: 'Domestic animals',
    dogBreeds: 'Dog breeds',
    browseSub: 'Learn the field marks before you play.',
    sfxOn: 'Sound on',
    sfxOff: 'Sound off',
    menu: 'Menu',

    pickMode: 'Choose a game mode',
    changeMode: 'Change game mode',
    mode_pic: 'By picture',
    mode_pic_d: 'Identify the species from a photo',
    mode_latin: 'In Latin',
    mode_latin_d: 'Pick the animal from its scientific name',
    mode_sound: 'By sound',
    mode_sound_d: 'Listen and identify the animal',

    q_latin: 'Which animal is this?',
    q_sound: 'Whose sound is this?',
    latinLabel: 'Scientific name',
    unverified: 'being checked',

    round: 'Round',
    points: 'Points',
    streak: 'Streak',
    q: 'Which species is in the picture?',
    q_domestic: 'Which domestic animal is in the picture?',
    q_dog: 'Which dog breed is in the picture?',
    listen: 'Listen',
    sndLabel: 'Listen to the species\' sound',

    tryAgain: 'Not quite. Try again!',
    oneLeft: 'One option left.',
    ok1: 'Correct!',
    okStreak: count => `Correct! ${count} in a row`,
    ok2: 'Correct on the second try',
    ok3: 'Correct on the third try',
    ok4: 'Got it!',

    soundBy: 'Sound',
    photoBy: 'Photo',
    photoCredits: 'Photo credits',
    photoCreditsNote: 'The photos come from Wikimedia Commons under free licences.',
    loadFailed: 'The species could not be loaded. Please try again.',
    sndFailed: 'The recording could not be played. Please try again.',
    next: 'Next',
    results: 'See results',
    gameOver: 'Game over',
    firstTry: (correct, total) => `${correct}/${total} correct on the first try`,
    newBest: 'New best!',

    msgs: [
      'Perfect score! You are a true naturalist.',
      'Great! You know your nature well.',
      'A good start. Practise a little more.',
      'Nature has plenty to teach. Try again!',
    ],

    review: 'Review these species',
    play: 'Play',
    again: 'Play again',
    changeCountry: 'Change country',
    best: score => `Best score: ${score} points`,

    keys: 'Keys: the arrow keys move between the options, Enter selects, 1–4 choose an answer directly and K plays the sound.',
    home: 'To start',
  },
};

/* a UI text in the current language; a text missing from a language falls back to Finnish */
function uiText(key) {
  const texts = I18N[settings.lang] || I18N.fi;
  return texts[key] !== undefined ? texts[key] : I18N.fi[key];
}

/* a species name in a language; a name that no source confirms (see `unverified` in js/species/) gets a tag after it */
function nameIn(sp, lang) {
  const unverified = (sp.unverified || []).includes(lang);
  return sp.name[lang] + (unverified ? ` (${uiText('unverified')})` : '');
}

/* the species name in the current language, or in English if it has none */
const speciesName = sp => nameIn(sp, sp.name[settings.lang] ? settings.lang : 'en');

/* the secondary name shown under the main name: English when playing in Finnish, otherwise Finnish */
const secondaryName = sp => nameIn(sp, settings.lang === 'fi' ? 'en' : 'fi');

/* the field marks of the species in the current language */
const speciesFact = sp => sp.fact[settings.lang] || sp.fact.en;
