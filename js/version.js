/* Version number, its release date and the change log shown in the About section.
   Each change: [version, Finnish, Swedish, English]. Newest first. */
const VERSION = '1.22.1';
const VERSION_DATE = '2.1.2027';

const CHANGES = [
  [
    '1.22.1',
    'Peli avautuu nopeammin hitaalla yhteydellä: se lataa vain valitun maan lajit',
    'Spelet öppnas snabbare på en långsam anslutning: bara arterna i det valda landet laddas',
    'The game opens faster on a slow connection: it loads only the species of the chosen country',
  ],
  [
    '1.22.0',
    '1000 uutta lajia, nyt 4683 luonnonvaraista lajia (kotieläinten ja koirarotujen kanssa 4759): 279 lintua, 13 nisäkästä, 12 kalaa, 224 hyönteistä ja 472 kasvia, sientä ja jäkälää Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta. Mukana ovat muun muassa kapustahaikara, keisarikotka, kivinäätä, etelänmustavalas, sarvihai, muurainhopeatäplä, keltaritariyökkönen, pikkuturkkilo, toukokämmekkä, ruskolilja, käpyorakas ja koreatorvijäkälä. Seuraavien kierrosten kuvat ladataan etukäteen, ja lajiselain avautuu nopeammin',
    '1000 nya arter, nu 4683 vilda arter (4759 med husdjur och hundraser): 279 fåglar, 13 däggdjur, 12 fiskar, 224 insekter och 472 växter, svampar och lavar från Finland, Sverige, Norge, USA och Australien. Bland dem finns skedstork, kejsarörn, stenmård, sydkapare, hornhaj, Frejas pärlemorfjäril, gulbandat ordensfly, svartklubbad dödgrävare, majnycklar, brandlilja, örtaggsvamp och blombägarlav. Bilderna till de följande rundorna laddas i förväg, och artlistan öppnas snabbare',
    '1000 new species, now 4683 wild species (4759 with domestic animals and dog breeds): 279 birds, 13 mammals, 12 fish, 224 insects and 472 plants, fungi and lichens from Finland, Sweden, Norway, the United States and Australia. They include the Eurasian spoonbill, eastern imperial eagle, beech marten, southern right whale, horn shark, Freija fritillary, yellow-banded underwing, lesser vespillo burying beetle, broad-leaved marsh orchid, orange lily, earpick fungus and toy soldiers lichen. The pictures of the next rounds are loaded in advance, and the species browser opens faster',
  ],
  [
    '1.21.0',
    '1500 uutta lajia, nyt 3683 luonnonvaraista lajia (kotieläinten ja koirarotujen kanssa 3759): 416 lintua, 26 nisäkästä, 12 matelijaa ja sammakkoeläintä, 69 kalaa, 234 hyönteistä ja 743 kasvia ja sientä Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta. Mukana ovat muun muassa kuningaspingviini, flamingo, sinijalkasuula, merileopardi, reesusmakaki, tokeegekko, euroopansampi, noppaperhonen, tunturipunatäplä, kielikämmekkä, aarnisammal ja lehtomyrkkyseitikki',
    '1500 nya arter, nu 3683 vilda arter (3759 med husdjur och hundraser): 416 fåglar, 26 däggdjur, 12 kräldjur och groddjur, 69 fiskar, 234 insekter och 743 växter och svampar från Finland, Sverige, Norge, USA och Australien. Bland dem finns kungspingvin, större flamingo, blåfotad sula, sjöleopard, rhesusapa, tokaygecko, europeisk stör, gullvivefjäril, fjällbastardsvärmare, skogsnycklar, lysmossa och orangebrun giftspindling',
    '1500 new species, now 3683 wild species (3759 with domestic animals and dog breeds): 416 birds, 26 mammals, 12 reptiles and amphibians, 69 fish, 234 insects and 743 plants and fungi from Finland, Sweden, Norway, the United States and Australia. They include the king penguin, greater flamingo, blue-footed booby, leopard seal, rhesus macaque, tokay gecko, European sea sturgeon, Duke of Burgundy, mountain burnet, common spotted orchid, luminous moss and fool\'s webcap',
  ],
  [
    '1.20.2',
    'Tarkistettavana olleita suomen- ja ruotsinkielisiä nimiä on käyty läpi: 39 nimeä on vahvistettu ja 69 vaihdettu lähteissä käytettyyn nimeen, esimerkiksi kettuorava on nyt iso-orava',
    'Finska och svenska namn som kontrollerades har gåtts igenom: 39 namn är bekräftade och 69 har bytts till namnet som används i källorna, till exempel heter Pseudonaja textilis nu brunorm',
    'Finnish and Swedish names that were being checked have been reviewed: 39 names are confirmed and 69 replaced with the name used in the sources',
  ],
  [
    '1.20.1',
    'Kuvissa ei ole enää kuolleita eläimiä: 79 eläimen kuva on vaihdettu, ja 13 kalalla on piirros, koska elävästä kalasta ei löytynyt vapaata valokuvaa',
    'Bilderna visar inte längre döda djur: 79 djur har fått en ny bild, och 13 fiskar har en teckning eftersom inget fritt foto av en levande fisk hittades',
    'The pictures no longer show dead animals: 79 animals have a new picture, and 13 fish have an illustration because no free photo of a living one was found',
  ],
  [
    '1.20.0',
    '500 uutta lajia, nyt 2183 luonnonvaraista lajia (kotieläinten ja koirarotujen kanssa 2259): 173 lintua, 20 nisäkästä, 13 matelijaa ja sammakkoeläintä, 31 kalaa, 69 hyönteistä ja 194 kasvia ja sientä Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta. Mukana ovat muun muassa sininärhi, mustahaikara, trumpettijoutsen, havaijinhanhi, hanhennokkavalas, kellosammakko, burmanpython, sillihai, purjeperhonen, metsänemä, rakkohauru ja punaherukka',
    '500 nya arter, nu 2183 vilda arter (2259 med husdjur och hundraser): 173 fåglar, 20 däggdjur, 13 kräldjur och groddjur, 31 fiskar, 69 insekter och 194 växter och svampar från Finland, Sverige, Norge, USA och Australien. Bland dem finns blåkråka, svart stork, trumpetarsvan, hawaiigås, småhuvudval, klockgroda, burmesisk pyton, håbrand, segelfjäril, skogsfru, blåstång och röda vinbär',
    '500 new species, now 2183 wild species (2259 with domestic animals and dog breeds): 173 birds, 20 mammals, 13 reptiles and amphibians, 31 fish, 69 insects and 194 plants and fungi from Finland, Sweden, Norway, the United States and Australia. They include the European roller, black stork, trumpeter swan, nene, Cuvier\'s beaked whale, European fire-bellied toad, Burmese python, porbeagle, scarce swallowtail, ghost orchid, bladderwrack and redcurrant',
  ],
  [
    '1.19.0',
    '700 uutta lajia, nyt 1683 luonnonvaraista lajia (kotieläinten ja koirarotujen kanssa 1759): 186 lintua, 51 nisäkästä, 40 matelijaa ja sammakkoeläintä, 80 kalaa, 134 hyönteistä ja 209 kasvia ja sientä Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta. Mukana ovat muun muassa kuhankeittäjä, harjalintu, jääkuikka, sinivalas, jaguaari, tähtikuonokontiainen, sarvikalkkarokäärme, makrillihai, valkosampi, pikkuapollo, muurahaissinisiipi, rukoilijasirkka, sinirikko, mesimarja ja lehtolohisieni',
    '700 nya arter, nu 1683 vilda arter (1759 med husdjur och hundraser): 186 fåglar, 51 däggdjur, 40 kräldjur och groddjur, 80 fiskar, 134 insekter och 209 växter och svampar från Finland, Sverige, Norge, USA och Australien. Bland dem finns sommargylling, härfågel, vitnäbbad islom, blåval, jaguar, stjärnmullvad, sidvindare, makohaj, vit stör, mnemosynefjäril, svartfläckig blåvinge, europeisk bönsyrsa, purpurbräcka, åkerbär och ametistskivling',
    '700 new species, now 1683 wild species (1759 with domestic animals and dog breeds): 186 birds, 51 mammals, 40 reptiles and amphibians, 80 fish, 134 insects and 209 plants and fungi from Finland, Sweden, Norway, the United States and Australia. They include the Eurasian golden oriole, Eurasian hoopoe, yellow-billed loon, blue whale, jaguar, star-nosed mole, sidewinder, shortfin mako, white sturgeon, clouded apollo, large blue, European mantis, purple saxifrage, Arctic bramble and amethyst deceiver',
  ],
  [
    '1.18.0',
    '479 uutta lajia, nyt 983 luonnonvaraista lajia (kotieläinten ja koirarotujen kanssa 1059): 201 lintua, 50 nisäkästä, 30 matelijaa ja sammakkoeläintä, 60 kalaa, 64 hyönteistä ja 74 kasvia ja sientä Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta. Mukana ovat muun muassa tikli, pyy, lapinpöllö, kuningaskalastaja, norppa, maitovalas, sarvivalas, harjus, holkeri, herhiläinen, kiiltomato, kullero, kavalakärpässieni, pakurikääpä ja rikkikääpä. 23 lajia sai oikean äänityksen. Nimet, joille ei löytynyt vakiintunutta lähdettä, on merkitty tarkistettaviksi',
    '479 nya arter, nu 983 vilda arter (1059 med husdjur och hundraser): 201 fåglar, 50 däggdjur, 30 kräldjur och groddjur, 60 fiskar, 64 insekter och 74 växter och svampar från Finland, Sverige, Norge, USA och Australien. Bland dem finns steglits, järpe, lappuggla, kungsfiskare, vikare, vitval, narval, harr, håkäring, bålgeting, lysmask, smörbollar, lömsk flugsvamp, sprängticka och svavelticka. 23 arter fick en riktig inspelning. Namn utan en etablerad källa är märkta som under granskning',
    '479 new species, now 983 wild species (1059 with domestic animals and dog breeds): 201 birds, 50 mammals, 30 reptiles and amphibians, 60 fish, 64 insects and 74 plants and fungi from Finland, Sweden, Norway, the United States and Australia. They include the European goldfinch, hazel grouse, great grey owl, common kingfisher, ringed seal, beluga, narwhal, grayling, Greenland shark, European hornet, glow-worm, globeflower, death cap, chaga and chicken of the woods. 23 species got a real recording. Names with no established source are marked as under review',
  ],
  [
    '1.17.0',
    'Pelin lopussa soi fanfaari ja ruudulle sataa konfettia: hyvästä tuloksesta iso fanfaari ja runsas konfettisade, muuten pienempi. Lajin oma ääni ei enää soi itsestään oikean vastauksen jälkeen, vaan sen voi kuunnella ääninapista',
    'I slutet av spelet spelas en fanfar och konfetti regnar över skärmen: ett bra resultat ger en stor fanfar och ett rikligt konfettiregn, annars ett mindre. Artens eget läte spelas inte längre av sig självt efter ett rätt svar, utan kan lyssnas på med ljudknappen',
    'At the end of a game a fanfare plays and confetti rains down the screen: a good result gets a big fanfare and a heavy rain of confetti, otherwise a smaller one. The species\' own sound no longer plays by itself after a correct answer; it can be played from the sound button',
  ],
  [
    '1.16.1',
    'Puhelimella ja tabletilla lipun napautus valitsee kielen, ja peli alkaa vasta Pelaa-napista, joten esittelyn ehtii lukea valitulla kielellä. Vastausvaihtoehtojen yli ei enää kulje valojuovaa',
    'På mobil och surfplatta väljer ett tryck på flaggan språket, och spelet börjar först med knappen Spela, så att introduktionen hinner läsas på det valda språket. Inget ljusstreck sveper längre över svarsalternativen',
    'On phones and tablets a tap on a flag picks the language, and the game starts only from the Play button, so the introduction can be read in the chosen language first. A band of light no longer sweeps across the answer options',
  ],
  [
    '1.16.0',
    'Oikean vastauksen kilahdus nousee sävel säveleltä jokaisesta peräkkäisestä oikeasta vastauksesta. Leijunnan tilalla on uusia efektejä, jotka toimivat sulavasti kaikissa selaimissa: vastausvaihtoehdot liukuvat esiin vuorotellen, niiden yli kulkee valojuova ja reunat sykkivät vihreinä, otsikoissa kimaltaa valo ja taustalla leijuu lehtiä. Juovavesimittarilla on uusi kuva',
    'Plinget för rätt svar stiger ett tonsteg för varje rätt svar i rad. Svävandet har ersatts av nya effekter som fungerar smidigt i alla webbläsare: svarsalternativen glider fram i tur och ordning, ett ljusstreck sveper över dem och kanterna pulserar i grönt, rubrikerna glittrar och löv svävar i bakgrunden. Allmän skräddare har en ny bild',
    'The correct-answer chime climbs a step with every correct answer in a row. The floating is replaced by new effects that run smoothly in every browser: the answer options slide in one by one, a band of light sweeps across them and their borders pulse green, a light shimmers across the headings, and leaves drift in the background. The common pond skater has a new photo',
  ],
  [
    '1.15.0',
    'Oikeasta vastauksesta lentää Oikein-otsikosta pieni konfetti- ja lehtisuihku ja kuuluu lyhyt kilahdus, väärästä pieni matala ääni. Äänen korkeus vaihtelee hieman joka kerta, ja pitkä putki nostaa kilahdusta. Äänet pois -asetus hiljentää myös nämä. Vastausvaihtoehdot sekä Valitse alue -otsikko leijuvat kevyesti',
    'Ett rätt svar ger en liten skur av konfetti och löv från rubriken Rätt och ett kort pling, och ett fel svar ett litet lågt ljud. Tonhöjden varierar lite varje gång, och en lång svit höjer plinget. Inställningen Ljud av tystar även dessa. Svarsalternativen samt rubriken Välj område svävar lätt',
    'A correct answer now throws a small burst of confetti and leaves from the Correct heading and plays a short chime, and a wrong answer a small low sound. The pitch varies a little every time, and a long streak lifts the chime. Sound off silences these too. The answer options and the Choose a region heading float gently',
  ],
  [
    '1.14.0',
    '100 uutta lajia: 30 lintua, 19 nisäkästä, 12 kalaa, 9 matelijaa ja sammakkoeläintä, 9 hyönteistä, 17 kasvia ja sientä ja 4 kotieläintä. Mukana ovat muun muassa tunturipöllö, muuttohaukka, jääkarhu, mursu, ryhävalas, merisaukko, tiikerihai, merikrotti, päiväkiitäjä, lehtotikankontti, mammuttipetäjä ja kultakala',
    '100 nya arter: 30 fåglar, 19 däggdjur, 12 fiskar, 9 kräldjur och groddjur, 9 insekter, 17 växter och svampar och 4 husdjur. Bland dem finns fjälluggla, pilgrimsfalk, isbjörn, valross, knölval, havsutter, tigerhaj, marulk, större dagsvärmare, guckusko, mammutträd och guldfisk',
    '100 new species: 30 birds, 19 mammals, 12 fish, 9 reptiles and amphibians, 9 insects, 17 plants and fungi and 4 domestic animals. They include the snowy owl, peregrine falcon, polar bear, walrus, humpback whale, sea otter, tiger shark, angler, hummingbird hawk-moth, lady\'s slipper orchid, giant sequoia and goldfish',
  ],
  [
    '1.13.2',
    'LibreWild on nyt avointa lähdekoodia (GPLv3). Tietoja pelistä -osiossa on linkki lähdekoodiin GitHubissa',
    'LibreWild har nu öppen källkod (GPLv3). Avsnittet Om spelet har en länk till källkoden på GitHub',
    'LibreWild is now open source (GPLv3). The About section has a link to the source code on GitHub',
  ],
  [
    '1.13.1',
    'Lajien ja koirarotujen nimiä on tarkistettu ja lähes 80 korjattu: esimerkiksi västgötaspets on nyt länsigöötanmaanpystykorva. Nimet, joille ei löytynyt lähdettä, on merkitty sanalla (tarkistettavana). 21 kuvaa on rajattu uudelleen niin, että eläin näkyy kokonaan, ja pitkät nimet mahtuvat kortteihin puhelimella',
    'Namnen på arter och hundraser har granskats och nästan 80 har rättats: till exempel heter baribal nu svartbjörn. Namn utan källa är märkta (kontrolleras). 21 bilder har beskurits på nytt så att hela djuret syns, och långa namn får plats på korten i telefonen',
    'The names of species and dog breeds have been checked and almost 80 corrected, mostly in Finnish and Swedish. Names without a source are marked (being checked). 21 photos have been reframed so that the whole animal shows, and long names fit on the cards on a phone',
  ],
  [
    '1.13.0',
    '50 uutta lajia tasaisesti Pohjoismaista, Yhdysvalloista ja Australiasta: muun muassa sääksi, lumikko, kangaskäärme, rasvakala, kihokki ja hepokatti, vyötiäinen, gilalisko, kärpäsloukku ja 17 vuoden kaskas sekä palmukakadu, vihreä puupyton, hietahai ja herkuleskehrääjä. Lajeja on nyt yhteensä 408',
    '50 nya arter jämnt fördelade på Norden, USA och Australien: bland annat fiskgjuse, småvessla, hasselsnok, sjurygg, sileshår och vårtbitare, bälta, gilaödla, Venus flugfälla och sjuttonårscikada samt palmkakadua, grön trädpyton, sandtigerhaj och herkulesspinnare. Nu finns sammanlagt 408 arter',
    '50 new species spread evenly over the Nordic countries, the United States and Australia: including the osprey, least weasel, smooth snake, lumpfish, sundew and bush-cricket, the armadillo, Gila monster, Venus flytrap and periodical cicada, and the palm cockatoo, green tree python, grey nurse shark and Hercules moth. There are now 408 species in all',
  ],
  [
    '1.12.0',
    'Koirarodut-alue on nyt Kotieläimet: koirarotujen lisäksi mukana on 23 muuta kotieläintä, kuten lehmä, lammas, hevonen, kissa, kana, marsu ja alpakka. Australiaan tuli 50 eläintä lisää, muun muassa numbatti, dugongi, parta-agama, valashai ja neitokakadu, ja lajeja on nyt 116. Kielivalikon tekstit vaihtuvat sen kielen mukaan, jonka lippua osoitetaan',
    'Regionen Hundraser heter nu Husdjur: utöver hundraserna finns 23 andra husdjur, bland annat ko, får, häst, katt, höna, marsvin och alpacka. Australien fick 50 djur till, bland annat myrpungdjur, dugong, skäggagam, valhaj och nymfkakadua, och har nu 116 arter. Texterna i språkvalet byter språk efter flaggan man pekar på',
    'The Dog breeds region is now Domestic animals: besides the dog breeds it has 23 other domestic animals, such as the cow, sheep, horse, cat, chicken, guinea pig and alpaca. Australia gained 50 more animals, including the numbat, dugong, bearded dragon, whale shark and cockatiel, and now has 116 species. The texts of the language view change to the language of the flag you point at',
  ],
  [
    '1.11.2',
    'Pelin esittely näkyy nyt vain kielen valinnassa eikä enää alueen valinnassa',
    'Presentationen av spelet visas nu bara i språkvalet och inte längre i valet av region',
    'The introduction to the game now shows in the language view only, no longer in the region view',
  ],
  [
    '1.11.1',
    '13 uutta oikeaa äänitettä, enimmäkseen Yhdysvalloista ja Australiasta: punakardinaali, amerikanrastas, surukyyhky, punahäntähiirihaukka, amerikanharmaahaikara, rubiinikurkkukolibri, kojootti, wapiti, biisoni, australianharakka, ruusukaija, pikkupingviini ja mustajoutsen. Ääni on nyt 57 lajilla. Aloitusnäkymissä on lyhyt esittely pelistä, ja hakukoneille on paremmat kuvaukset',
    '13 nya riktiga inspelningar, mest från USA och Australien: röd kardinal, vandringstrast, sorgduva, rödstjärtad vråk, amerikansk gråhäger, rubinstrupig kolibri, prärievarg, wapiti, bisonoxe, flöjtkråka, rosenkakadua, dvärgpingvin och svart svan. Nu har 57 arter ett läte. Startvyerna har en kort presentation av spelet, och sökmotorerna får bättre beskrivningar',
    '13 new real recordings, mostly from the United States and Australia: northern cardinal, American robin, mourning dove, red-tailed hawk, great blue heron, ruby-throated hummingbird, coyote, elk, bison, Australian magpie, galah, little penguin and black swan. 57 species now have a sound. The start screens have a short introduction to the game, and search engines get better descriptions',
  ],
  [
    '1.11.0',
    'Yhdysvallat ja Australia ovat nyt pelattavissa. Yhdysvalloissa on 116 lajia, mukana mm. valkopäämerikotka, punakardinaali, pesukarhu, biisoni, alligaattori, monarkkiperhonen ja punapuu. Australiassa on 66 lajia, mukana mm. kengurut, koala, vesinokkaeläin, naurukookaburra, emu ja kultaakaasia. Uusi alue Koirarodut: 49 rotua suomenpystykorvasta, lapinkoirasta ja islanninlammaskoirasta labradorinnoutajaan ja chihuahuaan. 10 uutta oikeaa äänitettä, mm. naurukookaburra, amerikanjääkuikka ja sininärhi. Syntetisoidut äänet on poistettu: ääniarvoituksissa käytetään vain oikeita äänitteitä (44 lajia), ja lisää tulee myöhemmin. Puhelimen paluuele, selaimen takaisin-painike, pyyhkäisy oikealle ja Esc vievät nyt edelliseen näkymään eivätkä poistu pelistä. Lajiselaimessa koirarodut ovat omana osionaan. Väärästä vastauksesta ei enää kuulu äänimerkkiä, pystykuvat näytetään kokonaisina, ja Kuvasta-pelimuodon kuvaus puhuu nyt valokuvasta eikä piirroksesta',
    'USA och Australien går nu att spela. USA har 116 arter, bland annat vithövdad havsörn, röd kardinal, tvättbjörn, bisonoxe, alligator, monark och kustsequoia. Australien har 66 arter, bland annat känguruer, koala, näbbdjur, skrattande kookaburra, emu och guldakacia. Ny region Hundraser: 49 raser från finsk spets, finsk lapphund och isländsk fårhund till labrador och chihuahua. 10 nya riktiga inspelningar, bland annat skrattande kookaburra, svartnäbbad islom och blåskrika. De syntetiska ljuden är borttagna: ljudfrågorna använder bara riktiga inspelningar (44 arter), och fler kommer senare. Telefonens bakåtgest, webbläsarens bakåtknapp, svep åt höger och Esc går nu till föregående vy i stället för att lämna spelet. I artbläddraren har hundraserna en egen del. Ett fel svar ger inte längre någon ljudsignal, stående bilder visas hela, och beskrivningen av läget Från bild talar nu om foto i stället för teckning',
    'The United States and Australia are now playable. The United States has 116 species, including the bald eagle, northern cardinal, raccoon, bison, alligator, monarch and coast redwood. Australia has 66, including kangaroos, the koala, platypus, laughing kookaburra, emu and golden wattle. A new region, Dog breeds: 49 breeds, from the Finnish Spitz, Finnish Lapphund and Icelandic Sheepdog to the Labrador and Chihuahua. 10 new real recordings, including the laughing kookaburra, common loon and blue jay. The synthesised sounds are gone: the sound questions use real recordings only (44 species), and more will come later. The phone\'s back gesture, the browser\'s back button, a swipe to the right and Escape now go to the previous view instead of leaving the game. The species browser lists the dog breeds in a section of their own. A wrong answer no longer beeps, tall photos are shown whole, and the By picture mode now says photo instead of drawing',
  ],
  [
    '1.10.0',
    'Norja on nyt pelattavissa: 194 lajia, mukana mm. lunni, suula, myskihärkä, miekkavalas ja Norjan kansallislintu koskikara. 14 uutta lajia, yhteensä 205. Näistä Suomeen tulivat koskikara, kiiruna, riekko, maakotka, nieriä, tunturikohokki ja lapinvuokko, ja Ruotsiin samojen lisäksi pyöriäinen, kirjohylje ja makrilli. Pelin kielet ovat edelleen suomi, ruotsi ja englanti',
    'Norge går nu att spela: 194 arter, bland annat lunnefågel, havssula, myskoxe, späckhuggare och Norges nationalfågel strömstare. 14 nya arter, totalt 205. Av dem finns strömstare, fjällripa, dalripa, kungsörn, röding, fjällglim och fjällsippa nu också i Finland, och i Sverige dessutom tumlare, knubbsäl och makrill. Spelets språk är fortfarande finska, svenska och engelska',
    'Norway is now playable: 194 species, including the puffin, gannet, musk ox, orca and Norway\'s national bird, the dipper. 14 new species, 205 in all. The dipper, rock and willow ptarmigan, golden eagle, arctic char, moss campion and mountain avens are added to Finland too, and Sweden also gets the harbour porpoise, harbour seal and mackerel. The game is still in Finnish, Swedish and English',
  ],
  [
    '1.9.0',
    'Ruotsi on nyt pelattavissa: 187 lajia, mukana mm. haarahaukka, kattohaikara, kuusipeura, pyökki ja tammihärkä. 71 uutta lajia, yhteensä 191, joista Suomessa 183: muun muassa hieskoivu, tervaleppä, haapa, tammi, kuukkeli, palokärki, metsäkauris, isoapollo, kyhmyjoutsen, haahka, villisika ja turska. Väärät vaihtoehdot ovat mahdollisuuksien mukaan samantyyppisiä lajeja (puita, perhosia, tiaisia, sieniä …), joten kysymykset ovat vaikeampia. Metsolla on oikea ääni ja ahmalla syntetisoitu ääni. Kuvat häivytetään näkyviin tummaa taustaa vasten, useita kuvia on rajattu paremmin, ja lohesta, taimenesta, särjestä, kuhasta, kampelasta ja ampiaisesta on nyt kuvat elävinä',
    'Sverige går nu att spela: 187 arter, bland annat glada, vit stork, dovhjort, bok och ekoxe. 71 nya arter, totalt 191, varav 183 i Finland: bland annat glasbjörk, klibbal, asp, ek, lavskrika, spillkråka, rådjur, apollofjäril, knölsvan, ejder, vildsvin och torsk. De felaktiga alternativen är om möjligt arter av samma slag (träd, fjärilar, mesar, svampar …), så frågorna blir svårare. Tjädern har ett riktigt läte och järven ett syntetiskt. Bilderna tonas fram mot en mörk bakgrund, flera bilder är bättre beskurna, och lax, öring, mört, gös, skrubbskädda och geting visas nu levande',
    'Sweden is now playable: 187 species, including the red kite, white stork, fallow deer, beech and stag beetle. 71 new species, 191 in all, 183 of them in Finland, including downy birch, black alder, aspen, oak, Siberian jay, black woodpecker, roe deer, Apollo, mute swan, eider, wild boar and cod. The wrong options are species of the same kind where possible (trees, butterflies, tits, fungi …), so the questions are harder. The capercaillie has a real recording and the wolverine a synthesised sound. Photos fade in over a dark background, several photos are framed better, and the salmon, brown trout, roach, zander, flounder and wasp are now shown alive',
  ],
  [
    '1.8.0',
    '44 uutta lajia, yhteensä 120: muun muassa herkkutatti, korvasieni, hilla, vanamo, supikoira, kärppä, halli, suruvaippa, auroraperhonen, merikotka, lohi, kuha ja muikku. Valikoissa ja vastausvaihtoehdoissa voi liikkua nuolinäppäimillä ja valita Enterillä',
    '44 nya arter, totalt 120: bland annat karljohanssvamp, stenmurkla, hjortron, linnea, mårdhund, hermelin, gråsäl, sorgmantel, aurorafjäril, havsörn, lax, gös och siklöja. I menyerna och bland svarsalternativen kan du flytta med piltangenterna och välja med Enter',
    '44 new species, 120 in all, including porcini, false morel, cloudberry, twinflower, raccoon dog, stoat, grey seal, Camberwell beauty, orange tip, white-tailed eagle, salmon, zander and vendace. Move through menus and answer options with the arrow keys, and choose with Enter',
  ],
  [
    '1.7.1',
    'Oikean vastauksen jälkeen vaihtoehdot katoavat ja selitys näkyy kuvan alla, ja kuuluu vain lajin oma ääni. Kaikki äänitteet ovat nyt yhtä voimakkaita ja noin 12 sekunnin mittaisia. Tietoja-osio kertoo pelin tarkoituksen. Koodi on jaettu selkeisiin tiedostoihin, mikä helpottaa uusien lajien ja maiden lisäämistä',
    'Efter ett rätt svar försvinner alternativen och förklaringen visas under bilden, och bara artens eget läte hörs. Alla inspelningar är nu lika starka och cirka 12 sekunder långa. Avsnittet Om spelet berättar vad spelet är till för. Koden är uppdelad i tydliga filer, vilket gör det lättare att lägga till arter och länder',
    'After a correct answer the options disappear, the explanation appears under the picture, and only the species\' own sound plays. All recordings now play at the same volume and are about 12 seconds long. The About section explains what the game is for. The code is split into clear files, which makes it easier to add species and countries',
  ],
  [
    '1.7.0',
    '20 uutta lajia: muun muassa kurki, käki, korppi, liito-orava, ahma, kyy ja hauki. Uudet ryhmät: matelijat ja sammakkoeläimet sekä kalat. 11 uutta oikeaa äänitettä. Selkeämpi aloitusnäkymä. Jokaisella kielellä oma osoite (/fi/, /sv/, /en/), ja fontit ladataan pelin omalta palvelimelta',
    '20 nya arter, bland annat trana, gök, korp, flygekorre, järv, huggorm och gädda. Nya grupper: kräldjur och groddjur samt fiskar. 11 nya riktiga inspelningar. Tydligare startvy. Varje språk har en egen adress (/fi/, /sv/, /en/), och typsnitten laddas från spelets egen server',
    '20 new species, including the common crane, cuckoo, raven, flying squirrel, wolverine, adder and pike. New groups: reptiles and amphibians, and fish. 11 new real recordings. A cleaner start screen. Each language has its own address (/fi/, /sv/, /en/), and the fonts are served with the game',
  ],
  [
    '1.6.0',
    'Oikeat valokuvat kaikista lajeista, äänet toimivat aina (synteettinen ääni, jos äänite puuttuu), parempi käyttö puhelimella, versionumero näkyvissä',
    'Riktiga foton av alla arter, ljudet fungerar alltid (syntetiskt läte om inspelningen saknas), bättre på mobilen, versionsnummer synligt',
    'Real photos of every species, sound always works (synthesised if a recording is missing), better on phones, version number shown',
  ],
  [
    '1.5.0',
    'Uusi nimi LibreWild (ennen Luontovisa). Kaksi uutta pelimuotoa: tunnista eläin latinankielisestä nimestä tai äänestä. Pelimuoto valitaan maan jälkeen omassa näkymässään',
    'Nytt namn LibreWild (tidigare Luontovisa). Två nya spellägen: känn igen djuret på det latinska namnet eller på lätet. Spelläget väljs efter landet i en egen vy',
    'New name LibreWild (formerly Luontovisa). Two new game modes: identify the animal from its Latin name or from its sound. The game mode is chosen on its own screen after the country',
  ],
  [
    '1.4.0',
    'Rauhallinen aloitus: kieli lipusta (suomi, ruotsi, englanti), sitten maa tai kaikki maat, ja peli alkaa',
    'Lugn start: välj språk med flagga (finska, svenska, engelska), sedan land eller alla länder, och spelet börjar',
    'Calm start: pick a language by flag (Finnish, Swedish, English), then a country or all countries, and the game begins',
  ],
  [
    '1.3.0',
    'Väärän vastauksen jälkeen saa yrittää uudelleen, oikeasta vastauksesta kuuluu lajin ääni, oikeat äänitteet',
    'Nytt försök efter fel svar, artens läte vid rätt svar, riktiga inspelningar',
    'Try again after a wrong answer, species sound on a correct answer, real recordings',
  ],
  [
    '1.2.0',
    'Aloitusnäyttö ja tietokannan tilastot',
    'Startskärm och statistik',
    'Start screen and database statistics',
  ],
  [
    '1.1.0',
    'Neljä vaihtoehtoa ja lajien äänet',
    'Fyra alternativ och artläten',
    'Four options and species sounds',
  ],
  [
    '1.0.0',
    'Ensimmäinen versio: Suomen luonto, 56 lajia',
    'Första versionen: Finlands natur, 56 arter',
    'First version: nature of Finland, 56 species',
  ],
];
