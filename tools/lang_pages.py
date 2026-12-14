"""Generate the language pages fi/, sv/ and en/ from index.html, and refresh the SEO block in index.html.

The site has no build step: the generated pages are committed. Run this after every change to index.html:

    python tools/lang_pages.py          # write the pages
    python tools/lang_pages.py --check  # fail if a page is out of date

Each language page is a copy of index.html with its own <html lang>, title, description, canonical URL,
hreflang links, Open Graph tags and structured data. <base href="../"> makes images, sounds and fonts
resolve from the site root, and data-preset starts the game in that language.
"""
import html
import json
import os
import re
import sys

SITE = "https://librewild.org/"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["fi", "sv", "en"]
META = {
    "x": {
        "lang": "en",
        "title": "LibreWild – Free Nature Quiz: Birds, Fish, Butterflies and Dog Breeds",
        "desc": "Free nature quiz: identify over 300 birds, mammals, fish, butterflies and plants, and 49 dog breeds, by photo and sound. No ads, no sign-up.",
    },
    "fi": {
        "lang": "fi",
        "title": "LibreWild – ilmainen luontopeli: linnut, kalat, perhoset ja koirarodut",
        "desc": "Ilmainen luontovisa: tunnista yli 300 lintua, nisäkästä, kalaa, perhosta ja kasvia sekä 49 koirarotua kuvasta ja äänestä. Ei mainoksia, ei rekisteröitymistä.",
    },
    "sv": {
        "lang": "sv",
        "title": "LibreWild – gratis naturspel: fåglar, fiskar, fjärilar och hundraser",
        "desc": "Gratis naturquiz: känn igen över 300 fåglar, däggdjur, fiskar, fjärilar och växter och 49 hundraser på bild och läte. Inga annonser, ingen registrering.",
    },
    "en": {
        "lang": "en",
        "title": "LibreWild – Free Nature Quiz: Birds, Fish, Butterflies and Dog Breeds",
        "desc": "Free nature quiz: identify over 300 birds, mammals, fish, butterflies and plants, and 49 dog breeds, by photo and sound. No ads, no sign-up.",
    },
}

# Static intro under the game, in the page's own language: crawlers read it without running the scripts,
# and game.js shows it on the start screens only. The author is named in the text, not in a heading.
INTRO = {
    "fi": ("Ilmainen luontopeli koko perheelle", [
        "LibreWild on ilmainen luontovisa, jota pelataan suoraan selaimessa puhelimella, tabletilla tai "
        "tietokoneella. Tunnista yli 300 lintua, nisäkästä, kalaa, perhosta ja muuta hyönteistä, matelijaa, "
        "kasvia ja sientä Suomesta, Ruotsista, Norjasta, Yhdysvalloista ja Australiasta sekä 49 koirarotua: valokuvasta, "
        "tieteellisestä nimestä tai oikeasta äänitteestä.",
        "Peli opettaa luonnon monimuotoisuutta, auttaa tunnistamaan lajit luonnossa liikkuessa ja oppimaan "
        "arvostamaan luontoa. Se sopii koko perheelle ja kouluopetukseen.",
        "Täysin ilmainen: ei mainoksia, ei rekisteröitymistä eikä maksuja. Pelin on tehnyt JP Hakoluoto, "
        "ja se julkaistaan myöhemmin avoimena lähdekoodina (GPLv3).",
    ]),
    "sv": ("Ett gratis naturspel för hela familjen", [
        "LibreWild är ett gratis naturquiz som spelas direkt i webbläsaren på mobil, surfplatta eller dator. "
        "Känn igen över 300 fåglar, däggdjur, fiskar, fjärilar och andra insekter, kräldjur, växter och svampar från Finland, "
        "Sverige, Norge, USA och Australien, och 49 hundraser: på foto, vetenskapligt namn eller en riktig "
        "inspelning.",
        "Spelet lär ut naturens mångfald, hjälper dig att känna igen arterna ute i naturen och att lära dig "
        "uppskatta naturen. Det passar hela familjen och skolan.",
        "Helt gratis: inga annonser, ingen registrering och inga avgifter. Spelet har gjorts av JP Hakoluoto "
        "och kommer senare att publiceras som öppen källkod (GPLv3).",
    ]),
    "en": ("A free nature game for the whole family", [
        "LibreWild is a free nature quiz that you play right in your browser, on a phone, tablet or computer. "
        "Identify over 300 birds, mammals, fish, butterflies and other insects, reptiles, plants and fungi from Finland, Sweden, "
        "Norway, the United States and Australia, and 49 dog breeds: by photo, scientific name or a real "
        "recording.",
        "The game teaches the diversity of nature, helps you recognise species when you are out in nature, "
        "and helps you learn to value nature. It suits the whole family and schools.",
        "Completely free: no ads, no sign-up and no fees. The game is made by JP Hakoluoto, "
        "and it will later be released as open source (GPLv3).",
    ]),
}
INTRO["x"] = INTRO["en"]
KEYWORDS = {
    "fi": "luontopeli, luontovisa, lajintunnistus, lintupeli, linnut, eläimet, kalat, perhoset, kasvit, koirarodut, koirarotuvisa, ilmainen peli, opetuspeli",
    "sv": "naturspel, naturquiz, artkännedom, fågelspel, fåglar, djur, fiskar, fjärilar, växter, hundraser, hundrasquiz, gratis spel, lärospel",
    "en": "nature game, nature quiz, species identification, bird quiz, birds, animals, fish, butterflies, plants, dog breeds, dog breed quiz, free game, educational game",
}
KEYWORDS["x"] = KEYWORDS["en"]
OG_LOCALE = {"fi": "fi_FI", "sv": "sv_SE", "en": "en_GB"}
START, END = "<!--SEO-->", "<!--/SEO-->"
ISTART, IEND = "<!--INTRO-->", "<!--/INTRO-->"
AUTHOR = {"@type": "Person", "name": "JP Hakoluoto"}


