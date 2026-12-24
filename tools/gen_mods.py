#!/usr/bin/env python3
"""Génère contenu/6-mods.md à partir de repoe-fork/poe2 (MIT).
Usage : python3 tools/gen_mods.py CHEMIN_DU_CLONE"""
import json, pathlib, re, sys

data = pathlib.Path(sys.argv[1]) / 'data'
mods = json.loads((data / 'French' / 'mods.json').read_text(encoding='utf-8'))
version = (data.parent / 'version.txt').read_text().strip()

# (titre, tags de la base) ; armures en évasion (Dex)
def armure(slot):
    return ['dex_armour', slot, 'armour', 'default']
OBJETS = [
    ('Arc', ['bow', 'ranged', 'two_hand_weapon', 'twohand', 'weapon', 'default']),
    ('Carquois', ['quiver', 'default']),
    ('Bottes (évasion)', armure('boots')),
    ('Gants (évasion)', armure('gloves')),
    ('Casque (évasion)', armure('helmet')),
    ('Plastron (évasion)', armure('body_armour')),
    ('Amulette', ['amulet', 'default']),
    ('Anneau', ['ring', 'default']),
    ('Ceinture', ['belt', 'default']),
]

def propre(t):
    t = re.sub(r'\[(?:[^\]|]*\|)?([^\]]*)\]', r'\1', t)
    t = t.replace('Surpassing chance to Pierce a target', 'de chances Cumulatives de Transpercer la cible')
    return t.replace('\n', ' + ').replace('|', '/')

def familles(tags, cote):
    out = {}
    for m in mods.values():
        if m['domain'] != 'item' or m['generation_type'] != cote or m['is_essence_only']:
            continue
        # le premier tag reconnu décide si le mod peut apparaître
        for w in m['spawn_weights']:
            if w['tag'] in tags:
                if w['weight'] > 0:
                    out.setdefault(m['type'], []).append(m)
                break
    for l in out.values():
        l.sort(key=lambda m: -m['required_level'])
    return sorted(out.values(), key=lambda l: propre(l[0]['text']).lstrip('+-(0123456789.)–% '))

md = ['# Mods par objet', '',
      f'Données du jeu, version {version[:5]}, extraites par [repoe-fork/poe2](https://github.com/repoe-fork/poe2) (licence MIT). '
      'T1 = meilleur palier, Nb = nombre de paliers. « ilvl » = niveau d’objet minimum pour que ce palier puisse apparaître.',
      'Mods normaux seulement : ni essences, ni désécration, ni mods corrompus. Les fichiers du jeu ne donnent pas les probabilités de tirage.', '']
for titre, tags in OBJETS:
    md += [f'## {titre}', '']
    for cote, nom in (('prefix', 'Préfixes'), ('suffix', 'Suffixes')):
        md += [f'### {nom}', '', '| Mod au T1 | ilvl T1 | ilvl T2 | Nb |', '|---|---|---|---|']
        for l in familles(tags, cote):
            t2 = l[1]['required_level'] if len(l) > 1 else '–'
            md.append(f"| {propre(l[0]['text'])} | {l[0]['required_level']} | {t2} | {len(l)} |")
        md.append('')
(pathlib.Path(__file__).parent.parent / 'contenu' / '6-mods.md').write_text('\n'.join(md), encoding='utf-8')
