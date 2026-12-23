#!/usr/bin/env python3
"""Génère docs/index.html à partir de contenu/*.md.  Usage : pip install markdown && python3 build.py"""
import html, pathlib, re
import markdown

ROOT = pathlib.Path(__file__).parent
LIST = re.compile(r'^\s*([-*]|\d+\.) ')

def normalise(text):
    """python-markdown exige une ligne vide avant une liste ou un tableau."""
    out, prev = [], ''
    for line in text.split('\n'):
        starts_list = LIST.match(line) and prev.strip() and not LIST.match(prev) and not prev.startswith(' ')
        starts_table = line.startswith('|') and prev.strip() and not prev.startswith('|')
        if starts_list or starts_table:
            out.append('')
        out.append(line)
        prev = line
    text = '\n'.join(out)
    # URL nues -> liens
    return re.sub(r'(?<![(<\["])(https?://[^\s<>)\]]+)', r'<\1>', text)

def badges(h):
    def tag(kind, label):
        return f'<span class="tag {kind}">{label}</span>'
    h = re.sub(r'\[O\]', tag('off', 'officiel'), h)
    h = re.sub(r'\[G(, 2025| : [^\]]*)?\]', lambda m: tag('guide', 'guide' + (m.group(1) or '')), h)
    h = re.sub(r'\[\?(?:, ([^\]]*))?\]', lambda m: tag('doubt', 'incertain' + (f' · {m.group(1)}' if m.group(1) else '')), h)
    h = re.sub(r'<strong>\[([^\]]+)\]</strong>', lambda m: tag('doubt', m.group(1)), h)
    h = re.sub(r'\[(incertain|une seule source|tendance des ligues passées)\]', lambda m: tag('doubt', m.group(1)), h)
    return h.replace('(à confirmer)', tag('doubt', 'à confirmer'))

def page(path):
    slug = path.stem.split('-', 1)[1]
    title, rest = path.read_text(encoding='utf-8').split('\n', 1)
    title = title.lstrip('# ')
    h = markdown.markdown(normalise(rest), extensions=['tables'])
    h = badges(h)
    h = h.replace('<table>', '<div class="scroll"><table>').replace('</table>', '</table></div>')
    h = re.sub(r'<a href="(https?://[^"]+)">\1</a>',
               lambda m: f'<a href="{m.group(1)}">{html.escape(re.sub(r"^https?://(www[.])?", "", html.unescape(m.group(1))))}</a>', h)
    blocks = [b for b in re.split(r'(?=<h2>)', h) if b.strip()]
    body = ''.join(f'<section class="bloc">{b}</section>' for b in blocks)
    return slug, title, f'<article id="p-{slug}" class="page" data-titre="{title}"><h1>{title}</h1>{body}</article>'

pages = [page(p) for p in sorted((ROOT / 'contenu').glob('[1-9]-*.md'))]
nav = '<a href="#accueil">Accueil</a>' + ''.join(f'<a href="#{s}">{t.split()[0]}</a>' for s, t, _ in pages)
accueil = (ROOT / 'contenu' / 'accueil.html').read_text(encoding='utf-8')
tpl = (ROOT / 'gabarit.html').read_text(encoding='utf-8')
out = tpl.replace('<!--NAV-->', nav).replace('<!--PAGES-->', accueil + ''.join(p for _, _, p in pages))
(ROOT / 'docs').mkdir(exist_ok=True)
(ROOT / 'docs' / 'index.html').write_text(out, encoding='utf-8')
(ROOT / 'docs' / '.nojekyll').write_text('')
print(len(out), 'octets')
