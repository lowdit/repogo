# État du projet — Repogo

Dernière vérification : **2026-12-08** (revue d'alignement ; `./test-all.sh` du 2026-12-07 15:44, 46 verts / 4 rouges ; faits Git relevés le 2026-12-08). Décisions : `../lowtech-dev-method/DECISIONS.md` (D13 : registre unique). Cap : `../lowtech-dev-method/plans/drafts/P-cap-decembre-2026.md`.

Rôle : couche 5 : module de rapports et publications ; module de référence prévu pour R4.

## Faits vérifiés

- Branche `master`, dernier commit `67d3a13` (2026-12-07 14:03, impression), 1 commit non poussé, arbre propre.
- Tags : `pre-nettoyage` et `v0.1.0` à `v0.3.x` (liste complète : `git tag`) ; pas de `v1.0.0`.
- `data/lowdit/modules/repogo.yaml` présent. Pas de `contract/api.json`. `exampleSite` et `exampleSite-rapport` présents.

## Contrôles exécutés (2026-12-07, `./test-all.sh`)

- Verts : build `exampleSite` développement et production ; `check-coque` (12 pages avec coque, 12 sans : `reports/*/abstract` et `print`, non contrôlées).
- Budget CSS : 67 Ko pour un plafond de 72 (3 feuilles).
- Banc de cascade : 10 écarts sur 11 pages. Frontières : 0.

## Non exécuté ou non vérifié

- `./test-all.sh --render` (ui-check, rendu servi) ; lecteur d'écran et utilisateurs ; CI distante (GitHub Actions).
- Modèle `rapport` (D5) : existence et contenu non vérifiés ; gardes C1 à C7 : non identifiées dans `test-all.sh`.

## Écarts connus

- 2026-12-08 (non commité) : `data/lowdit/modules/repogo.yaml` déclare `product-doc` (`.doc-nav` de `_default/single.html`), depuis R2 (D21). Banc kit avant/après : 0 écart.
- K7 : pas de `contract/api.json`, donc pas de `check-public-api` pour ce module.

## Prochaine étape (cap)

R4 : `data/lowdit/modules/repogo.yaml` complet, modèle `rapport` qui remplit les régions, `exampleSite` à un seul thème (après R2 et R3).
