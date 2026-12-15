# Changelog — repogo

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions
SemVer. Chaque entrée dit **quoi · où · migrer**. « Non publié » = ce que
reçoivent les sites qui suivent `main`. Politique :
`lowtech-dev-method/docs/TAGS-MODULES-HUGO.md`.

## Non publié

- **Ajouté : format de sortie `plain` · `config.toml` (`[outputFormats.plain]`), `layouts/_partials/plain/texte.html`, `layouts/_default/single.plain.txt` et `layouts/rapport/single.plain.txt` · contrôle `scripts/check-plain.mjs` (branché dans `test-all` par lowdit-univers) · migrer : le site choisit (`[outputs] page = ["HTML", "plain"]` dans son `hugo.toml` ; le `[outputs]` du module ne se fusionne pas, et print/abstract restent à son initiative).** Sortie texte brut d'une page : même contenu que la page HTML, sans moteur de rendu ni CSS — une cellule de tableau par « | », liens « texte (URL) », entités décodées, blancs compactés. Décision humaine 2026-12-15 (Inbox). L'EPUB reste au radar, sans cas client.

- **Retiré : modèle `publisher` · `layouts/_partials/home/publisher.html`, `[params.lowdit.models.publisher]` de `config.toml` ; `layouts/index.html` retombe sur `home/rapport.html` · migrer : aucun consommateur dans le périmètre v1.** Le modèle `publisher` n'est pas emporté en v1 (liste d'emport du 2026-12-10) ; il reste sous l'étiquette `avant-refonte`. Build du rapport inchangé (mêmes fichiers, `diff -r` vide). `exampleSite/` (modèle `publisher`) reste : `.github/hugo-site-dir` le désigne, décision humaine.
- **Retiré : Terre de démonstration · `exampleSite-rapport/marques/terre.yaml`, `exampleSite-rapport/hugo.terre.toml` · migrer : aucun consommateur ; reprendre via PORTEFEUILLE.** Le parcours `rapport` passe de 2 marques à une (`demonstration.marques: [lowdit]`) : décliner des marques est un chemin annexe (décision du 2026-12-12).
- **Échelle fermée du kit (R3t2).** Les feuilles lisent les pas restants : `--lowdit-type-sm-1|2|3` → `--lowdit-type-sm` (`courrier-screen.css`, `gazette-screen.css`, `pagejs-screen.css`), `--lowdit-font-size-sm|lead` → `--lowdit-type-sm|md` (`views/rapport.css`). **Migrer :** rien.
- **Largeurs du kit renommées.** `rapport.css` lit `--lowdit-width-large` ; `home/publisher.html` passe `data-width="full"` à `large` ; `largeur: default` devient `standard` dans `repogo.yaml`. **Migrer :** rien.
- **`FICHE.md` au gabarit du plan de recentrage** (une page, cinq rubriques : à quoi ça sert, lancer, vérifier, ne pas faire, où reprendre). Retiré : l'ancien en-tête YAML, le diagramme `images/fiche-repogo.svg` et sa source `diagrams/fiche-repogo.json` ; aucun gabarit ni contrôle ne les lisait. **Migrer** : rien.
- **R5a K1d : galerie de rubrique et couverture sur la carte unique du kit.** `modeles.publisher.galerie` et `modeles.rapport.galerie: lowdit` (`data/lowdit/modules/repogo.yaml`) : la liste de rubrique rend `lowdit-card` avec visuel ; la couverture de l'accueil est un `[data-visual]` autonome (`publisher.css`, `home/publisher.html` sans `catalog/styles`) ; feuille `components/card-visual` déclarée. Visible : titre de carte plus grand, sans puces, survol −1 px. **Migrer** : rien.

### Cassé (2026-12-03, fil 4a)

- **repogo importe le kit** (C1) : un site déclare `theme =
  "github.com/lowdit/repogo"` seul. Où : sites en dossier `themes/` (blog,
  sites clients) : le kit doit y être trouvé sous
  `themes/github.com/lowdit/lowdit-kit`. Migrer : lien vers le kit, ou
  passer en modules Hugo.
- **Accent de module retiré** (D7) : `--lowdit-accent-repogo` → rôle
  `--lowdit-color-accent` (violet au lieu du bleu `#2F6BFF`). Où : accueil
  publisher, liens d'export. `--print-accent` (lu, jamais défini) retiré :
  surcharger `--repogo-accent` dans `css/courrier/<org>.css`.
- **Feuilles d'écran de l'impression** (`pagejs-`, `courrier-`,
  `gazette-screen.css`) chargées en `media=all` avec `data-pagedjs-ignore`,
  règles d'écran sous `@media screen`. Où : un site qui lie ces feuilles
  lui-même. Migrer : même chargement.

### Cassé (2026-12-04, palier 1)

