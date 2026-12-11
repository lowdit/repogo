# repogo
Le module Hugo qui met en page un rapport d'audit : lecture à l'écran, version imprimable paginée et résumé · Couche : 5 (module) · Statut : périmètre v1 (branche `v1`) · Dépend de : lowdit-kit

## À quoi ça sert
Un site Hugo contient des pages ; repogo y ajoute le modèle `rapport` (les constats, la page de preuve et de correction, les annexes).
Chaque page sort en HTML, en `print` (document paginé pour **Paged.js**, la bibliothèque qui découpe en pages imprimables) et en `abstract` (résumé en format carré).
Il importe le kit (`config.toml`) : coque, CSS et marque viennent de là. Ses feuilles sont déclarées dans `data/lowdit/modules/repogo.yaml`.
La v1 ne garde que le modèle `rapport` ; `publisher` reste sous l'étiquette `avant-refonte`.
Ne fait pas : le contenu (lowdit-reports l'écrit), ni les peaux d'organisation (elles vivent dans le dépôt du site).

## Lancer
Depuis `.refonte/repogo/exampleSite-rapport` (rapport factice de démonstration) :
- `HUGO_MODULE_WORKSPACE=../../hugo.work hugo --noBuildLock -d /tmp/rb1` : marque Lowdit (lancé, sortie 0).
- `HUGO_MODULE_WORKSPACE=../../hugo.work hugo --noBuildLock --config hugo.toml,hugo.terre.toml -d /tmp/rb2` : marque Terre (lancé, sortie 0).
- Export PDF par Paged.js : non vérifié.

## Vérifier
Après les deux constructions, depuis `.refonte/lowdit-kit` :
- `node scripts/check-demonstration.mjs ../repogo/data/lowdit/modules/repogo.yaml /tmp/rb1 /tmp/rb2` écrit « parcours « rapport » : fiche valide, 5 pages × 2 marques conformes ».
- `node scripts/check-coque.mjs /tmp/rb1` écrit « 0 manque(s) » (13 pages avec coque).

## Ne pas faire
- Ne pas poser de `<link>` ni de `<style>` dans un gabarit : les feuilles se déclarent dans `repogo.yaml` (règle F5).
- Ne pas recopier un fichier du kit ici : corriger le kit.
- Ne pas mettre de contenu ni de peau d'organisation dans ce dépôt : ils vont dans le dépôt du site.
- Ne pas construire `exampleSite/` : il échoue (shortcode `mermaid` retiré du kit v1).
- Ne pas rendre le modèle `publisher` sans décision humaine.

## Où reprendre
- État : `lowtech-dev-method/plans/ETAT.yaml`, étapes R4 (`classes-hors-composants`, `module-seul`) et KitV1.
- À lire d'abord : `data/lowdit/modules/repogo.yaml`, `docs/MODELE-RAPPORT.md`, `docs/PRINT.md`.
- Dettes : `exampleSite/` cassé ; `docs/` décrit encore d'autres modèles que `rapport` (non vérifié) ; un lien `repogo` suivi par git pointe vers l'ancien dépôt (le README ne s'en sert plus).
