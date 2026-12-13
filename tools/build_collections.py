"""Builds Version C's collection pages from index.html, so the header, menu, search and footer stay identical.

Run from the repo root:  python3 tools/build_collections.py
The pieces and collections come from tools/catalogue.py (the same list Version A uses; only its data is read here).
It also points the home page's collection links at the collection pages.

The page follows Harry Winston's collection page in Maison de La Reine's own style:
the collection's photograph and name, then the creations three to a row inside the page margins,
with real room between them, one worn photograph breaking the grid, the story, and the house around it.
"""
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from catalogue import COLLECTIONS, CREATIONS, CAT_ORDER, e  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
NAMES = {c['name']: c['slug'] for c in COLLECTIONS}


def page_of(slug):
    return f'collection-{slug}.html'


def link_collections(src):
    """Every link that names one collection opens that collection's page."""
    def fix(m):
        opening, target, inner = m.group(1), m.group(2), m.group(3)
        text = re.sub(r'<[^>]+>', ' ', inner)
        for name, slug in NAMES.items():
            if name in text or f'alt="{name} collection"' in inner:
                return opening.replace(f'href="{target}"', f'href="{page_of(slug)}"') + inner + '</a>'
        return m.group(0)
    return re.sub(r'(<a\b[^>]*?\shref="(#collections|#creations)"[^>]*>)(.*?)</a>', fix, src, flags=re.S)


def shell(src):
    """Header, menu and footer from the home page, with in-page links sent back to the home page."""
    head, rest = src.split('<main id="main">', 1)
    _, foot = rest.split('</main>', 1)
    # no hidden start states on these pages: nothing waits for a script to be seen
    i = head.index('<script>document.documentElement')
    head = head[:i] + head[head.index('</script>', i) + 10:]
    head = head.replace('<link rel="stylesheet" href="css/search.css">', '<link rel="stylesheet" href="css/search.css">\n<link rel="stylesheet" href="css/collection.css">')
    head = re.sub(r'<meta name="claude:search"[^>]*>\n', '', head)

    def fix(chunk):
        chunk = re.sub(r'(<a\b[^>]*?\shref=")#top"', r'\1index.html"', chunk)
        return re.sub(r'(<a\b[^>]*?\shref=")#(?!main")([A-Za-z][^"]*)"', r'\1index.html#\2"', chunk)
    head, foot = fix(head), fix(foot)
    foot = foot.replace('<script src="js/motion.js"></script>', '<script src="js/collection.js"></script>')
    for v in ('gsap', 'ScrollTrigger'):
        foot = foot.replace(f'<script src="js/vendor/{v}.min.js"></script>\n', '')
    return head, foot


def piece(p):
    """One creation: the piece alone on ivory, in the 4:5 frame its photograph was made for;
    then what it is, its name and its materials. A second view, where there is one, comes in on hover."""
    name, key, cat, typ, mat, _, alt = p
    second = f'<img class="pc__img pc__img--2" src="images/{alt}" alt="" loading="lazy">' if alt else ''
    return (f'<li class="cl__i" data-cat="{e(cat)}"><article class="pc{" pc--2" if alt else ""}">'
            f'<div class="pc__f"><img class="pc__img" src="images/png/{key}.png" alt="{e(name)}, {e(typ.lower())}" loading="lazy">{second}</div>'
            f'<div class="pc__c"><p class="pc__k">{e(typ)}</p><h3 class="pc__n">{e(name)}</h3>'
            f'<p class="pc__m">{e(mat[0].upper() + mat[1:])}</p></div></article></li>')


AROUND = [
    ('images/craft-stones.webp', 'A ruby examined under a loupe on green velvet', 'The stones',
     'Every stone is chosen one by one, under the loupe, for its colour, its clarity and its cut.'),
    ('images/craft-precision.webp', 'A setter placing a stone with fine tweezers', 'The making',
     'Each piece is drawn, set and polished by hand in the atelier, so the metal almost disappears.'),
    ('images/service-viewing.webp', 'A necklace presented on a tray in the salon', 'A private viewing',
     'Meet the collection in the salon, with an ambassador beside you and the pieces in your hands.'),
]


