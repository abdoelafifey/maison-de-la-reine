"""The shared catalogue of collections and pieces, copied from Version A (branch home-v4a, tools/build_pages.py).
Version C reads only its data (COLLECTIONS, CREATIONS, CAT_ORDER) through tools/build_collections.py; its page builders are not used here.

Original note: builds Version A's inner pages from index.html, so the header, menu, search and footer stay identical.

Run from the repo root:  python3 tools/build_pages.py
It also points the home page's collection links at the collection pages.
"""
import html
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from pieces_text import DESC  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent

COLLECTIONS = [
    dict(slug='her-jewellery', name='Her Jewellery',
         intro='The language of her identity, composed with balance and intention.',
         text='Creations that speak softly together, or stand alone.',
         hero='images/col-her-jewellery.webp', pos='50% 42%',
         story_t='Pieces that speak softly together.',
         story='Her Jewellery is made to be lived in. Each creation can be worn alone, or gathered with the others into one quiet signature that is hers alone.',
         story_img='images/worn/ruby-drop.webp', story_alt='The Ruby Drop earring, worn', story_pos='50% 40%'),
    dict(slug='her-symbols', name='Her Symbols',
         intro='Forms that carry meaning, chosen for what they say to the one who wears them.',
         text='Each symbol is drawn in gold and stone, for the one who wears it.',
         hero='images/col-her-symbols.webp', pos='50% 34%',
         story_t='Every symbol is drawn in gold and stone.',
         story='The laurel, the crown and the open fan return through the collection, each one chosen for what it means to the woman who wears it.',
         story_img='images/worn/fan-drops.webp', story_alt='The Fan Drops earring, worn', story_pos='50% 40%'),
    dict(slug='her-crown', name='Her Crown',
         intro='Presence, made visible. Creations that shape how she stands in the world.',
         text='From the collar to the earring, each creation is made to be noticed without being loud.',
         hero='images/col-her-crown.webp', pos='50% 50%',
         story_t='Made to be noticed, never loud.',
         story='Tiaras and diadems in gold, pearls and precious stones, drawn to sit lightly and to hold their line from the first glance to the last.',
         story_img='images/worn/regent-tiara.webp', story_alt='The Regent Tiara, worn', story_pos='50% 30%'),
    dict(slug='her-power-stones', name='Her Power Stones',
         intro='Stones selected for clarity, symbolism and permanence.',
         text='Each stone is chosen one by one and set so that it is the first thing you see.',
         hero='images/col-her-power-stones.webp', pos='50% 56%',
         story_t='The stone is the first thing you see.',
         story='Sapphires, emeralds and rubies, chosen one by one for their colour and clarity, then set so that nothing stands between the eye and the stone.',
         story_img='images/worn/sovereign-ring.webp', story_alt='The Sovereign Ring, worn', story_pos='50% 50%'),
    dict(slug='her-legacy', name='Her Legacy',
         intro='Creations conceived to endure across chapters and generations.',
         text='Each one is conceived with its own chapter in mind, and made to stay beautiful long after it is first worn.',
         hero='images/col-her-legacy.webp', pos='50% 48%',
         story_t='Made to stay beautiful long after it is first worn.',
         story='Rubies and emeralds set in gold to be worn on a first evening, and kept for the day they are passed on.',
         story_img='images/worn/ruby-cuff.webp', story_alt='The Ruby Cuff, worn', story_pos='50% 50%'),
]

