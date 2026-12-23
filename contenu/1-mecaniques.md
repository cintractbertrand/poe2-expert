# Mécaniques

Relevé le 23/12/2026. Version 1.0 (sortie le 11/12/2026, PT), dernier correctif vu : 1.0.0c Hotfix 5.

Fiabilité : [O] notes officielles GGG (fait foi) · [G] guide tiers, souvent antérieur à la 1.0, à revérifier · [?] incertain ou sources contradictoires.

Sources officielles : [notes 1.0](https://pathofexile2.com/community/post/683) · [liste des correctifs](https://pathofexile2.com/community/patch-notes)


## Combat

### Ordre de calcul des dégâts [G]
1. Dégâts plats additionnés.
2. Conversion (compétence d'abord, puis autres sources, plafond 100 %) ; « gain as extra » ajoute sans convertir.
3. « increased/reduced » : additionnés entre eux.
4. « more/less » : chacun multiplie séparément.
5. Critique : bonus de base +100 % (soit 200 % des dégâts).
6. Côté cible : « taken as », puis armure / résistances, puis dégâts subis (plat, increased, more).
Source : https://mobalytics.gg/poe-2/guides/damage-defence-calc-order

### Altérations
| Altération | Effet / base | Durée |
|---|---|---|
| Bleed | 30 % du phys (avant mitigation) par s [O] ; plus fort si la cible bouge ou « Aggravated » [G] ; ignore l'ES [G] | 8 s sur monstres [O], 5 s sur joueurs [G] |
| Poison | 20 % du phys (+chaos selon la source) par s [G][?] ; ignore l'ES [G] ; 1 cumul par défaut [G] | 4 s [O] |
| Ignite | 20 % des dégâts feu par s [G][?] | 5 s [O] |
| Chill | ralentit | 8 s monstres, 2 s joueurs [G] |
| Freeze | jauge à remplir avec du froid | 4 s [G][?] |
| Shock | +20 % dégâts subis ; 1 % de chance par 4 % du seuil d'altération infligé [G] | 8 s / 4 s joueurs [G] |
| Electrocute | jauge foudre, interrompt | 5 s [G][?] |

- Seuil d'altération joueur : moitié de la vie max [G].
- Exposure : -30 % rés élémentaires [O].
- Withered : +5 % dégâts sur la durée subis, 10 cumuls [O].
- Critical Weakness : +1 % crit total par cumul, max 10, 8 s [O].
- Armour Break / Fully Broken : 15 s, +25 % dégâts phys subis [O].
- Impale : max 20 cumuls [O].
- Freeze/Pin « consommables » : 1 fois (normal, magique), 2 (rare), 3 (unique) [O].
- Opening Blow : cible au-dessus de 65 % (normal), 80 % (magique), 90 % (rare), 95 % (unique) [O].
- Corrupted Blood : debuff qui ajoute de la perte de vie quand on subit des dégâts, max 50 % de la vie max ; la récupération excédentaire l'efface [O].
- Nouveaux : Decay (compétences chaos), Necrotic Poison (hors limite de cumuls) [O].

### Étourdissement [G, 2025]
- Seuil = vie max (+ plat, puis increased). Coups seulement.
- Light stun : interruption. Heavy stun : jauge sous la barre de vie, immobilise ; les joueurs n'y sont pas soumis.
- Physique et mêlée : +50 % chacun ; chiffres exacts à revérifier [?] (autres guides : mêlée +25 %, non-physique -25 %).

### Défenses
- Armure : réduction = A / (A + 12 × coup), max 90 % [G]. Bonne contre les petits coups, faible contre les gros.
- Évasion : chance = 1 − (préc × 1,25)/(préc + 0,3 × évasion), max 95 % ; évite coups d'attaque et projectiles/strikes, pas les DoT [G, 2025]. Entropie = pas de longues séries de malchance.
- Deflection : déclenchée, réduit le coup d'au moins 40 % [G].
- Energy Shield : avant la vie, se recharge après un délai ; chaos en retire le double ; bleed et poison le traversent [G].
- Résistances : plafond 75 % (90 % max) [G]. Pénalités de campagne : prévoir large en fin d'acte [?] valeur 1.0 à vérifier.
- Block : annule le coup ; les effets « on hit » s'appliquent encore selon les sources [?].
- « reduced damage taken » s'additionne, « less » se multiplie.
- Ordre d'absorption : redirections, buffs, Guard, ES, mana avant vie, vie [G].
- Charms : jusqu'à 6 emplacements [O] ; ceintures +1 à 2 [O].
Sources : https://maxroll.gg/poe2/getting-started/defence-guide · https://mobalytics.gg/poe-2/guides/evasion · /ailments · /shock · /stun

## Personnages

### 10 classes, 26 ascendances [G : games.gg ; Duelist et Shadow confirmés O]
| Classe | Attr. | Ascendances |
|---|---|---|
| Warrior | For | Titan, Warbringer, Smith of Kitava |
| Ranger | Dex | Deadeye, Pathfinder |
| Huntress | Dex | Amazon, Ritualist, Spirit Walker |
| Sorceress | Int | Stormweaver, Chronomancer, Disciple of Varashta |
| Mercenary | For/Dex | Witchhunter, Gemling Legionnaire, Tactician |
| Monk | Dex/Int | Invoker, Acolyte of Chayula, Martial Artist |
| Druid | For/Int | Shaman, Oracle |
| Witch | Int | Infernalist, Blood Mage, Lich (+ Abyssal Lich) |
| Duelist (1.0) | For/Dex | Knight, Master at Arms |
| Shadow (1.0) | Dex/Int | Assassin, Infiltrator |
Marauder et Templar pas sortis. Ascendance : Trial of the Sekhemas ou Trial of Chaos [G].
Attributs : For +2 vie, Dex +5 précision, Int +2 mana par point [G].

### Gemmes [G]
- 9 emplacements de compétences ; 2 supports par gemme, jusqu'à 5 avec Jeweller's Orbs (Lesser, Greater, Perfect).
- Gemmes taillées depuis les Uncut (Skill, Support, Spirit). Chaque support ajoute +5 à l'attribut de sa couleur.
- Spirit : réservé par buffs persistants, minions permanents, meta gems (déclenchement à énergie).
- Lineage supports : drop endgame/boss [G] ; limite d'équipement à revérifier [?].
- 1.0 : 82 nouveaux supports dont 12 Lineage [?, résumé tiers]. Le Hooded One peut retransformer une gemme contre de l'or [O].
- Beaucoup de supports retirés (Poison I-III, Bleed I-IV, Volatility...) [O].

### Arbre passif et changements 1.0 [O]
- Refund gratuit. 63 emplacements de joyaux, derrière des notables. Rayon des joyaux -30 %.
- Quasi plus de % de chance de crit sur l'arbre ; plus de sources de bleed/poison/armour break/blind/daze/impale.
- Charges max : seules les notables +1 restent.
- Keystones ajoutés : Emergency Aid, Trarthan Ingenuity, Arcane Archery, Withering Disintegration, Indomitable Will, Embrace the Night. Pain Attunement et Unwavering Stance refaits.
- Flasks : récupération et charges très renforcées.
- Mods caster : niveaux de gemmes réduits (bâton +4/+5, baguette +3/+4, focus +1), dégâts « more » sur armes caster.
- Aftershocks de Molten Fissure : -70 %, 0,5 s mini. Dégâts de sorts des spectres/bêtes fortement réduits.
- Ancestral Boost : 2 ancêtres à 50 % less.
- Qualité d'objet plafonnée à 50 %.

### Correctifs depuis la sortie [O]
- 1.0.0b : Festering Wounds 8 s ; Forge Hammer corrigé ; projectiles de retour (Blazing Vortex, Tornado Shot) sans dégâts.
- 1.0.0c : or des troupes divisé par 2, maps Acte 5 réactivées, boss final Acte 6 et Lumerius retouchés, Vulnerability ennemie réduite.
- Hotfix 1.0.0 : Shroud temporairement bridé ; Lightning Slam (Gemling) 75 % less.
- [G][?] Annoncés, non patchés au 20/12 : buff Cyclone, traps Shadow, coûts mana des arbalètes.

## Endgame

### Waystones et maps [G]
- Tiers 1 à 16 = zone 65 à 80 (T6 = 70, T11 = 75). Citadelles : T15+.
- Boss « powerful » : peut donner le tier supérieur ; rares : même tier. Doryani vend jusqu'à un tier sous ton max (cap T14).
- Essais limités : jusqu'à 6 portails ; plus la waystone a de mods, moins il y en a (6 mods = une seule vie).
- Mort en map : -10 % d'un niveau d'XP. Campagne : aucune perte.
- Tablettes (8 types) : bonus placés dans la map device, à partir de zone 65.
- Maps qui peuvent être perdues définitivement [O] : Jade Isles, Sacred Reservoir, Derelict Mansion, Sealed Vault, Patriarch Halls, Matriarch Halls.

### Atlas 1.0
- Arbre central refait : 75 points, via maps à icône de la Forteresse et quêtes [O].
- Boss pinnacle de ligue : 3 points (avant 6), Expedition inchangé [O].
- Fin de forteresse : Arbiter of Ash puis Arbiter of Divinity [G].
- Les guides parlant de 335 points datent d'avant la 1.0.

### Activités [G]
| Activité | Récompense | Boss |
|---|---|---|
| Breach | catalysts, anneaux | Xesht (300 splinters) |
| Expedition | logbooks, vendeurs Kalguur | Olroth |
| Delirium | liquides/émotions, splinters | Simulacrum, 15 vagues (300 splinters) |
| Ritual | omens contre tribute | King in the Mist |
| Trial of Sekhemas | ascendance, reliques (Honour) | Zarohk |
| Trial of Chaos | ascendance, soul cores | Trialmaster |
Aussi : Abyss, Temple Vaal, essences, strongboxes.

### Ligue Conquerors of Wraeclast
- [O] Troupes à recruter, batailles ; 3 factions avec forteresse ; 100+ châteaux (rareté, maps spéciales) ; commandants qui farment des waystones en temps réel à ta place.
- [O] Trésors de château : matériaux de reforge qui posent des mods « fractured » aléatoires (Sanguar Resin/Thread/Oil en campagne).
- [O] Vétérans +50 % Army Power, élites +100 % ; puissance ennemie endgame mini 1800.
- [G] Jusqu'à 3 commandants ; +1 % rareté par château tenu par ta faction [?].

Sources : https://allthings.how/path-of-exile-2-atlas-endgame-guide/ · https://aelegionbuilds.com/learn/death-penalty/ · https://mgn.gg/poe2/endgame-mapping-guide · https://maxroll.gg/poe2/resources/pinnacle-bosses