def url_of(key):
    return SITE if key == "x" else f"{SITE}{key}/"


def seo_block(key):
    m = META[key]
    e = lambda s: html.escape(s, quote=True)
    alt = "".join(f'\n<link rel="alternate" hreflang="{l}" href="{url_of(l)}">' for l in LANGS)
    alt += f'\n<link rel="alternate" hreflang="x-default" href="{SITE}">'
    ld = {
        "@context": "https://schema.org",
        "@type": ["WebApplication", "LearningResource"],
        "name": "LibreWild",
        "url": url_of(key),
        "description": m["desc"],
        "inLanguage": m["lang"] if key != "x" else LANGS,
        "applicationCategory": "EducationalApplication",
        "genre": "Nature quiz",
        "operatingSystem": "Any (web browser)",
        "isAccessibleForFree": True,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},
        "learningResourceType": "Game",
        "educationalUse": "Species identification",
        "teaches": ["Recognising species in nature", "Biodiversity", "Valuing nature"],
        "audience": {"@type": "Audience", "audienceType": "Families, schools"},
        "isFamilyFriendly": True,
        "keywords": KEYWORDS[key],
        "featureList": ["Free, no ads, no sign-up", "Five countries: Finland, Sweden, Norway, United States, Australia",
                        "Over 300 species: birds, mammals, fish, butterflies and other insects, reptiles, plants and fungi", "49 dog breeds", "Quiz by photo, scientific name or sound",
                        "Finnish, Swedish and English"],
        "author": AUTHOR,
        "creator": AUTHOR,
        "copyrightHolder": AUTHOR,
        "copyrightYear": 2026,
        "license": "https://www.gnu.org/licenses/gpl-3.0.html",
        "image": SITE + "og.png",
    }
    base = '\n<base href="../">' if key != "x" else ""
    og_alt = "".join(f'\n<meta property="og:locale:alternate" content="{OG_LOCALE[l]}">' for l in LANGS if l != key)
    return (f"{START}{base}\n<title>{e(m['title'])}</title>"
            f'\n<meta name="description" content="{e(m["desc"])}">'
            f'\n<meta name="author" content="JP Hakoluoto">'
            f'\n<meta name="keywords" content="{e(KEYWORDS[key])}">'
            f'\n<meta name="robots" content="index, follow, max-image-preview:large">'
            f'\n<link rel="canonical" href="{url_of(key)}">{alt}'
            f'\n<meta property="og:type" content="website">'
            f'\n<meta property="og:site_name" content="LibreWild">'
            f'\n<meta property="og:title" content="{e(m["title"])}">'
            f'\n<meta property="og:description" content="{e(m["desc"])}">'
            f'\n<meta property="og:url" content="{url_of(key)}">'
            f'\n<meta property="og:image" content="{SITE}og.png">'
            f'\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">'
            f'\n<meta property="og:image:alt" content="{e(m["title"])}">'
            f'\n<meta property="og:locale" content="{OG_LOCALE.get(key, "en_GB")}">{og_alt if key != "x" else ""}'
            f'\n<meta name="twitter:card" content="summary_large_image">'
            f'\n<meta name="twitter:title" content="{e(m["title"])}">'
            f'\n<meta name="twitter:description" content="{e(m["desc"])}">'
            f'\n<meta name="twitter:image" content="{SITE}og.png">'
            f'\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n{END}')


def intro_block(key):
    head, paras = INTRO[key]
    e = html.escape
    return f"{ISTART}\n <h2>{e(head)}</h2>\n" + "".join(f" <p>{e(p)}</p>\n" for p in paras) + f" {IEND}"


def page(src, key):
    out = re.sub(re.escape(START) + r".*?" + re.escape(END), lambda _: seo_block(key), src, count=1, flags=re.S)
    out = re.sub(re.escape(ISTART) + r".*?" + re.escape(IEND), lambda _: intro_block(key), out, count=1, flags=re.S)
    tag = f'<html lang="{META[key]["lang"]}"' + (f' data-preset="{key}"' if key != "x" else "") + ">"
    return re.sub(r"<html[^>]*>", tag, out, count=1)


def main():
    check = "--check" in sys.argv
    path = os.path.join(ROOT, "index.html")
    src = open(path, encoding="utf-8").read()
    if START not in src:
        sys.exit("index.html has no " + START + " block")
    want = {"index.html": page(src, "x")}
    for l in LANGS:
        want[f"{l}/index.html"] = page(want["index.html"], l)
    stale = []
    for rel, text in want.items():
        p = os.path.join(ROOT, rel)
        cur = open(p, encoding="utf-8").read() if os.path.exists(p) else None
        if cur != text:
            stale.append(rel)
            if not check:
                os.makedirs(os.path.dirname(p) or ".", exist_ok=True)
                open(p, "w", encoding="utf-8", newline="").write(text)
    if check and stale:
        sys.exit("Out of date: " + ", ".join(stale) + ". Run: python tools/lang_pages.py")
    print(("Out of date: " if check else "Wrote: ") + (", ".join(stale) or "nothing, all up to date"))


main()