# name, image key, filter category, type shown on the card, materials, collection, second view
CREATIONS = [
    ('The Ruby Drop', 'ruby-drop', 'Earrings', 'Earrings', 'yellow gold, rubies and diamonds', 'her-jewellery', 'png/ruby-drop-2.png'),
    ('The Emerald Pendant', 'emerald-pendant', 'Necklaces', 'Pendant', 'yellow gold, emerald and diamond', 'her-jewellery', 'png/emerald-pendant-2.png'),
    ('The Fan Drops', 'fan-drops', 'Earrings', 'Earrings', 'yellow gold, pink sapphires, diamonds and pearls', 'her-symbols', 'png/fan-drops-2.png'),
    ('The Laurel Collar', 'necklace-laurel-collar', 'Necklaces', 'Necklace', 'yellow gold and diamonds', 'her-symbols', None),
    ('The Laurel Bangle', 'bracelet-laurel-bangle', 'Bracelets', 'Bracelet', 'yellow gold and diamonds', 'her-symbols', None),
    ('The Laurel Brooch', 'laurel-brooch', 'Brooches', 'Brooch', 'yellow gold and diamonds', 'her-symbols', 'png/laurel-brooch-2.png'),
    ('The Regent Tiara', 'regent-tiara', 'Tiaras', 'Tiara', 'yellow gold, ruby, diamonds and pearls', 'her-crown', 'png/regent-tiara-2.png'),
    ('The Emerald Diadem', 'tiara-emerald-diadem', 'Tiaras', 'Tiara', 'yellow gold, emeralds and diamonds', 'her-crown', None),
    ('The Pearl Fringe', 'tiara-pearl-fringe', 'Tiaras', 'Tiara', 'yellow gold, pearls and diamonds', 'her-crown', None),
    ('The Sovereign Ring', 'sovereign-ring', 'Rings', 'Ring', 'yellow gold, sapphire and diamonds', 'her-power-stones', 'png/sovereign-ring-2.png'),
    ('The Emerald Ring', 'emerald-ring', 'Rings', 'Ring', 'yellow gold, emerald and diamonds', 'her-power-stones', 'png/emerald-ring-2.png'),
    ('The Ruby Bombé', 'ring-ruby-bombe', 'Rings', 'Ring', 'yellow gold, rubies and diamonds', 'her-power-stones', None),
    ('The Sapphire Clusters', 'earrings-sapphire-clusters', 'Earrings', 'Earrings', 'yellow gold, sapphires and diamonds', 'her-power-stones', None),
    ('The Ruby Rivière', 'necklace-ruby-riviere', 'Necklaces', 'Necklace', 'yellow gold, rubies and diamonds', 'her-legacy', None),
    ('The Ruby Cuff', 'ruby-cuff', 'Bracelets', 'Bracelet', 'yellow gold, rubies and diamonds', 'her-legacy', 'png/ruby-cuff-2.png'),
    ('The Emerald Line', 'bracelet-emerald-line', 'Bracelets', 'Bracelet', 'yellow gold, emeralds and diamonds', 'her-legacy', None),
    ('The Ruby Halo Studs', 'earrings-ruby-halo', 'Earrings', 'Earrings', 'yellow gold, rubies and diamonds', 'her-jewellery', None),
    ('The Ruby Lariat', 'necklace-ruby-lariat', 'Necklaces', 'Necklace', 'yellow gold, rubies and diamonds', 'her-jewellery', None),
    ('The Ruby Signet', 'ring-ruby-signet', 'Rings', 'Ring', 'yellow gold and ruby', 'her-jewellery', None),
    ('The Gold Link', 'bracelet-gold-link', 'Bracelets', 'Bracelet', 'yellow gold', 'her-jewellery', None),
    ('The Emerald Hoops', 'earrings-emerald-hoops', 'Earrings', 'Earrings', 'yellow gold and emeralds', 'her-jewellery', None),
    ('The Pearl Pendant', 'pendant-pearl-drop', 'Necklaces', 'Pendant', 'yellow gold, pearl and diamonds', 'her-jewellery', None),
    ('The Eternity Band', 'ring-diamond-eternity', 'Rings', 'Ring', 'yellow gold and diamonds', 'her-jewellery', None),
    ('The Ruby Charm Bracelet', 'bracelet-ruby-charm', 'Bracelets', 'Bracelet', 'yellow gold, ruby and diamonds', 'her-jewellery', None),
    ('The Fan Pendant', 'pendant-fan', 'Necklaces', 'Pendant', 'yellow gold, pink sapphires and diamonds', 'her-symbols', None),
    ('The Fan Ring', 'ring-fan', 'Rings', 'Ring', 'yellow gold, pink sapphire and diamonds', 'her-symbols', None),
    ('The Laurel Drops', 'earrings-laurel-drops', 'Earrings', 'Earrings', 'yellow gold and diamonds', 'her-symbols', None),
    ('The Crown Brooch', 'brooch-crown', 'Brooches', 'Brooch', 'yellow gold, rubies and diamonds', 'her-symbols', None),
    ('The Laurel Ring', 'ring-laurel', 'Rings', 'Ring', 'yellow gold and diamonds', 'her-symbols', None),
    ('The Fan Studs', 'earrings-fan-studs', 'Earrings', 'Earrings', 'yellow gold, pink sapphires and diamonds', 'her-symbols', None),
    ('The Sapphire Tiara', 'tiara-sapphire', 'Tiaras', 'Tiara', 'yellow gold, sapphire and diamonds', 'her-crown', None),
    ('The Regent Collar', 'necklace-regent-collar', 'Necklaces', 'Necklace', 'yellow gold, rubies, pearls and diamonds', 'her-crown', None),
    ('The Ruby Diadem', 'tiara-ruby-diadem', 'Tiaras', 'Tiara', 'yellow gold, rubies and diamonds', 'her-crown', None),
    ('The Regent Chandeliers', 'earrings-regent-chandeliers', 'Earrings', 'Earrings', 'yellow gold, rubies, pearls and diamonds', 'her-crown', None),
    ('The Laurel Wreath', 'tiara-laurel-wreath', 'Tiaras', 'Tiara', 'yellow gold and diamonds', 'her-crown', None),
    ('The Sunray Tiara', 'tiara-sunray', 'Tiaras', 'Tiara', 'yellow gold, pearls and diamonds', 'her-crown', None),
    ('The Pearl Bandeau', 'headpiece-pearl-bandeau', 'Tiaras', 'Headpiece', 'yellow gold, pearls, ruby and diamonds', 'her-crown', None),
    ('The Ruby Solitaire', 'ring-ruby-solitaire', 'Rings', 'Ring', 'yellow gold and ruby', 'her-power-stones', None),
    ('The Sapphire Pendant', 'pendant-sapphire', 'Necklaces', 'Pendant', 'yellow gold, sapphire and diamonds', 'her-power-stones', None),
    ('The Emerald Drops', 'earrings-emerald-drops', 'Earrings', 'Earrings', 'yellow gold, emeralds and diamonds', 'her-power-stones', None),
    ('The Sapphire Line', 'bracelet-sapphire-line', 'Bracelets', 'Bracelet', 'yellow gold, sapphires and diamonds', 'her-power-stones', None),
    ('The Pink Sapphire Ring', 'ring-pink-sapphire', 'Rings', 'Ring', 'yellow gold, pink sapphire and diamonds', 'her-power-stones', None),
    ('The Emerald Cluster', 'necklace-emerald-cluster', 'Necklaces', 'Necklace', 'yellow gold, emeralds and diamonds', 'her-power-stones', None),
    ('The Emerald Rivière', 'necklace-emerald-riviere', 'Necklaces', 'Necklace', 'yellow gold, emeralds and diamonds', 'her-legacy', None),
    ('The Heirloom Ring', 'ring-heirloom', 'Rings', 'Ring', 'yellow gold and old-cut diamond', 'her-legacy', None),
    ('The Pearl Drops', 'earrings-pearl-drops', 'Earrings', 'Earrings', 'yellow gold, pearls, rubies and diamonds', 'her-legacy', None),
    ('The Heirloom Brooch', 'brooch-heirloom', 'Brooches', 'Brooch', 'yellow gold, diamond and rubies', 'her-legacy', None),
    ('The Pearl Strands', 'necklace-pearl-strands', 'Necklaces', 'Necklace', 'yellow gold, pearls, ruby and diamonds', 'her-legacy', None),
    ('The Emerald Cuff', 'bracelet-emerald-cuff', 'Bracelets', 'Bracelet', 'yellow gold, emeralds and diamonds', 'her-legacy', None),
    ('The Legacy Locket', 'pendant-locket', 'Necklaces', 'Pendant', 'yellow gold, ruby, engraved scrollwork', 'her-legacy', None),
]
CAT_ORDER = ['Necklaces', 'Earrings', 'Rings', 'Bracelets', 'Tiaras', 'Brooches']

