# Modèle `rapport` — rendu d'un rapport d'audit

> **Statut : livré** (2026-12-03, fil 4a, étape R4 du cap). Démonstration :
> [`exampleSite-rapport/`](../exampleSite-rapport/) (données factices).
> **Ce que dit le rapport :** `lowdit-audit-kit/docs/GABARIT-RAPPORT-CLIENT.md`
> (sections, fiche, dénominateurs). **Qui écrit le site :**
> `lowdit-reports/docs/CONTRAT-GENERATEUR.md`. Ce document dit **ce que le
> modèle lit** : c'est l'entrée du générateur.

## 1. Partage des rôles

```text
Audit Kit (données)  →  lowdit-reports (écrit un site)  →  repogo `rapport` (rendu)
findings.json, scope      content/ + data/ + hugo.toml       gabarits, feuille du modèle
                                                             + lowdit-kit (coque, marque)
```

- Le site d'un rapport ne contient **que** `hugo.toml`, `go.mod`, `content/`
  et `data/` : ni `layouts/`, ni `assets/`, ni `static/`, ni HTML.
- Tout le rendu est ici (gabarits `layouts/rapport/`, partials
  `layouts/_partials/rapport/`, feuille `assets/css/views/rapport.css`) ; la
  coque, les jetons et la marque viennent du kit, importé par repogo.
- Rien n'est copié depuis lowdit-brand : l'ancien profil `report@v1`
  (squelette `hugo-skeleton`, `sync-assets.js`, `status-observatory`) est
  abandonné.

## 2. `hugo.toml`

```toml
locale = "fr"
disableKinds = ["taxonomy", "term", "rss"]   # un rapport n'a ni étiquettes ni flux
title = "<intitulé de la mission>"
theme = ["github.com/lowdit/repogo", "github.com/lowdit/lowdit-kit"]

[params.lowdit]
  model = "rapport"
```

- `theme` : chemins de modules Hugo. repogo importe le kit (C1) :
  `theme = "github.com/lowdit/repogo"` suffit ; lister le kit ne change rien.
