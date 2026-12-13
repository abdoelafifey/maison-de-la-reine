"""Builds Version A's inner pages from index.html, so the header, menu, search and footer stay identical.

Run from the repo root:  python3 tools/build_pages.py
It also points the home page's collection links at the collection pages.
"""
import html
import re
from pathlib import Path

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
]
CAT_ORDER = ['Necklaces', 'Earrings', 'Rings', 'Bracelets', 'Tiaras', 'Brooches']

e = html.escape
page_of = lambda slug: f'collection-{slug}.html'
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
    head = head.replace(head[head.index('<script>document.documentElement'):head.index('</script>', head.index('<script>document.documentElement')) + 9],
                        '<script>(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("cm");setTimeout(function(){if(!d.classList.contains("cm-on"))d.classList.remove("cm")},4000)})(document.documentElement)</script>')
    head = head.replace('<link rel="stylesheet" href="css/refine-a.css">', '<link rel="stylesheet" href="css/refine-a.css">\n<link rel="stylesheet" href="css/collection.css">')
    head = re.sub(r'<meta name="claude:search"[^>]*>\n', '', head)

    def fix(chunk):
        chunk = re.sub(r'(<a\b[^>]*?\shref=")#top"', r'\1index.html"', chunk)
        return re.sub(r'(<a\b[^>]*?\shref=")#(?!main")([A-Za-z][^"]*)"', r'\1index.html#\2"', chunk)
    head, foot = fix(head), fix(foot)
    foot = foot.replace('<script src="js/motion.js"></script>', '<script src="js/collection.js"></script>')
    return head, foot


def card(p):
    name, key, cat, typ, mat, _, alt = p
    second = f'<img class="pc__img pc__img--2" src="images/{alt}" alt="" loading="lazy" aria-hidden="true">' if alt else ''
    return (f'<li class="pc{" pc--2" if alt else ""}" data-cat="{cat}" data-rv>'
            f'<div class="pc__media"><img class="pc__img" src="images/png/{key}.png" alt="{e(name)}, {e(typ.lower())}" loading="lazy">{second}</div>'
            f'<div class="pc__text"><h3 class="pc__n">{e(name)}</h3><p class="pc__m">{e(typ)}, {e(mat)}</p></div></li>')


def collection_page(c, head, foot):
    pieces = [p for p in CREATIONS if p[5] == c['slug']]
    cats = [k for k in CAT_ORDER if any(p[2] == k for p in pieces)]
    nxt = COLLECTIONS[(COLLECTIONS.index(c) + 1) % len(COLLECTIONS)]
    n = len(pieces)
    count = f'{n} {"creation" if n == 1 else "creations"}'
    filt = ''
    if len(cats) > 1:
        btn = lambda label, k, m, on: (f'<button class="cf__b" type="button" data-f="{k}" aria-pressed="{str(on).lower()}">'
                                       f'<span>{label}</span><sup>{m}</sup></button>')
        filt = ('<div class="cf" role="group" aria-label="Show creations by type">' + btn('All', 'all', n, True)
                + ''.join(btn(k, k, sum(p[2] == k for p in pieces), False) for k in cats) + '</div>')
    grid = (f'<ul class="cg" id="cg">{"".join(card(p) for p in pieces)}</ul>' if pieces else
            f'<p class="cg__soon" data-rv>The creations of {e(c["name"])} will be shown here soon. An ambassador can tell you more in the meantime.</p>')

    main = f'''<main id="main" class="cp">

<section class="ch" aria-labelledby="chT">
  <img class="ch__img" src="{c['hero']}" alt="" fetchpriority="high" style="object-position:{c['pos']}">
  <div class="ch__shade" aria-hidden="true"></div>
  <div class="ch__copy">
    <nav class="ch__crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true"></span><a href="index.html#collections">Collections</a></nav>
    <h1 class="ch__t" id="chT"><span class="ch__ln"><span>{e(c['name'])}</span></span></h1>
    <p class="ch__sub">{e(c['intro'])}</p>
  </div>
  <a class="ch__cue" href="#creations"><span>{count}</span><svg class="ico" aria-hidden="true"><use href="#i-chev"/></svg></a>
</section>

<section class="ci" aria-label="About {e(c['name'])}">
  <p class="eyebrow" data-rv>The House of {e(c['name'])}</p>
  <p class="ci__t" data-rv>{e(c['text'])}</p>
</section>

<section class="cc" id="creations" aria-labelledby="ccH">
  <div class="cc__head"><h2 class="title" id="ccH" data-rv>The creations</h2>{filt}</div>
  {grid}
</section>

<section class="cs" aria-labelledby="csH">
  <div class="cs__row">
    <div class="cs__copy"><p class="eyebrow" data-rv>The story</p><h2 id="csH" data-rv>{e(c['story_t'])}</h2><p data-rv>{e(c['story'])}</p></div>
    <div class="cs__img" data-ir><img src="{c['story_img']}" alt="{e(c['story_alt'])}" loading="lazy" style="object-position:{c['story_pos']}"></div>
  </div>
</section>

<section class="ca" aria-labelledby="caH">
  <p class="eyebrow" data-rv>By appointment</p>
  <h2 id="caH" data-rv>See {e(c['name'])} in the salon.</h2>
  <p class="ca__t" data-rv>An ambassador prepares the creations you would like to see and stays beside you for the whole viewing.</p>
  <div class="ca__links" data-rv><a class="link" href="index.html#services">Request a private viewing</a><a class="link link--quiet" href="index.html#ft">Write to an ambassador</a></div>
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