e = html.escape
page_of = lambda slug: f'collection-{slug}.html'
prod_of = lambda key: f'product-{key}.html'
by_key = {p[1]: p for p in CREATIONS}
by_name = {c['name']: c for c in COLLECTIONS}


def link_collections(src):
    """Point every collection link on a page at its collection page."""
    names = '|'.join(re.escape(n) for n in by_name)
    # menu pictures: <a class="dwe" href="#collections">...<span class="dwe__t">Her X</span></a>
    src = re.sub(r'<a class="dwe" href="#collections">((?:(?!</a>).)*?<span class="dwe__t">(' + names + r')</span>)',
                 lambda m: f'<a class="dwe" href="{page_of(by_name[m.group(2)]["slug"])}">{m.group(1)}', src)
    # menu text links and footer links
    src = re.sub(r'<a href="#collections"><span>(' + names + r')</span></a>',
                 lambda m: f'<a href="{page_of(by_name[m.group(1)]["slug"])}"><span>{m.group(1)}</span></a>', src)
    src = re.sub(r'<a href="#collections">(' + names + r')</a>',
                 lambda m: f'<a href="{page_of(by_name[m.group(1)]["slug"])}">{m.group(1)}</a>', src)
    # home collection tiles
    src = re.sub(r'<a class="ctile" href="[^"]*">((?:(?!</a>).)*?alt="(' + names + r') collection")',
                 lambda m: f'<a class="ctile" href="{page_of(by_name[m.group(2)]["slug"])}">{m.group(1)}', src)
    return src