- `locale` remplace `languageCode`, déprécié depuis Hugo 0.158.
- **Pas** de `[markup.goldmark.renderer] unsafe` : le HTML brut d'un texte
  de constat est omis au rendu (vérifié sur l'exemple, fiche `C-007`).
  repogo n'impose pas `unsafe` aux sites qui l'importent.
- `go.mod` : `module …` seul (un rapport client daté fige ses versions,
  décision C3 du contrat ; l'exemple de ce dépôt n'en fige aucune).

## 3. Pages (`content/`)

Front matter **en JSON**. Le gabarit est choisi par le **chemin** de la page,
jamais par un champ écrit par le générateur.

| Chemin | Section du gabarit | Front matter lu | Corps |
| --- | --- | --- | --- |
| `_index.md` | 1 · couverture | `title`, `mission`, `date` (AAAA-MM-JJ), `disclaimer`, `cascade: {"type": "rapport"}` | — |
| `synthese.md` | 2 · synthèse | `title` | facultatif, affiché avant les données |
| `parcours.md` | 3 · parcours et tâches | `title` | idem |
| `constats/_index.md` | 4 · constats (liste) | `title` | idem |
| `constats/<id en minuscules>.md` | 4 · fiche | champs du §4 ci-dessous, `weight` | `summary` (Markdown, sans HTML) |
| `plan.md` | 5 · plan de correction | `title` | idem |
| `annexes/_index.md` | annexes (liste) | `title` | — |
| `annexes/methode.md` | 6 · méthode | `title` | texte libre de méthode, puis les données |
| `annexes/declaration.md` | 7 · déclaration | `title` | idem |
| `annexes/non-publies.md` | 8 · non-publiés | `title` | idem |

- **`cascade`** dans `_index.md` est obligatoire : il donne le type
  `rapport` à toutes les pages (gabarits `layouts/rapport/`), sans masquer
  les gabarits du kit pour les autres sites.
- Une section absente reste dans le sommaire, sans lien ; une section vide
  le dit (« Aucun constat confirmé. », « Aucune piste de correction. »…).
- Ordre des fiches : `weight` (blocages, puis gravité, puis identifiant),
  calculé par le générateur.

## 4. Fiche constat (front matter)

Seuls ces champs sont affichés ; tout autre champ est ignoré.

| Champ | Affiché comme | Absent |
| --- | --- | --- |
| `id`, `criterion` | titre « Constat C-003 · critère 11.10 » | — (obligatoires) |
| `severity` | `critical` · `major` · `minor` · `low` → Critique · Majeure · Mineure · Faible ; texte libre (1.0.0) tel quel | vide |
| `blocking` | `essential-information` · `process` → « Bloquant : … » | rien |
| `page` | lien | « non renseigné » |
| `journeyId`, `journeyStep` | titres lus dans `parcours.json` | « hors parcours » |
| `impact`, `atEnvironment` | texte | ligne omise |
| `evidence` | chaîne (1.0.0) ou liste `[{type, text\|path}]` (1.1 ; `type` : `capture`, `dom`, `steps`, `text`) | « non renseigné » |
| `proofLevel` | `P1`…`P3`, **calculé par le générateur** (gabarit §5) | « non calculé » |
| `recommendation`, `patternRef`, `effort` (`S`·`M`·`L`), `owner`, `dueDate` | section « Correction » | « non renseigné » (motif : omis) |
| `lane`, `replication` | texte | omis |
| `auditor`, `decidedAt` | « Signé par …, le … » | « non renseigné » |

Les textes du front matter sont affichés en texte (échappés), pas en
Markdown.

## 5. Données (`data/rapport/`)

Fichiers JSON ; un fichier absent vaut « vide » (le rapport se construit et
le dit). `null` = non mesuré : **aucun taux n'est calculé sans ses deux
nombres** (gabarit §4) ; le modèle affiche « n … sur d (p %) — r non
testé(s) », ou « non mesuré ».

| Fichier | Forme attendue | Lu par |
| --- | --- | --- |
| `source.json` | `{schema, schemaVersion, sha256: {<fichier>: <hex>}, generatedAt, generator: {name, version}}` | pied de chaque page |
| `perimetre.json` | clés de `scope.yaml` telles quelles : `client`, `referential`, `level`, `auditor`, `plain_language_summary`, `sample: {strategy, justification, pages: [{url, title, tested}], limits: []}`, `coverage: {sampled_url_count, inventoried_url_count}`, `warnings: []`, `environment: []`, `aggregation`, `tools: [{name, role}]` | couverture, synthèse, méthode |
| `denominateurs.json` | `{pages: {tested, total}, parc: {sampled, inventoried}, parcours: {tested, declared}, parcoursBloques: {blocked, tested}, constats: {total, bySeverity: {critical, major, minor, low}}, nonPublies: {signal, rejected, aiSuggestion, outOfSample}}` | synthèse, non-publiés |
| `parcours.json` | `[{id, title, tested, blocked, steps: [{id, title, tested, findingIds: []}]}]` | parcours, synthèse, fiches |
| `non-applicables.json` | `[{id, criterion, page, summary, auditor, decidedAt}]` | déclaration |
| `plan.json` | `[{title, description, findingIds: [], effort, owner, dueDate, patternRef}]`, dans l'ordre de priorité | plan (groupé par effort), synthèse (3 premières) |

Synthèse, dans cet ordre : en clair (`plain_language_summary`), **ce qui
bloque** (parcours `blocked` et fiches `blocking`) avant tout compte,
constats par gravité, périmètre avec ses nombres, trois premières actions,
ce que le rapport ne dit pas (`sample.limits`, `warnings`, et la phrase fixe
« ni taux de conformité, ni score, ni classement »).

Journal des non-publiés : **des nombres seulement** (décision G1 proposée) ;
aucun texte de signal, de rejet ou de suggestion n'est lu.

## 6. Ce que repogo fournit

| Élément | Fichier |
| --- | --- |
| Inscription du modèle (accueil, feuille) | `data/lowdit/modules/repogo.yaml`, `modeles.rapport` |
| Couverture | `layouts/rapport/home.html` → `_partials/home/rapport.html` |
| Pages, rubriques | `layouts/rapport/single.html`, `list.html` |
| Sections, fiche, taux, gravité, sommaire | `layouts/_partials/rapport/*.html` |
| Pied (avertissement, source) | région `pied` du kit (`[params.lowdit.hooks.footer]` dans `config.toml`) |
| Feuille du modèle | `assets/css/views/rapport.css` (couche `modeles`, rôles et jetons seulement) |
| Libellés | `i18n/fr.yaml`, `i18n/en.yaml` (`rapport-*`) |
| Sortie texte brut | format de sortie `plain` (décision humaine 2026-12-15) : `_partials/plain/texte.html` + contrôle `scripts/check-plain.mjs` ; le **site choisit** (`[outputs] page = ["HTML", "plain"]` dans son `hugo.toml` ; le `[outputs]` du module ne se fusionne pas, et print/abstract restent à l'initiative du site) |

Accessibilité : sommaire en `nav` avec `aria-current`, titres hiérarchisés,
tableaux avec légende et en-têtes, région défilante focusable sur écran
étroit, gravité et blocage portés par le texte (la couleur double).

## 7. Pas encore

- **Rapport imprimé d'un seul tenant** (PDF des huit sections, Paged.js) :
  aujourd'hui, impression du navigateur page par page (`@media print` de la
  feuille). À faire dans repogo quand le gabarit G1–G6 sera validé.
- Construction de `exampleSite-rapport` en CI et dans `test-all.sh` : le
  workflow `hugo-pages` du kit ne construit qu'un site par dépôt, et la liste
  des sites de l'univers vit dans `lowdit-univers/univers.yaml`.
- `evidence[]` typée, `blocking`, `impact` : extensions 1.1 du schéma
  (Audit Kit) ; le modèle les affiche déjà quand elles sont présentes.