- **Les feuilles d'impression se déclarent** (F5) : `layouts/_partials/print/main.html`
  ne pose plus aucun `<link>` ; il appelle `lowdit/document-feuilles` avec les
  documents `repogo/courrier`, `repogo/compte-rendu`, `repogo/gazette`,
  `repogo/rapport`, `repogo/abrege`, déclarés dans
  `data/lowdit/modules/repogo.yaml` (`quand.formats: [print]`, plus `abstract`
  pour le rapport). Où : sorties `print` et `abstract`. Migrer : un site qui
  surcharge `print/main.html` doit appeler ce partial ; ses feuilles
  `css/print/<org>.css` et `css/courrier/<org>.css` sont lues comme avant.
  Les liens sont désormais minifiés avec empreinte (`/css/pagejs.min.<hash>.css`),
  les polices viennent de la feuille `fonts` du kit (au lieu d'un lien vers
  `/assets/css/fonts.css`), et l'ordre est : polices, feuilles du document,
  admonitions, puis feuille d'organisation et feuille d'écran.

### Corrigé (2026-12-04, palier 1)

- **Abrégé (`abstract.html`) vide** : le gabarit ne reconnaissait le rapport que
  pour la sortie `print` ; l'abrégé n'avait ni couverture, ni feuilles. Il
  rend maintenant la couverture (et le carrousel s'il est demandé) avec
  `pagejs.css` et `pagejs-rs.css`.

### Ajouté (2026-12-03, fil 4a)

- **Modèle `rapport`** : rendu d'un rapport d'audit écrit par lowdit-reports
  (site de données seules). Entrée attendue : `docs/MODELE-RAPPORT.md` ;
  exemple : `exampleSite-rapport/`.
- **Feuille déclarée `repogo/lecture`** (couche `modeles`) : reprend
  `.repogo-toc` du kit (règle dépréciée côté kit, à retirer).
- `_default/single.html` pose les régions `ouverture`, `corps`, `marge` ;
  masque déclaré (`masque:`, F4). L'accueil suit `modeles.<nom>.accueil`.

### Retiré (2026-12-03, fil 4a)

- 0 `!important`, 0 `<style>` en ligne : couleurs de Chroma retirées avant la
  pagination des rapports, priorité par spécificité ailleurs.

### Cassé

- **Classe de modèle renommée** : la feuille `assets/css/views/*.css` cible
  `.lowdit--model-<feuille>` (posée par le kit) au lieu de `.lowdit--view-<feuille>`.
  Où : CSS d'un site qui ciblait `.lowdit--view-*`. Migrer : renommer à l'identique.
- **`catalog/section-gallery` retiré** (copie du kit) : le tri par date et
  l'absence de résumé sont des réglages du modèle `publisher`
  (`gallerySort`, `gallerySummary`). Titres de cartes en `h2`.
  Retiré aussi : `exampleSite/layouts/shortcodes/mermaid.html` (copie du kit).
- **Retiré : `content/`** (`_index.md`). Hugo monte le contenu d'un
  thème chez chaque site qui l'importe : ces pages arrivaient chez tous les
  consommateurs ; il déclarait une sortie `pagejs` qui n'existe plus.
  Où : un site qui comptait sur l'accueil ou la page d'erreur du module.
  Migrer : écrire `content/_index.md` dans le site ; la page introuvable vient
  désormais du kit (`404.html`).
- **Plus de copies de la marque dans repogo** (jetons, base, composants, vues,
  partials de coque) : elles sont servies par `lowdit-kit`.
  Où : un site qui charge repogo **sans** `lowdit-kit` ni minigo.
  Migrer : ajouter le kit en dernier dans la liste des thèmes,
  `theme = ["github.com/lowdit/repogo", "github.com/lowdit/lowdit-kit"]`
  (ou garder minigo, qui l'apporte).
- **Classes `minigo-*` renommées `lowdit-*`** dans les gabarits (4 classes,
  correspondance 1:1).
  Où : CSS ou JS d'un site qui cible `.minigo-*`. Pas d'erreur au build : le
  style ne s'applique plus.
  Migrer : remplacer `minigo-` par `lowdit-` dans les sélecteurs du site.

### Ajouté

- **Inscription par données** : `data/lowdit/modules/repogo.yaml` (régions
  remplies, modèle servi et sa feuille), lu par le kit (`lowdit/modules`) ;
  remplace la table `[params.lowdit.models.*]` de la config du module
  (`home`, `sheet`). Un site garde la main par `[params.lowdit.models.<m>]`.
  Rien à migrer côté site.

- Modèle `publisher` déclaré (`[params.lowdit.models.publisher]`).
- Feuille du modèle `assets/css/views/publisher.css`, venue de `lowdit-kit` (même
  chemin : transparent).
- `layouts/index.html` : l'accueil éditorial (`home/publisher`) s'affiche
  aussi sans minigo.
- `exampleSite` fonctionne sans minigo : `theme = ["github.com/lowdit/repogo", "github.com/lowdit/lowdit-kit"]`.

### Corrigé

- `publisher.css` lit les rôles du kit (`--lowdit-color-*`) au lieu de la palette
  Lowdit : une marque déclinée s'y applique. Même rendu pour Lowdit.

## v0.5.1

Dernière version distribuée avec des copies de la marque Brand. Historique antérieur : `git log`.