def shell(src):
    """Header, menu and footer from the home page, with in-page links sent back to the home page."""
    head, rest = src.split('<main id="main">', 1)
    _, foot = rest.split('</main>', 1)
    # no hidden start states on these pages: nothing waits for a script to be seen
    i = head.index('<script>document.documentElement')
    head = head[:i] + head[head.index('</script>', i) + 10:]
    head = head.replace('<header class="hd" id="hd">', '<header class="hd hd--solid is-solid" id="hd">')
    head = head.replace('<link rel="stylesheet" href="css/refine-a.css">', '<link rel="stylesheet" href="css/refine-a.css">\n<link rel="stylesheet" href="css/collection.css">')
    head = re.sub(r'<meta name="claude:search"[^>]*>\n', '', head)

    def fix(chunk):
        chunk = re.sub(r'(<a\b[^>]*?\shref=")#top"', r'\1index.html"', chunk)
        return re.sub(r'(<a\b[^>]*?\shref=")#(?!main")([A-Za-z][^"]*)"', r'\1index.html#\2"', chunk)
    head, foot = fix(head), fix(foot)
    foot = foot.replace('<script src="js/motion.js"></script>', '<script src="js/collection.js"></script>')
    for v in ('gsap', 'ScrollTrigger'):
        foot = foot.replace(f'<script src="js/vendor/{v}.min.js"></script>\n', '')
    return head, foot


def card(p):
    """The home page's product card: the piece on ivory, its other views behind dots and arrows.
    The whole card opens the piece's page; a card with one view shows no dots and no arrows."""
    name, key, cat, typ, mat, _, alt = p
    views = [f'<div class="card__sl"><img class="card__img" src="images/png/{key}.png" alt="{e(name)}, {e(typ.lower())}" loading="lazy"></div>']
    if alt:
        views.append(f'<div class="card__sl"><img class="card__img card__img--2" src="images/{alt}" alt="{e(name)}, another view" loading="lazy"></div>')
        views.append(f'<div class="card__sl card__sl--ph"><img class="card__ph" src="images/worn/{key}.webp" alt="{e(name)}, worn" loading="lazy"></div>')
    n = len(views)
    ctrl = ''
    if n > 1:
        dots = ''.join(f'<button type="button" aria-label="Image {k + 1} of {n}"{" aria-current=\"true\"" if k == 0 else ""}></button>' for k in range(n))
        ctrl = (f'<button class="card__nav card__nav--prev" type="button" aria-label="Previous image"><svg class="ico" aria-hidden="true"><use href="#l-chev-l"/></svg></button>'
                f'<button class="card__nav card__nav--next" type="button" aria-label="Next image"><svg class="ico" aria-hidden="true"><use href="#l-chev-r"/></svg></button>')
    media = f'<div class="card__media" data-gal><div class="card__track">{"".join(views)}</div>{ctrl}</div>'
    dots_html = f'<div class="card__dots" role="group" aria-label="Images of {e(name)}">{dots}</div>' if n > 1 else ''
    return (f'<li class="cg__i"><article class="card" data-href="{prod_of(key)}">{media}{dots_html}'
            f'<div class="card__text"><h3 class="card__name"><a href="{prod_of(key)}">{e(name)}</a></h3><p class="card__meta">{e(typ)}, {e(mat)}</p></div>'
            f'</article></li>')


