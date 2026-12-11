# Repogo

Thème Hugo **print** (Paged.js) de l’écosystème Lowdit : rapports, comptes rendus, courriers.

| Doc | Contenu |
|-----|---------|
| [`docs/PRINT.md`](docs/PRINT.md) | Routage `document`, front matter, CSS, tests |
| [`docs/MODELE-RAPPORT.md`](docs/MODELE-RAPPORT.md) | Modèle `rapport` : rendu d'un rapport d'audit (données attendues) |
| [`docs/CSS-UNIVERS.md`](docs/CSS-UNIVERS.md) | CSS Lowdit, compositions et exceptions locales |
| [`docs/VISION.md`](docs/VISION.md) | Roadmap types (exam, Sligo, …) |
| [`docs/EVOLUTION-EDITORIALE.md`](docs/EVOLUTION-EDITORIALE.md) | Livre/fascicule : site porteur vs moteur print |
| [`docs/RESSOURCES-SITES-VENTE-LIVRE.md`](docs/RESSOURCES-SITES-VENTE-LIVRE.md) | Veille exemples sites vente/découverte livres (Shelf & Story, Mollat, …) |
| [`docs/PDF-MOTEURS-EVALUATION.md`](docs/PDF-MOTEURS-EVALUATION.md) | Paged.js, dompdf.js, Prince — décision PDF |
| [`docs/ACCESSIBILITE-PDF.md`](docs/ACCESSIBILITE-PDF.md) | Statuts de déclaration (automatisé d’abord) |
| [`docs/TICKET-PDF-EVAL-01.md`](docs/TICKET-PDF-EVAL-01.md) | Incrément POC dompdf.js |
| [`docs/COUCHES-SITE-PRINT.md`](repogo/docs/COUCHES-SITE-PRINT.md) | Séparation thème / site / org (multi-sites) |

Site type : `theme = "github.com/lowdit/repogo"` — repogo importe le kit (coque, CSS, marque).  
Exemple : `exampleSite-rapport/` (modèle `rapport`, le seul de la v1). `exampleSite/` (modèle `publisher`) ne se construit plus en v1.  
Peaux org et contenu dans le **repo site**, pas dans Repogo.
