# Carnet PoE2 1.0

Site en français : mécaniques, leveling, farming, crafting, méta et outils de Path of Exile 2 (ligue Conquerors of Wraeclast). Relevé du 23/12/2026.

- Texte : `contenu/*.md` (et `contenu/accueil.html`)
- `contenu/6-mods.md` est généré : `python3 tools/gen_mods.py CLONE_DE_repoe-fork/poe2`
- `docs/temple/` : Temple Solver de HonorCodes (MPL 2.0), voir `docs/temple/README.md`
- Générer : `pip install markdown && python3 build.py` → `docs/index.html`
- Publier : pousser main, puis `git subtree split --prefix docs -b gh-pages && git push origin gh-pages`

Site non affilié à Grinding Gear Games.