def fill(n, cols):
    """How many cells the story picture takes so the last row of the grid is full."""
    r = n % cols
    return cols - r if r else cols


def collection_page(c, head, foot):
    pieces = [p for p in CREATIONS if p[5] == c['slug']]
    nxt = COLLECTIONS[(COLLECTIONS.index(c) + 1) % len(COLLECTIONS)]
    n = len(pieces)
    count = f'{n} {"creation" if n == 1 else "creations"}'
    story = (f'<li class="ce" style="--s4:{fill(n, 4)};--s3:{fill(n, 3)};--s2:{fill(n, 2)}">'
             f'<img class="ce__img" src="{c["hero"]}" alt="" loading="lazy" style="object-position:{c["pos"]}">'
             f'<span class="ce__shade" aria-hidden="true"></span>'
             f'<span class="ce__copy"><span class="ce__k">{e(c["name"])}</span><span class="ce__t">{e(c["story_t"])}</span></span></li>')

    main = f'''<main id="main" class="cp">

<header class="ch" aria-labelledby="chT">
  <nav class="ch__crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true"></span><a href="index.html#collections">Collections</a></nav>
  <h1 class="ch__t" id="chT">{e(c['name'])}</h1>
  <p class="ch__sub">{e(c['intro'])}</p>
  <p class="ch__n">{count}</p>
</header>

<section class="cc" id="creations" aria-label="The creations of {e(c['name'])}">
  <ul class="cg">{"".join(card(p) for p in pieces)}{story}</ul>
</section>

<section class="cx" aria-labelledby="cxH">
  <p class="eyebrow">The House of {e(c['name'])}</p>
  <h2 class="cx__t" id="cxH">{e(c['text'])}</h2>
  <p class="cx__p">{e(c['story'])}</p>
  <div class="cx__links"><a class="link" href="index.html#services">Request a private viewing</a><a class="link link--quiet" href="index.html#ft">Write to an ambassador</a></div>
</section>

<a class="cn" href="{page_of(nxt['slug'])}" aria-label="Next collection, {e(nxt['name'])}">
  <img class="cn__img" src="{nxt['hero']}" alt="" loading="lazy" style="object-position:{nxt['pos']}">
  <span class="cn__shade" aria-hidden="true"></span>
  <span class="cn__copy"><span class="cn__k">Next collection</span><span class="cn__t">{e(nxt['name'])}</span><span class="cn__l">Discover</span></span>
</a>

</main>'''
    out = head.replace('<title>Maison de La Reine | High jewellery</title>', f'<title>{e(c["name"])} | Maison de La Reine</title>')
    out = re.sub(r'<meta name="description" content="[^"]*">',
                 f'<meta name="description" content="{e(c["name"])}, a collection by Maison de La Reine. {e(c["intro"])} Seen by appointment.">', out)
    return out + main + foot


def link_products(src):
    """Point the home page's product cards, and the menu's product pictures, at the product pages."""
    # menu pictures: <a class="dwc" href="#creations">...images/png/KEY.png
    src = re.sub(r'<a class="dwc" href="[^"]*">((?:(?!</a>).)*?images/png/([a-z0-9-]+)\.png)',
                 lambda m: f'<a class="dwc" href="{prod_of(m.group(2))}">{m.group(1)}' if m.group(2) in by_key else m.group(0), src)

    def home_card(m):
        art = m.group(0)
        k = re.search(r'images/png/([a-z0-9-]+)\.png', art)
        if not k or k.group(1) not in by_key:
            return art
        href = prod_of(k.group(1))
        art = re.sub(r'^<article class="card"(?: data-href="[^"]*")?>', f'<article class="card" data-href="{href}">', art)
        art = re.sub(r'<h3 class="card__name">(?:<a href="[^"]*">)?(.*?)(?:</a>)?</h3>',
                     lambda h: f'<h3 class="card__name"><a href="{href}">{h.group(1)}</a></h3>', art)
        return art
    return re.sub(r'<article class="card"[^>]*>.*?</article>', home_card, src, flags=re.S)


