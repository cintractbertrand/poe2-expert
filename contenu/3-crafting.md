# Crafting

Vérifié le 23/12/2026. 1.0 sortie le 11/12/2026, dernier patch vu : 1.0.0c + hotfix (16/12).
Sources : guides tiers + notes de patch (pas de vérification en jeu). « (à confirmer) » = source unique ou contradictoire.
Re-vérifier patch et prix avant tout craft cher.

Ajouts du 24/12 (patch 1.0.1), tirés de projets GitHub de craft (liste en fin de page). Les paliers par objet sont dans l’onglet [Mods](#mods).

## 1. Règles de base
- Normal : 0 mod explicite. Magique : 1 préfixe + 1 suffixe. Rare : 3 + 3.
- L'ilvl de la base limite les paliers disponibles. Meilleurs paliers : souvent ilvl 82.
- Un même groupe de mod n'apparaît qu'une fois. Un côté plein force le mod suivant de l'autre côté.
- Item corrompu : presque plus rien n'est possible.
- Forgemaster's Bench (ex Reforging Bench) : le résultat prend l'ilvl le plus bas des entrées.

- Patch 1.0.1 : valeurs de dégâts élémentaires et chaos des anneaux et de dégâts des sorts des amulettes relevées. Un objet existant ne les prend qu’avec un Divine.

## 2. Monnaies
| Orbe | Effet |
|---|---|
| Transmutation | Normal → magique (1 mod) |
| Augmentation | +1 mod sur magique |
| Regal | Magique → rare (+1 mod) |
| Alchemy | Normal/magique → rare (4 mods) |
| Exalted | +1 mod sur rare |
| Chaos | Sur rare : retire 1 mod, en ajoute 1 |
| Annulment | Retire 1 mod |
| Divine | Relance les valeurs numériques |
| Fracturing | Rare avec au moins 4 mods fracturables : verrouille 1 au hasard (les désécrés ne comptent pas, nouveau en 1.0) |
| Chance | Normal → unique ou destruction |
| Vaal | Effet imprévisible + corruption |
| Artificer | Ajoute un socket d'augment (armes martiales, wand, staff, armures) |

Paliers Greater / Perfect = niveau minimum du mod ajouté :
- Transmutation, Augmentation : 44 / 70
- Regal, Exalted, Chaos : 35 / 50

Ils retirent les bas paliers, sans garantir le T1. Attention : un plancher élevé peut exclure des mods voulus de bas niveau.

## 3. Essences
- Lesser / Normal / Greater : sur **magique** → rare + mod garanti.
- Perfect : sur **rare**, retire 1 mod au hasard et ajoute le mod garanti.
- Corrompues (Hysteria, Delirium, Horror, Insanity, Abyss, Breach) : même principe, sur rare, mods spéciaux.
- Le mod garanti dépend du type d'item. 19 familles : Body (vie), Mind (mana), Enhancement (défenses), Flames/Ice/Electricity/Abrasion (dégâts plats), Haste (vitesse d'attaque), Alacrity (incantation), Sorcery (sorts), Battle (précision ; Perfect : +niveaux d'attaque), Seeking (crit), Command (sceptre), Insulation/Thawing/Grounding (résistances), Ruin (chaos), Infinite (attributs), Opulence (rareté).
- Un seul mod « artisanal » par objet : Essence, Perfect Essence et Alloy comptent ensemble. La rune Astrid’s Creativity en permet un second. (source : guide de POE2_HTC)
- Alloy : agit comme une Perfect Essence (sur rare, mod garanti).
- Si le côté visé est plein, la Perfect Essence ou l’Alloy retire un mod de ce côté.
- Valeurs par palier : à lire sur poe2db ou en jeu (listes trouvées datant de l'accès anticipé).

## 4. Omens (consommés par la prochaine action correspondante)
Sinistral = préfixe, Dextral = suffixe.
| Action visée | Omens obtenables |
|---|---|
| Exalted | Sinistral/Dextral (côté), Greater (2 mods), Catalysing (consomme la qualité catalyst pour favoriser son tag) |
| Chaos | Whittling (retire le mod de plus bas niveau), Sinistral/Dextral Erasure |
| Annulment | Sinistral/Dextral ; Light (retire seulement le désécré) |
| Essence Perfect/corrompue (et Alloy) | Sinistral/Dextral Crystallisation |
| Divine | Blessed (implicites seulement), Sanctification (irréversible, lire le tooltip) |
| Chance | Chance (pas de destruction), Ancients (unique de même classe) |
| Désécration | Sinistral/Dextral Necromancy, Abyssal Echoes (relance les choix 1 fois), Sovereign=Ulaman / Liege=Amanamu / Blackblooded=Kurgal (armes, bijoux), Putrefaction (jusqu'à 6 mods cachés + corruption) |

Deux omens opposés (Sinistral et Dextral) ne peuvent pas être actifs en même temps.

Sources : Ritual (tribut) ; omens d'Abyss sur rares d'Abyss, zone 65+.

**Plus obtenables malgré ce que disent plusieurs guides « 1.0 » :**
- Corruption et Recombination (+ le Recombinator) : retirés en 0.5.0 (confirmé par les notes 0.5.0).
- Greater Annulment, Sinistral/Dextral Alchemy et Coronation, Homogenising Exaltation/Coronation : plus obtenables depuis la 0.3 ou la 0.4 (LazyPoe2 les retire aussi de ses crafts).
- Chaotic Rarity/Quantity/Monsters/Effectiveness : plus de drop en 1.0.
Des copies anciennes peuvent encore circuler en Standard ; vérifier avant de compter dessus.

## 5. Désécration (Abyss)
- Os : Jawbone (arme, carquois), Collarbone (amulette, anneau, ceinture), Rib (armure), Cranium (joyau).
- Gnawed : item ilvl ≤ 64. Preserved : sans limite. Ancient : mods de niveau 40+.
- Ajoute 1 mod caché sur un rare ; au Well of Souls, on choisit 1 parmi 3.
- 1 seul mod désécré par item. Sur un item à 6 mods, un mod est retiré d'abord.
- Raté ? Omen of Light + Annulment, puis recommencer.

## 6. Nouveautés 1.0 : Forgemarks (ligue)
- On marque un mod, puis on reforge : chaque marque devient un mod **fracturé aléatoire**. On choisit ce qu'on perd, pas ce qu'on gagne.
- Forgemark / Greater / Perfect / Upgrade :
  - Arme, carquois : Crimson Iron / Sanguine Iron / Sovereign Iron / Sanguar Resin
  - Armure, ceinture : Scarlet Hide / Incurable Hide / Undying Hide / Sanguar Thread
  - Amulette, anneau : Vermilion Gold / Auric Gold / Eternal Gold / Sanguar Oil
  - Joyau : Raw Bloodstone
- L'Upgrade monte le palier d'un mod sans le changer.
- Bloodvials (boss Sanguar, niveau 75+) : Bloodmark à la place d'un suffixe choisi, max 1 par item.
- Sources : trésors de châteaux, fortifications en fin de mission, boss Sanguar.
- Un Forgemark de base ne marche que jusqu’à l’ilvl 64. Greater : mods de niveau 35+, Perfect : 50+, sans limite d’ilvl.
- Un mod désécré ne peut pas être marqué (à confirmer).
- Un item déjà fracturé ne peut plus être Forgemarké (selon poe2db). Donc Forgemarker tôt, sur des mods qu'on aurait retirés.

## 7. Sockets, qualité, catalysts, corruption
- Augments (runes, soul cores, idols) : 2 sockets sur plastron et arme 2M, 1 ailleurs. Remplaçables mais non récupérables (sauf Orb of Extraction, qui détruit l'item). Certains sont liés au socket.
- Masterwork Rune : améliore une rune à paliers déjà posée. 1.0 : Desert/Glacial/Storm à 12-18 % sur wand/staff.
- Qualité : 20 % en général (Whetstone armes, Armourer's Scrap armures).
- Catalysts (Breach) : qualité sur anneaux/amulettes qui augmente les mods d'un tag ; un nouveau remplace l'ancien.
- Flux : convertissent une résistance (1 mod au hasard depuis la 1.0).
- Vaal : rien, enchantement, relance de valeurs ou socket en plus. Probabilités non publiées. Architect's Orb : re-corrompt un équipement corrompu, risque de destruction.
- Hinekora's Lock : montre le résultat de la prochaine monnaie avant validation.

## Méthodes

### Réflexes pro
1. Comparer d'abord au prix d'un item fini au marché (trade). Fixer un budget max (ex. 60 % du prix fini).
2. Acheter la bonne base : bon ilvl (82 pour l'endgame), idéalement déjà magique avec 1 bon mod.
3. Rater au stade magique coûte peu : jeter et reprendre.
4. Toujours cibler le côté avec un omen quand l'autre côté est déjà bon.
5. Ordre : Forgemark/fracture tôt → mods → désécration → qualité et augments → Divine → Vaal en dernier (ou jamais).

### Niveau 0 : campagne
- Base blanche ou bleue → Transmutation, Augmentation, Regal ou Essence → Exalted si utile.
- Priorités : dégâts de l'arme, vitesse de déplacement aux bottes, résistances et vie.
- Ne pas dépenser Divine, omens ni orbes Perfect.

### Niveau 1 : début d'endgame (petit budget)
- Base magique ilvl 75-82 avec le mod clé → Greater Essence → Exalted (Greater de préférence).
- Ou Alchemy sur bases bon marché : 4 mods pour environ 1 Ex, moins cher que la voie pas à pas.
- Exemples chiffrés (prix de début de ligue, vite périmés) : bottes 30 %+ et résistances 15-35 Ex ; wand +2 aux sorts 70-110 Ex.

### Niveau 2 : rare solide (dizaines à centaines d'Ex)
1. Base ilvl 82 magique avec un T1/T2.
2. Essence Greater (ou Regal si on réserve la place d'une Essence Perfect).
3. Exalted + Omen Sinistral ou Dextral pour remplir le côté visé.
4. Mauvais mod : Annulment + omen de côté, puis Exalted de nouveau.
5. Essence Perfect + Crystallisation pour placer le mod exclusif sans toucher le bon côté.
6. Os de désécration + Necromancy + Abyssal Echoes pour le dernier slot.
7. Qualité, sockets, runes.

### Niveau 3 : haut de gamme
- Fracture : poser le mod T1, avoir exactement 4 mods fracturables, Fracturing Orb = 25 % sur le bon. Rentable seulement si la base ratée reste vendable ou pas chère.
- Perfect Transmutation/Augmentation (niveau 70+) sur base 82 pour partir de hauts paliers.
- Perfect Chaos + Whittling : remplace le mod le plus faible par un mod niveau 50+. Vérifier d'abord lequel a le plus bas niveau.
- Sinistral/Dextral Erasure + Chaos quand un côté est parfait.
- Catalysing Exaltation sur bijoux avec la qualité du tag voulu.
- Sovereign/Liege/Blackblooded pour les mods désécrés de faction.
- Upgrading Forgemarks (Resin/Thread/Oil) sur le mod à monter d'un palier.
- Divine à la fin (Blessed pour les implicites seuls). Vaal seulement si l'item corrompu raté reste acceptable.

### Poids des mods (estimations communautaires, GGG ne les publie pas)
Chance = poids des paliers voulus / poids total des paliers encore possibles.
Courants (1000) : vie, mana, défenses, vitesse de déplacement, résistances feu/froid/foudre, attributs. Rares : chaos (250), crit haut palier (100-125).
T1 % dégâts physiques : poids 25, contre 1000 pour les bas paliers.

Exemple, bottes évasion ilvl 82, obtenir 35 % de vitesse :
| Méthode | Chance par essai |
|---|---|
| Exalted | ~1,2 % |
| Exalted + Sinistral | ~3,6 % |
| Perfect Exalted + Sinistral | ~14 % |
| Perfect Transmutation + Augmentation | ~50 % (calcul du guide, à confirmer) |
Leçon : pour un préfixe clé, le faire au stade magique avec des orbes Perfect, ou acheter la base qui l'a déjà.

### Bases (niveau requis ~79-80)
- Armures : Str Warlord Cuirass ; Dex Corsair Coat (5 % vitesse) ; Int Feathered Raiment. Variantes à plus de défense sans implicite : Abyssal Cuirass, Slipstrike Vest, Vile Robe.
- Bottes : Tasalian Greaves / Drakeskin Boots / Sekhema Sandals.
- Armes : Fanatic Bow, Siege ou Gemini Crossbow, Grand Spear, Fortified Hammer, Ruination Maul, Aegis Quarterstaff, Crescent Dagger.
- Caster : Dueling Wand (61), Ravenous Staff (65), Tasalian Focus, Hallowed Sceptre (61).
- Bijoux : Ruby/Sapphire/Topaz Ring (résistances), Bloodstone (vie), ceinture selon besoin.

### Changements 1.0 à connaître (casters)
Niveaux de gemmes abaissés et passés en préfixes : staff +4 (tous) / +5 (un tag), wand +3 / +4, focus +1.

### À vérifier en jeu / incertain
- Alloys (ligue précédente) : encore obtenables ou non.
- Recettes de niveau 2-3 : logique de craft déduite des mécaniques, non testée en 1.0.

## Outils de craft (GitHub)

Relevé le 24/12/2026. Lus, pas testés en jeu ; code non audité. Vérifie les [règles GGG](#outils) avant d’installer.

| Projet | À quoi il sert | Licence | Attention |
|---|---|---|---|
| [POE2_HTC](https://github.com/Dboire9/POE2_HTC) ([poe2htc.com](https://poe2htc.com)) | Dans le navigateur, rien à installer : route de craft, chances par étape, coût moyen aux prix poe.ninja | AGPL-3.0 | Les poids des mods sont communautaires, et une partie est déduite pour la 1.0 (arcs compris). Traite les % comme des estimations. |
| [LazyPoe2](https://github.com/andyanthoine/lazypoe2) | Overlay Windows en français : paliers, mods encore possibles, effet de chaque orbe, prix | GPL-3.0 | Lit le presse-papiers et l’écran, interroge une API de trade non documentée. Laisse désactivé « Travel to hideout ». |
| [repoe-fork/poe2](https://github.com/repoe-fork/poe2) | Données du jeu en JSON ; source de l’onglet [Mods](#mods) | MIT | Pas de poids de tirage. |

Beaucoup d’autres projets de craft existent sur GitHub ; la plupart sont récents et peu suivis.

### Sources
- https://www.poe2way.com/patch-notes/1.0.0/en
- https://outputlag.com/guides/path-of-exile-2-1-0-patch-notes-changes/
- https://poe2crafting.com/guides/poe2-greater-perfect-orbs
- https://poe2crafting.com/guides/poe2-desecration-abyssal-bones
- https://poe2source.com/learn/poe2/crafting/omens
- https://raw.githubusercontent.com/SidiaDevelopment/poe2-patch/main/patchnotes-0.5.0-raw.md
- https://pathofexile.gg/conquerors-of-wraeclast-reforging-guide/
- https://conquestcapped.com/guides/path-of-exile-2/mod-weights/ et /item-bases/
- https://domistae.github.io/poe2-leveling/poe2_crafting_codex.html
- https://allthings.how/path-of-exile-2-crafting-guide/
