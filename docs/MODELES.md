# Modèles de repogo

> Déplacé depuis `lowdit-brand/brand/VUES-PREMIUM.md` le 2026-11-26 (plan `lowtech-dev-method/plans/drafts/P-nettoyage-lowdit-01.md`) : un modèle vit dans le module qui le sert.

## Vue `publisher` (Repogo, édition)

**Rôle :** maison d’édition / catalogue de publications — le lecteur doit sentir **curated shop**, pas une liste de fichiers.

**Premium =**

- **Hiérarchie éditoriale :** une parution ou un dossier **mis en avant** (titre long, auteurs, accroche, actions lire / imprimer) ; le catalogue en dessous en grille régulière.
- **Couvertures :** traitées comme **objets éditoriaux** (ratio livre, image ou visuel catalog soigné, ombre légère, bord net) — comparable à une librairie en ligne professionnelle (ex. catalogues éditoriaux type Smashing, Bayard, etc.) **sans copier** leur charte.
- **Couleur :** crème + blanc ; accent **bleu Repogo** sur liens et détails ; nuit pour titres et navigation.
- **Rythme :** colonnes asymétriques sur l’accueil (texte / visuel), grille plus dense ensuite.

**Non requis (accueil catalogue) :** perspective 3D lourde, défilé automatique, bandeau dégradé sans contenu.

### Fiche vente **pleine page** (un titre)

Pour **une parution** (vente ou découverte), en plus du catalogue sobre :

- **Sections `min-height` généreux** : un **aplat de couleur** par bloc (couleur issue du livre ou accent Repogo), pas un dégradé décoratif.
- **Jeu de tailles** : display très grand + corps calme (`clamp()`), quelques mots-clés en petit (ISBN, format).
- **Objet central :** couverture grande (CSS `book-container` ou image ratio 2/3) ; aperçu **2–4 spreads** max en images statiques.
- **CTA discret** : « Lire » / « Acheter » / « Télécharger » — un bouton primaire, pas dix.
- **Motion légère** : transition couverture au survol, fade d’entrée section (`prefers-reduced-motion` → statique).

Références arbitrées : [`REFERENCES-DESIGN-SKILLS-ET-SITES.md`](REFERENCES-DESIGN-SKILLS-ET-SITES.md) § *Vente livre pleine page*.

---

ADN commun et choix d'un modèle : règle `hugo.modele-un-mot` de `lowdit-kit/data/lowdit/regles.yaml`.