def specs(p):
    """Metal and stones, from the card's materials line."""
    mat = p[4]
    if ', ' in mat:
        metal, rest = mat.split(', ', 1)
    elif ' and ' in mat:
        metal, rest = mat.split(' and ', 1)
    else:
        metal, rest = mat, ''
    rows = [('Metal', metal[0].upper() + metal[1:])]
    finish = ''
    if 'engraved' in rest:
        rest, finish = [x.strip() for x in rest.split(',', 1)]
    if rest:
        rows.append(('Stones', rest[0].upper() + rest[1:]))
    if finish:
        rows.append(('Finish', finish[0].upper() + finish[1:]))
    return rows


def views_of(p):
    """Every picture of a piece: (src, alt, kind, enlarged src)."""
    name, key, _, typ, _, _, alt = p
    big = f'images/product-{key}.webp'
    out = [(f'images/png/{key}.png', f'{name}, {typ.lower()}', 'cut', big if (ROOT / big).exists() else f'images/png/{key}.png')]
    if alt:
        out.append((f'images/{alt}', f'{name}, another view', 'cut', f'images/{alt}'))
    if (ROOT / f'images/worn/{key}.webp').exists():
        out.append((f'images/worn/{key}.webp', f'{name}, worn', 'photo', f'images/worn/{key}.webp'))
    return out


# a few words on the stone that leads each creation (draft wording, for the client to confirm)
STONES = [
    ('pink sapphire', 'The pink sapphire',
     'A sapphire takes its pink from a trace of chromium. The Maison looks for a tone that stays soft and clear in daylight and by candlelight alike.'),
    ('sapphire', 'The sapphire',
     'After the diamond, the sapphire is the hardest of the precious stones, which makes it a stone to be worn. Each one is chosen for a blue that stays deep in every light.'),
    ('rub', 'The ruby',
     'The red of a ruby comes from a trace of chromium in the stone. Each one is chosen for the depth of its colour and the light it holds, then set so that nothing stands between the eye and the stone.'),
    ('emerald', 'The emerald',
     'An emerald is rarely without its small inclusions, which gem experts call its garden. Each one is chosen for a green that stays deep and alive, from morning light to evening.'),
    ('pearl', 'The pearl',
     'Every pearl is matched by hand for its lustre, its roundness and the soft colour that lies beneath its surface.'),
    ('diamond', 'The diamond',
     'A diamond is chosen first for its cut, which decides how much light it gives back, then for its clarity and colour, so that it shines from every angle.'),
    ('gold', 'The gold',
     'The gold is shaped and polished by hand until every surface holds the light evenly, with no line out of place.'),
]


def stone_of(mat):
    for k, t, txt in STONES:
        if k in mat:
            return t, txt
    return STONES[-1][1], STONES[-1][2]


MAKING = [
    ('images/craft-stones.webp', 'A ruby examined under a loupe on green velvet', 'The stone',
     'Every stone is chosen one by one, under the loupe, for its colour, its clarity and its cut.'),
    ('images/craft-precision.webp', 'A setter placing a stone with fine tweezers', 'The setting',
     'Each stone is set by hand, so the metal holds it closely and almost disappears.'),
    ('images/craft-balance.webp', 'A finished ring polished with a soft cloth', 'The finish',
     'The piece is polished and checked from every angle before it reaches the salon.'),
]


