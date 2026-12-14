/* UI texts in Finnish, Swedish and English, and the helpers that pick the current language. */
/* Uses: st (state.js) */

const I18N = {
  fi: {
    tagline: 'Tunnista laji kuvasta ja äänestä', pickCountry: 'Valitse alue', countrySub: 'Katso kuvaa, kuuntele ääntä ja valitse oikea laji.', all: 'Kaikki maat', soon: 'Tulossa', nSpecies: n => `${n} lajia`, nBreeds: n => `${n} rotua`,
    version: 'Versio', about: 'Tietoja pelistä',
    purpose: 'LibreWild on ilmainen peli luonnon oppimiseen. Sen tarkoitus on opettaa luonnon monimuotoisuutta ja auttaa tunnistamaan lajeja luonnossa liikkuessa.', stats: (a) => `Tietokannassa on ${a.tot} lajia: ${a.b} lintua, ${a.m} nisäkästä, ${a.h} matelijaa ja sammakkoeläintä, ${a.f} kalaa, ${a.p} kasvia ja sientä ja ${a.i} hyönteistä. Lisäksi mukana on ${a.d} koirarotua. ${a.s} lajilla on ääni, ja niistä ${a.r} on oikeita äänitteitä.`,
    changes: 'Muutokset', credits: 'Äänten lähteet', creditsNote: 'Oikeat äänitteet ovat Wikimedia Commonsista vapailla lisensseillä. Muiden lajien äänet on syntetisoitu selaimessa.', source: 'lähde',
    browse: 'Selaa lajeja', browseTitle: 'Lajit', dogBreeds: 'Koirarodut', browseSub: 'Opettele tuntomerkit ennen peliä.', sfxOn: 'Äänet päällä', sfxOff: 'Äänet pois', menu: 'Valikko',
    pickMode: 'Valitse pelimuoto', changeMode: 'Vaihda pelimuotoa', mode_pic: 'Kuvasta', mode_pic_d: 'Tunnista laji piirroksesta', mode_latin: 'Latinaksi', mode_latin_d: 'Valitse eläin tieteellisen nimen perusteella', mode_sound: 'Äänestä', mode_sound_d: 'Kuuntele ja tunnista eläin',
    q_latin: 'Mikä eläin on kyseessä?', q_sound: 'Kenen ääni tämä on?', latinLabel: 'Tieteellinen nimi',
    round: 'Kierros', points: 'Pisteet', streak: 'Putki', q: 'Mikä laji kuvassa on?', q_dog: 'Mikä koirarotu kuvassa on?', listen: 'Kuuntele', sndLabel: 'Kuuntele lajin ääni',
    tryAgain: 'Ei aivan. Yritä uudelleen!', oneLeft: 'Vielä yksi vaihtoehto jäljellä.', ok1: 'Oikein!', okStreak: n => `Oikein! ${n} peräkkäin`, ok2: 'Oikein toisella yrityksellä', ok3: 'Oikein kolmannella yrityksellä', ok4: 'Nyt löytyi!',
    soundBy: 'Ääni', photoBy: 'Kuva', photoCredits: 'Kuvien lähteet', photoCreditsNote: 'Valokuvat ovat Wikimedia Commonsista vapailla lisensseillä.', synthMissing: 'Tämän lajin oikea äänite puuttuu vielä, joten kuulet synteettisen äänen. Oikea ääni lisätään, kun mahdollista.', synthFailed: 'Äänitettä ei voitu soittaa, joten kuulet synteettisen äänen.', next: 'Seuraava', results: 'Katso tulokset', gameOver: 'Peli päättyi', firstTry: (c, t) => `${c}/${t} oikein ensimmäisellä yrityksellä`, newBest: 'Uusi ennätys!',
    msgs: [
      'Täydellinen tulos! Olet todellinen luontotietäjä.', 'Hienoa! Tunnet luontoa hyvin.', 'Hyvä alku. Harjoittele vielä vähän.', 'Luonnossa riittää opittavaa. Kokeile uudelleen!'
    ],
    review: 'Kertaa nämä lajit', again: 'Pelaa uudelleen', changeCountry: 'Vaihda maata', best: s => `Paras tulos: ${s} pistettä`,
    keys: 'Näppäimet: nuolinäppäimet liikkuvat vaihtoehdoissa, Enter valitsee, 1–4 valitsee vastauksen suoraan ja K soittaa äänen.', home: 'Alkuun'
  },
  sv: {
    tagline: 'Känn igen arten på bild och läte', pickCountry: 'Välj område', countrySub: 'Titta på bilden, lyssna på lätet och välj rätt art.', all: 'Alla länder', soon: 'Kommer snart', nSpecies: n => `${n} arter`, nBreeds: n => `${n} raser`,
    version: 'Version', about: 'Om spelet',
    purpose: 'LibreWild är ett gratis spel för att lära sig om naturen. Syftet är att lära ut naturens mångfald och att hjälpa dig att känna igen arter när du rör dig i naturen.', stats: (a) => `Databasen har ${a.tot} arter: ${a.b} fåglar, ${a.m} däggdjur, ${a.h} kräldjur och groddjur, ${a.f} fiskar, ${a.p} växter och svampar och ${a.i} insekter. Dessutom finns ${a.d} hundraser. ${a.s} arter har läte, och ${a.r} av dem är riktiga inspelningar.`,
    changes: 'Ändringar', credits: 'Ljudkällor', creditsNote: 'De riktiga inspelningarna kommer från Wikimedia Commons med fria licenser. Övriga läten är syntetiserade i webbläsaren.', source: 'källa',
    browse: 'Bläddra bland arterna', browseTitle: 'Arter', dogBreeds: 'Hundraser', browseSub: 'Lär dig kännetecknen före spelet.', sfxOn: 'Ljud på', sfxOff: 'Ljud av', menu: 'Meny',
    pickMode: 'Välj spelläge', changeMode: 'Byt spelläge', mode_pic: 'Från bild', mode_pic_d: 'Känn igen arten på teckningen', mode_latin: 'På latin', mode_latin_d: 'Välj djuret utifrån det vetenskapliga namnet', mode_sound: 'Från läte', mode_sound_d: 'Lyssna och känn igen djuret',
    q_latin: 'Vilket djur är det?', q_sound: 'Vems läte är det här?', latinLabel: 'Vetenskapligt namn',
    round: 'Runda', points: 'Poäng', streak: 'Svit', q: 'Vilken art är det på bilden?', q_dog: 'Vilken hundras är det på bilden?', listen: 'Lyssna', sndLabel: 'Lyssna på artens läte',
    tryAgain: 'Inte riktigt. Försök igen!', oneLeft: 'Ett alternativ kvar.', ok1: 'Rätt!', okStreak: n => `Rätt! ${n} i rad`, ok2: 'Rätt på andra försöket', ok3: 'Rätt på tredje försöket', ok4: 'Där satt den!',
    soundBy: 'Ljud', photoBy: 'Bild', photoCredits: 'Bildkällor', photoCreditsNote: 'Fotona kommer från Wikimedia Commons med fria licenser.', synthMissing: 'En riktig inspelning av den här arten saknas ännu, så du hör ett syntetiskt läte. Det riktiga lätet läggs till så snart som möjligt.', synthFailed: 'Inspelningen kunde inte spelas upp, så du hör ett syntetiskt läte.', next: 'Nästa', results: 'Se resultat', gameOver: 'Spelet är slut', firstTry: (c, t) => `${c}/${t} rätt på första försöket`, newBest: 'Nytt rekord!',
    msgs: [
      'Perfekt resultat! Du är en riktig naturkännare.', 'Snyggt! Du känner naturen väl.', 'En bra början. Öva lite till.', 'Naturen har mycket att lära ut. Försök igen!'
    ],
    review: 'Repetera de här arterna', again: 'Spela igen', changeCountry: 'Byt land', best: s => `Bästa resultat: ${s} poäng`,
    keys: 'Tangenter: piltangenterna flyttar mellan alternativen, Enter väljer, 1–4 väljer svar direkt och K spelar lätet.', home: 'Till början'
  },
  en: {
    tagline: 'Identify species by picture and sound', pickCountry: 'Choose a region', countrySub: 'Look at the picture, listen to the sound and pick the right species.', all: 'All countries', soon: 'Coming soon', nSpecies: n => `${n} species`, nBreeds: n => `${n} breeds`,
    version: 'Version', about: 'About the game',
    purpose: 'LibreWild is a free game for learning about nature. Its purpose is to teach the diversity of nature and to help you recognise species when you are out in nature.', stats: (a) => `The database has ${a.tot} species: ${a.b} birds, ${a.m} mammals, ${a.h} reptiles and amphibians, ${a.f} fish, ${a.p} plants and fungi and ${a.i} insects. There are also ${a.d} dog breeds. ${a.s} species have a sound, and ${a.r} of them are real recordings.`,
    changes: 'Changes', credits: 'Sound credits', creditsNote: 'The real recordings come from Wikimedia Commons under free licences. Other sounds are synthesised in the browser.', source: 'source',
    browse: 'Browse species', browseTitle: 'Species', dogBreeds: 'Dog breeds', browseSub: 'Learn the field marks before you play.', sfxOn: 'Sound on', sfxOff: 'Sound off', menu: 'Menu',
    pickMode: 'Choose a game mode', changeMode: 'Change game mode', mode_pic: 'By picture', mode_pic_d: 'Identify the species from a drawing', mode_latin: 'In Latin', mode_latin_d: 'Pick the animal from its scientific name', mode_sound: 'By sound', mode_sound_d: 'Listen and identify the animal',
    q_latin: 'Which animal is this?', q_sound: 'Whose sound is this?', latinLabel: 'Scientific name',
    round: 'Round', points: 'Points', streak: 'Streak', q: 'Which species is in the picture?', q_dog: 'Which dog breed is in the picture?', listen: 'Listen', sndLabel: 'Listen to the species\' sound',
    tryAgain: 'Not quite. Try again!', oneLeft: 'One option left.', ok1: 'Correct!', okStreak: n => `Correct! ${n} in a row`, ok2: 'Correct on the second try', ok3: 'Correct on the third try', ok4: 'Got it!',
    soundBy: 'Sound', photoBy: 'Photo', photoCredits: 'Photo credits', photoCreditsNote: 'The photos come from Wikimedia Commons under free licences.', synthMissing: 'A real recording of this species is still missing, so you hear a synthesised sound. The real sound will be added when possible.', synthFailed: 'The recording could not be played, so you hear a synthesised sound.', next: 'Next', results: 'See results', gameOver: 'Game over', firstTry: (c, t) => `${c}/${t} correct on the first try`, newBest: 'New best!',
    msgs: [
      'Perfect score! You are a true naturalist.', 'Great! You know your nature well.', 'A good start. Practise a little more.', 'Nature has plenty to teach. Try again!'
    ],
    review: 'Review these species', again: 'Play again', changeCountry: 'Change country', best: s => `Best score: ${s} points`,
    keys: 'Keys: the arrow keys move between the options, Enter selects, 1–4 choose an answer directly and K plays the sound.', home: 'To start'
  }
};

const tr = k => {
  const d = I18N[st.lang] || I18N.fi;
  return d[k] !== undefined ? d[k] : I18N.fi[k];
};

/* species name in the current language, and the secondary name: English when playing in Finnish, otherwise Finnish */
const nm = sp => sp.name[st.lang] || sp.name.en;
const sub1 = sp => st.lang === 'fi' ? sp.name.en : sp.name.fi;
const factOf = sp => sp.fact[st.lang] || sp.fact.en;
