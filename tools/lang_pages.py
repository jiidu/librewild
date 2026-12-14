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
        "title": "LibreWild – A Free Nature Quiz Game",
        "desc": "A free nature quiz for the whole family and for schools. Learn to recognise the birds, mammals, "
                "plants and insects you meet in nature, by photo, scientific name and sound. No ads.",
    },
    "fi": {
        "lang": "fi",
        "title": "LibreWild – ilmainen luontovisa: tunnista linnut, eläimet ja kasvit",
        "desc": "Ilmainen luontopeli koko perheelle ja kouluille. Opi tunnistamaan luonnossa liikkuessa kohtaamasi "
                "linnut, nisäkkäät, kasvit ja hyönteiset kuvasta, tieteellisestä nimestä ja äänestä. Ei mainoksia.",
    },
    "sv": {
        "lang": "sv",
        "title": "LibreWild – gratis naturquiz: känn igen fåglar, djur och växter",
        "desc": "Ett gratis naturspel för hela familjen och skolan. Lär dig känna igen fåglarna, däggdjuren, växterna "
                "och insekterna du möter ute i naturen, på bild, vetenskapligt namn och läte. Inga annonser.",
    },
    "en": {
        "lang": "en",
        "title": "LibreWild – a free nature quiz: identify birds, animals and plants",
        "desc": "A free nature game for families and schools. Learn to recognise the birds, mammals, plants and "
                "insects you meet in Finnish nature, by photo, scientific name and sound. No ads.",
    },
}
OG_LOCALE = {"fi": "fi_FI", "sv": "sv_FI", "en": "en_GB"}
START, END = "<!--SEO-->", "<!--/SEO-->"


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
        "teaches": ["Recognising species in nature", "Biodiversity"],
        "audience": {"@type": "Audience", "audienceType": "Families, schools"},
        "author": {"@type": "Person", "name": "JP Hakoluoto"},
        "license": "https://www.gnu.org/licenses/gpl-3.0.html",
        "image": SITE + "og.png",
    }
    base = '\n<base href="../">' if key != "x" else ""
    og_alt = "".join(f'\n<meta property="og:locale:alternate" content="{OG_LOCALE[l]}">' for l in LANGS if l != key)
    return (f"{START}{base}\n<title>{e(m['title'])}</title>"
            f'\n<meta name="description" content="{e(m["desc"])}">'
            f'\n<link rel="canonical" href="{url_of(key)}">{alt}'
            f'\n<meta property="og:type" content="website">'
            f'\n<meta property="og:site_name" content="LibreWild">'
            f'\n<meta property="og:title" content="{e(m["title"])}">'
            f'\n<meta property="og:description" content="{e(m["desc"])}">'
            f'\n<meta property="og:url" content="{url_of(key)}">'
            f'\n<meta property="og:image" content="{SITE}og.png">'
            f'\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">'
            f'\n<meta property="og:image:alt" content="LibreWild – A Free Nature Quiz Game">'
            f'\n<meta property="og:locale" content="{OG_LOCALE.get(key, "en_GB")}">{og_alt if key != "x" else ""}'
            f'\n<meta name="twitter:card" content="summary_large_image">'
            f'\n<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>\n{END}')


def page(src, key):
    out = re.sub(re.escape(START) + r".*?" + re.escape(END), lambda _: seo_block(key), src, count=1, flags=re.S)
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