def product_page(p, head, foot):
    name, key, cat, typ, mat, slug, _ = p
    col = next(c for c in COLLECTIONS if c['slug'] == slug)
    vs = views_of(p)
    n = len(vs)
    slides = ''.join(
        f'<li class="ps__v ps__v--{kind}" id="pv{i}"><button class="pd__zoom" type="button" data-i="{i}" data-full="{full}" '
        f'aria-label="Enlarge image {i + 1} of {n}"><img src="{src}" alt="{e(alt)}"{" loading=\"lazy\"" if i else " fetchpriority=\"high\""}></button></li>'
        for i, (src, alt, kind, full) in enumerate(vs))
    thumbs = ''
    count = ''
    if n > 1:
        thumbs = '<ol class="ps__th" aria-label="Choose an image">' + ''.join(
            f'<li><button class="ps__tb ps__tb--{kind}" type="button" data-go="{i}" aria-label="Show image {i + 1} of {n}"'
            f'{" aria-current=\"true\"" if i == 0 else ""}><img src="{src}" alt="" loading="lazy"></button></li>'
            for i, (src, _, kind, _) in enumerate(vs)) + '</ol>'
        count = f'<p class="ps__count" aria-hidden="true"><span data-cur>1</span><span class="ps__sep"></span>{n}</p>'
    rows = [('Reference', 'To be supplied')] + specs(p) + [('Collection', col['name']), ('Category', cat)]
    dl = ''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in rows)
    st_t, st_p = stone_of(mat)
    same = [x for x in CREATIONS if x[5] == slug]
    i = same.index(p)
    related = [same[(i + k) % len(same)] for k in range(1, 4)]
    worn = (ROOT / f'images/worn/{key}.webp').exists()
    if worn:
        ed_img, ed_alt, ed_pos, ed_k = f'images/worn/{key}.webp', f'{name}, worn', '50% 40%', f'{name}, worn'
    else:
        ed_img, ed_alt, ed_pos, ed_k = col['hero'], f'The {col["name"]} collection', col['pos'], col['name']
    making = ''.join(
        f'<li class="pm__i"><figure class="pm__f"><img src="{src}" alt="{e(alt)}" loading="lazy"></figure>'
        f'<h3 class="pm__h">{e(h)}</h3><p class="pm__p">{e(t)}</p></li>' for src, alt, h, t in MAKING)
    plus = '<span class="pd__pm" aria-hidden="true"></span>'
    appt = f'index.html#services'

    main = f'''<main id="main" class="pp">

<section class="ps" aria-labelledby="pdT">
  <div class="ps__in">
    <div class="ps__gal{' ps__gal--one' if n == 1 else ''}">
      {thumbs}
      <div class="ps__stage">
        <ul class="ps__views" id="pdViews" aria-label="Images of {e(name)}">{slides}</ul>
        {count}
      </div>
    </div>
    <div class="ps__info">
      <a class="ps__col" href="{page_of(slug)}">{e(col['name'])}</a>
      <h1 class="ps__t" id="pdT">{e(name)}</h1>
      <span class="ps__rule" aria-hidden="true"></span>
      <p class="ps__m">{e(typ)}<span aria-hidden="true"></span>{e(mat[0].upper() + mat[1:])}</p>
      <p class="ps__d">{e(DESC[key])}</p>
      <p class="ps__ref">Reference <span>To be supplied</span></p>
      <div class="ps__acts" id="pdActs">
        <a class="btn btn--wine ps__cta" href="{appt}">Request a private viewing</a>
        <a class="btn btn--outline ps__cta" href="index.html#ft">Ask an ambassador</a>
      </div>
      <details class="ps__note"><summary>Price and availability{plus}</summary><p>Prices are shared in person, at your private viewing or by an ambassador. As every stone is unique, weights and shades may vary slightly from one piece to another.</p></details>
    </div>
  </div>
</section>

<section class="pdx" aria-labelledby="pdxH">
  <div class="pdx__a">
    <p class="eyebrow">The details</p>
    <h2 class="pdx__t" id="pdxH">{e(name)}</h2>
    <dl class="pdx__dl">{dl}</dl>
  </div>
  <div class="pdx__b">
    <p class="eyebrow">{e(st_t)}</p>
    <p class="pdx__s">{e(st_p)}</p>
  </div>
</section>

<section class="ped" aria-label="{e(ed_k)}">
  <figure class="ped__f"><img src="{ed_img}" alt="{e(ed_alt)}" loading="lazy" style="object-position:{ed_pos}"></figure>
  <div class="ped__c">
    <p class="eyebrow">{e(col['name'])}</p>
    <p class="ped__q">{e(col['story_t'])}</p>
    <p class="ped__p">{e(col['story'])}</p>
    <a class="link" href="{page_of(slug)}">Discover the collection</a>
  </div>
</section>

<section class="pm" aria-labelledby="pmH">
  <div class="pm__hd"><p class="eyebrow">Made by hand</p><h2 class="pm__t" id="pmH">From the stone to the salon</h2></div>
  <ol class="pm__g">{making}</ol>
</section>

<section class="pr" aria-labelledby="prH">
  <div class="pr__hd"><p class="eyebrow">{e(col['name'])}</p><h2 class="pr__t" id="prH">From the same collection</h2></div>
  <ul class="pr__g">{"".join(card(x) for x in related)}</ul>
</section>

<section class="pv" aria-labelledby="pvH">
  <figure class="pv__f"><img src="images/service-viewing.webp" alt="A necklace presented on a tray in the salon" loading="lazy"></figure>
  <div class="pv__c">
    <p class="eyebrow">By appointment</p>
    <h2 class="pv__t" id="pvH">See {e(name)} in person</h2>
    <p class="pv__p">An ambassador will welcome you in the salon, present the creation in your hands and answer every question, about a stone, a size or a piece made just for you.</p>
    <div class="pv__acts"><a class="btn btn--wine" href="{appt}">Request a private viewing</a><a class="link link--quiet" href="index.html#ft">Ask an ambassador</a></div>
  </div>
</section>

<a class="cn" href="{page_of(slug)}" aria-label="The collection, {e(col['name'])}">
  <img class="cn__img" src="{col['hero']}" alt="" loading="lazy" style="object-position:{col['pos']}">
  <span class="cn__shade" aria-hidden="true"></span>
  <span class="cn__copy"><span class="cn__k">The collection</span><span class="cn__t">{e(col['name'])}</span><span class="cn__l">Discover</span></span>
</a>

</main>

<div class="psb" id="psb" aria-hidden="true">
  <p class="psb__n">{e(name)}</p>
  <a class="btn btn--wine psb__b" href="{appt}" tabindex="-1">Request a private viewing</a>
</div>

<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="{e(name)}, enlarged" hidden>
  <button class="lb__x" type="button" aria-label="Close"><svg class="ico" aria-hidden="true"><use href="#l-x"/></svg></button>
  <figure class="lb__f"><img class="lb__img" alt=""></figure>
  {'<button class="lb__nav lb__nav--prev" type="button" aria-label="Previous image"><svg class="ico" aria-hidden="true"><use href="#l-chev-l"/></svg></button><button class="lb__nav lb__nav--next" type="button" aria-label="Next image"><svg class="ico" aria-hidden="true"><use href="#l-chev-r"/></svg></button><p class="lb__n" aria-live="polite"></p>' if n > 1 else ''}
</div>'''
    out = head.replace('<link rel="stylesheet" href="css/collection.css">', '<link rel="stylesheet" href="css/collection.css">\n<link rel="stylesheet" href="css/product.css">')
    out = out.replace('<title>Maison de La Reine | High jewellery</title>', f'<title>{e(name)} | Maison de La Reine</title>')
    out = re.sub(r'<meta name="description" content="[^"]*">',
                 f'<meta name="description" content="{e(name)}, {e(typ.lower())} in {e(mat)}, from {e(col["name"])} by Maison de La Reine. Seen by appointment.">', out)
    f = foot.replace('<script src="js/collection.js"></script>', '<script src="js/collection.js"></script>\n<script src="js/product.js"></script>')
    return out + main + f


def main():
    idx = ROOT / 'index.html'
    src = link_products(link_collections(idx.read_text()))
    idx.write_text(src)
    head, foot = shell(src)
    for c in COLLECTIONS:
        (ROOT / page_of(c['slug'])).write_text(collection_page(c, head, foot))
        print('wrote', page_of(c['slug']))
    for p in CREATIONS:
        (ROOT / prod_of(p[1])).write_text(product_page(p, head, foot))
    print('wrote', len(CREATIONS), 'product pages')


if __name__ == '__main__':
    main()