def collection_page(c, head, foot):
    pieces = [p for p in CREATIONS if p[5] == c['slug']]
    cats = [k for k in CAT_ORDER if any(p[2] == k for p in pieces)]
    n = len(pieces)
    items = [piece(p) for p in pieces]
    # one worn photograph breaks the grid, as Harry Winston's editorial tile does (two rows tall)
    worn = (f'<li class="cl__e" aria-hidden="true"><figure class="cl__ef"><img src="{c["story_img"]}" alt="" loading="lazy"></figure></li>')
    items.insert(4, worn)
    # the grid's last place: the appointment, so every row is full
    items.append('<li class="cl__a"><p class="eyebrow">By appointment</p><p class="cl__at">Every creation is best met in person.</p>'
                 '<a class="link" href="index.html#services">Request a private viewing</a></li>')
    filters = ''
    if len(cats) > 1:
        filters = ('<div class="cf__b" role="group" aria-label="Show">'
                   '<button type="button" data-f="" aria-pressed="true">All</button>'
                   + ''.join(f'<button type="button" data-f="{e(k)}" aria-pressed="false">{e(k)}</button>' for k in cats)
                   + '</div>')
    k = [x['slug'] for x in COLLECTIONS].index(c['slug'])
    nxt = COLLECTIONS[(k + 1) % len(COLLECTIONS)]
    around = ''.join(
        f'<li class="ca__i"><figure class="ca__f"><img src="{src}" alt="{e(alt)}" loading="lazy"></figure>'
        f'<h3 class="ca__h">{e(h)}</h3><p class="ca__p">{e(t)}</p></li>' for src, alt, h, t in AROUND)

    main = f'''<main id="main" class="cvp">

<section class="cvh" aria-labelledby="cvT">
  <div class="cvh__top">
    <nav class="cvh__crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true"></span><a href="index.html#collections">Collections</a></nav>
    <p class="cvh__no">Collection <span>{k + 1:02d}</span> / {len(COLLECTIONS):02d}</p>
  </div>
  <div class="cvh__in">
    <figure class="cvh__f"><img src="{c['hero']}" alt="The {e(c['name'])} collection" fetchpriority="high" style="object-position:{c['pos']}"></figure>
    <div class="cvh__c">
      <h1 class="cvh__t" id="cvT">{e(c['name'])}</h1>
      <span class="cvh__rule" aria-hidden="true"></span>
      <p class="cvh__p">{e(c['intro'])}</p>
    </div>
  </div>
</section>

<section class="cvg" aria-label="The creations of {e(c['name'])}">
  <div class="cf"><p class="cf__n"><span data-n>{n}</span> creations</p>{filters}</div>
  <ul class="cl">{"".join(items)}</ul>
</section>

<section class="cvs" aria-labelledby="cvsH">
  <p class="eyebrow">The story</p>
  <h2 class="cvs__t" id="cvsH">{e(c['story_t'])}</h2>
  <p class="cvs__p">{e(c['story'])}</p>
  <div class="cvs__acts"><a class="btn btn--wine" href="index.html#services">Request a private viewing</a></div>
</section>

<section class="ca" aria-labelledby="caH">
  <h2 class="ca__t" id="caH">Around the collection</h2>
  <ul class="ca__g">{around}</ul>
</section>

<a class="cvn" href="{page_of(nxt['slug'])}" aria-label="Next collection, {e(nxt['name'])}">
  <img class="cvn__img" src="{nxt['hero']}" alt="" loading="lazy" style="object-position:{nxt['pos']}">
  <span class="cvn__shade" aria-hidden="true"></span>
  <span class="cvn__copy"><span class="cvn__k">Next collection</span><span class="cvn__t">{e(nxt['name'])}</span><span class="cvn__l">Discover</span></span>
</a>

</main>'''
    out = head.replace('<title>Maison de La Reine | High jewellery</title>', f'<title>{e(c["name"])} | Maison de La Reine</title>')
    out = re.sub(r'<title>[^<]*</title>', f'<title>{e(c["name"])} | Maison de La Reine</title>', out, count=1)
    out = re.sub(r'<meta name="description" content="[^"]*">',
                 f'<meta name="description" content="{e(c["name"])}, a high jewellery collection by Maison de La Reine. {e(c["intro"])}">', out)
    return out + main + foot


def main():
    idx = ROOT / 'index.html'
    src = link_collections(idx.read_text())
    idx.write_text(src)
    head, foot = shell(src)
    for c in COLLECTIONS:
        (ROOT / page_of(c['slug'])).write_text(collection_page(c, head, foot))
        print('wrote', page_of(c['slug']))


if __name__ == '__main__':
    main()
