# Analyse des Contributions Wikimedia — `Chado07`

Données synchronisées via les API officielles MediaWiki (`action=query`, `meta=globaluserinfo`, `list=usercontribs`, `list=users`) et mises en cache dans `data/wikimedia-cache.json` et `data/contributions-analysis.json`.

## 1. Synthèse globale vérifiée

- **Identifiant global** : `Chado07` (home wiki : `metawiki`)
- **Date de première inscription** : `2024-01-26T00:48:57Z`
- **Total des modifications globales** : **31 452** sur **22** projets Wikimedia actifs

## 2. Répartition par plateforme principale

| Plateforme | Domaine | Modifications totales | Date d'inscription | Statuts techniques | Créations `ns=0` (échantillon API) |
| :--- | :--- | ---: | :--- | :--- | ---: |
| Wikidata | `www.wikidata.org` | 11 696 | 2024-02-12 | `rollbacker` | 639 éléments |
| Wikipédia en français | `fr.wikipedia.org` | 9 094 | 2024-01-27 | `rollbacker`, `autopatrolled` | 347 articles |
| Wikipédia en fon | `fon.wikipedia.org` | 3 105 | 2024-01-27 | `autoconfirmed` | 722 articles |
| Wikiquote en français | `fr.wikiquote.org` | 2 862 | 2024-06-10 | `autoconfirmed` | 147 pages |
| Wikimedia Commons | `commons.wikimedia.org` | 2 631 | 2024-02-11 | `filemover` | — |
| Meta-Wiki | `meta.wikimedia.org` | 1 209 | 2024-01-26 | `autopatrolled`, `event-organizer` | 28 pages |
| Wikinews en français | `fr.wikinews.org` | 693 | 2024-06-09 | `autoconfirmed` | 57 pages |

Autres wikis documentés dans `globaluserinfo` : `enwiki` (65), `wikimaniawiki` (28), `enwikiquote` (26), `lnwiki` (11), `frwikisource` (9), `frwiktionary` (9), `specieswiki` (3), `testwiki` (3), `frwikivoyage` (2), `eewiki` (1), `eswiki` (1), `frwikiversity` (1), `gpewiki` (1), `itwiki` (1), `swwiki` (1).

## 3. Activité annuelle (sur les 7 plateformes principales récupérées)

- **2024** : 18 181 contributions récupérées (démarrage intensif multi-projets, Wikiconcours septembre 2024, campagne `#SheSaid`, `#ACW2024`, `#WAIMinBenin`)
- **2025** : 7 530 contributions récupérées (Programme AWA Inclusion & Justice Climatique, Wiki Loves Earth Bénin, Wikimania 2025)
- **2026** : 5 300 contributions récupérées (AWA Digitalise Youth 2026, Mentorat Africa Wiki Women, challenge #100Wikidays sur les scientifiques, couverture du FIG 2026)

*Note méthodologique : le nombre de modifications ne doit jamais être confondu avec le nombre d'articles créés. Les créations d'articles `ns=0` sont comptabilisées uniquement à partir du drapeau `new` de l'API `usercontribs`.*

## 4. Hashtags de campagnes détectés dans les résumés de modification

- `#SheSaid` : 379 occurrences (plus `#Shesaid` : 38)
- `#AWA-ICJ` : 263 occurrences (plus `#AWA-IJC` : 55)
- `#100Wikidays` : 117 occurrences
- `#ACW2024` / `#ACW` : 106 occurrences cumulées
- `#WPWP` / `#WPWPBJ` : 54 occurrences cumulées
- `#AWA-DY` : 26 occurrences
- `#WAIM2024InB` / `#WAIMinBenin` : 20 occurrences cumulées
