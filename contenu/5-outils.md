# Outils

Relevé le 23/12/2026, PoE2 1.0.0c.

Inventaire complet des projets PoE2 sur GitHub : voir l'[onglet GitHub](#github).

## Règles GGG (doc développeur, fait foi)
Source : https://www.pathofexile.com/developer/docs/index (copie lue datée du 23/12/2026)
- Applications indépendantes du jeu : « permises, sans être encouragées ».
- Applications qui interagissent avec le jeu ou ses fichiers : interdites, résiliation immédiate du compte.
- Macros : déclenchées à la main, une seule action de jeu par appui ; pas de timer ni de déclenchement sur lecture d'écran.
- Lecture écran / presse-papiers / logs : tolérée si l'utilisateur sait ce qui est fait ; écran et presse-papiers : une fois par appui manuel.
- Appels d'API non documentées : contraires à la section 7i. Certains vérificateurs de prix s'appuient sur le site de commerce ; leur statut exact n'est pas écrit sur cette page.

## À utiliser
| Outil | Apport | Licence | Activité |
|---|---|---|---|
| PathOfBuildingCommunity/PathOfBuilding-PoE2 | calcul de build (DPS, défenses) | non détectée par GitHub | v0.26.0 (14/12), mise à jour 23/12 |
| NeverSinkDev/NeverSink-Filter-for-PoE2 (+ filterblade.xyz) | filtre de loot | MIT | 18/12 |
| Kvan7/Exiled-Exchange-2 | prix d'un objet en un raccourci (Windows) | voir LICENSE | version vue 0.16.3 (page lue fin 11/2026, à revérifier) |

Télécharger uniquement depuis le dépôt officiel. EE2 : kvan7.github.io/Exiled-Exchange-2/download ou ses releases.

## Options
- Sidekick-Poe/Sidekick (MIT, 22/12) : alternative à EE2.
- Lailloken/Exile-UI (MIT, 18/12) : overlay de confort. Vérifier chaque fonction face aux règles ci-dessus.
- andyanthoine/LazyPoe2 (GPL-3.0, 23/12) : overlay de craft (tiers, chances des mods).
- Dboire9/POE2_HTC (AGPL-3.0, 23/12) : optimiseur de craft dans le navigateur, coût attendu.

## Données et ressources pour vérifier un build
- repoe-fork/poe2 (MIT, 23/12) : données du jeu en JSON (mods, bases, gemmes) pour vérifier un craft.
- grindinggear/poe2-skilltree-export (officiel GGG) : arbre passif.
- Swih/pob-verdict (MIT, petit projet) : serveur MCP, un assistant IA lit le build dans le PoB local ; annonce ni compte ni cookies. Code non audité.

## À éviter
- Révélation de carte, dézoom, lecture mémoire (ex. « map-reveal-zoom-out », GameHelper2) : interagissent avec le jeu, risque de ban.
- Dépôts « cheat / bot / ESP », et dépôts de comptes inconnus très étoilés au nom générique : risque de logiciel malveillant (soupçon, non vérifié).

Licences et dates : API de recherche GitHub. Code des outils non audité.
