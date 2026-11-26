> Déplacé depuis `lowdit-brand/docs/PROFIL-SITE-GAZETTE.md` et `GAZETTE-ET-NEWSLETTER.md` le 2026-11-26 (plan `lowtech-dev-method/plans/drafts/P-nettoyage-lowdit-01.md`) : un modèle vit dans le module qui le sert.

# Profil site — `gazette@v1`

> **Statut : PROPOSÉ** · YAML : [`../profiles/sites/gazette.v1.yaml`](../profiles/sites/gazette.v1.yaml) · contrat : [`../../lowtech-dev-method/docs/CONTRAT-TYPES-SITE-HUGO.md`](../../lowtech-dev-method/docs/CONTRAT-TYPES-SITE-HUGO.md) · cycle éditorial : [`repogo/docs/MODELE-GAZETTE.md`](MODELE-GAZETTE.md).

## Rôle

Publier un **numéro** (kiosque web + **print** Repogo) qui **oriente** vers des analyses à rédiger — **pas** une newsletter liste seule, **pas** un audit.

## Architecture

```text
Veille / édition (Markdown git)
        ↓
Site Hugo : Minigo (coque) + Repogo (print)
        ↓
Sync Brand → minigo + repogo (sync-brand.sh)
        ↓
document: gazette + gazette.css (Repogo, scopé body.gazette)
        ↓
HTML kiosque + sortie print
```

## Paramètres Hugo typiques

```toml
theme = ["minigo", "repogo"]

[params.lowdit]
  siteType = "gazette"
  model = "hub"            # navigation kiosque (minigo)

[params.lowdit.models.hub]
  sheet = "publisher"      # feuille de repogo — cf. lowtus
```

Front matter page :

```yaml
---
title: "…"
document: gazette
---
```

## Brand (sans Audit Kit)

| Couche | Responsabilité |
| --- | --- |
| Coque Minigo | Navigation, listes, tokens sync |
| Repogo `gazette.css` | Affichiste, colophon, colonnes print |
| Brand Core | Tokens partagés — **pas** de gabarit mission |

Caps bleues / mood « affiche marché » **restent** dans le template gazette Repogo — ne pas les généraliser dans `lowdit-base.css` ([`repogo/docs/MODELE-GAZETTE.md`](MODELE-GAZETTE.md) § direction visuelle).

## Exemple reproductible

**Pilote :** dépôt [`lowtus`](../../lowtus/).

```bash
cd lowtus
# depuis la racine workspace :
../../bin/serve-hugo test lowtus

hugo -s . -d /tmp/lowtus-gazette-proof
# Numéro public : content/gazette-decideurs/*.md (draft: false en prod)
```

Références prod : [`lowtus/docs/MISE-EN-PROD.md`](../../lowtus/docs/MISE-EN-PROD.md), [`lowtus/docs/MODE-DEV-PROD.md`](../../lowtus/docs/MODE-DEV-PROD.md).

**Nouveau site gazette (sans constructeur v1)** :

1. Partir de [`lowtech-dev-method/templates/site-packs/comptes-rendus/`](../../lowtech-dev-method/templates/site-packs/comptes-rendus/) ou cloner la structure `lowtus/content/gazette-*`.
2. `sync-brand.sh` sur **Minigo** et **Repogo** ([`lowdit-kit/docs/CSS.md`](../../lowdit-kit/docs/CSS.md)).
3. Renseigner `siteType = "gazette"` et sections selon `gazette.v1.yaml`.

## Équivalent `lowdit site init`

Cible : `lowdit site init --type gazette --version 1 --dest ./ma-gazette`.

Aujourd’hui : pack manuel + profil YAML + `hs test` — **pas** de plugin ni générateur universel (hors incrément).

## Distinction newsletter

| | Newsletter | Gazette (ce profil) |
| --- | --- | --- |
| Lecture | Liste cliquable | Numéro print / kiosque |
| Moteur | Higo / layout liste | Minigo + Repogo `document: gazette` |

## Hors périmètre v1

ESP / mail auto, paiement, Fromago, Frago, findings mission, génération gazette sans relecture humaine.

---

# Gazette et newsletter — deux formats dans le cycle

> **Statut :** référence (2026-10-29, v3).  
> **Rôle :** deux **formats de publication** sur la chaîne veille → analyses.  
> Process triage : [`PROCESS-REVUE-VEILLE.md`](../../lowtech-dev-method/intelligence/PROCESS-REVUE-VEILLE.md).  
> Rails blog : [`INTENTION-CERVEAU-EDITORIAL-ET-RESOURCES.md`](../../bertrandkeller.github.io/docs/INTENTION-CERVEAU-EDITORIAL-ET-RESOURCES.md).  
> Hébergement d’un site autonome : [`lowtech-dev-method/docs/SITE-AUTONOME-SECOND-BUILD.md`](lowtech-dev-method/docs/SITE-AUTONOME-SECOND-BUILD.md).

---

## Les deux formats (critère)

| | **Newsletter** | **Gazette** |
| --- | --- | --- |
| **Nature** | Une **liste à relire**, genre **queue** | Le **pont** entre l’analyse d’un lien et les **analyses à créer** |
| **Traitement** | Liens + résumé **non amélioré** | On **résume et on réinterprète** (voix, verdict, fil) |
| **Lecture** | HTML interactif : on clique, on revient à la liste | Papier / print : le numéro se suffit |
| **Cousin interne** | `QUEUE.md` | Édition `editions/*.md` + Repogo `document: gazette` |
| **Ne fait pas** | La thèse, le papier | Remplacer l’analyse longue (`analyse/`, `auditeur/`, `papers/`) |

A11Y Weekly est une **newsletter** (liste). La gazette n’en est pas une version « plus jolie » : elle **oriente** ce qui doit devenir une analyse.

Thèmes possibles dans les deux. Ça ne fusionne pas les fichiers.

---

## Cycle (de la source au document)

Figure : [`cycle-veille-publication.svg`](../../lowtech-dev-method/docs/diagrams/export/cycle-veille-publication.svg) · [HTML](../../lowtech-dev-method/docs/diagrams/export/cycle-veille-publication) · légende : `docs/diagrams/README.md` (retiré le 2026-11-26).

```text
Sources → :mveille → analyse de lien
              ├─ archive · radar / NEXT
              ▼
         Newsletter (queue à relire)
              ▼
         Gazette (pont, print)
              ▼
         Analyses à créer
```

La gazette **n’est pas** l’analyse. Elle dit : ce lien, vu avec les autres, **mérite** un texte (et lequel). L’analyse est le document qu’on **doit créer** ensuite (humain, skill rédaction, rail Analyses).

---

## Documents de publication à créer

Figure catalogue : [`formats-publication-veille.svg`](../../lowtech-dev-method/docs/diagrams/export/formats-publication-veille.svg).

| Document | Rôle | Où |
| --- | --- | --- |
| **Newsletter** | Liste de liens à relire | QUEUE → HTML / mail |
| **Gazette** | Pont print vers l’analyse | `editions/*.md` + Repogo |
| **Forge univers** | Brouillon synthèse veille (Lowdit) | `revues/gazette-technique/` · [`GAZETTE-TECHNIQUE-UNIVERS.md`](../../lowtech-dev-method/intelligence/GAZETTE-TECHNIQUE-UNIVERS.md) |
| **Parutions Lowtus** | Numéros **figés** (veille univers, rapports) | `revues/parutions-lowtus/` · [`MARQUE-TROIS-PILIERS.md`](../../lowtech-dev-method/intelligence/MARQUE-TROIS-PILIERS.md) · cible **lowtus.fr** |
| **Note** | Courte, matière pour rédiger plus tard | `dossiers/<slug>/notes/` |
| **Analyse** | Texte long, thèse | `analyse/`, `auditeur/` |
| **Paper** | Synthèse versionnée | `papers/` |
| **Fiche** | Pédagogie 10–15 min | `accessibility-courses/…/fiches-tendance/` |
| **Présentation** | Deck en ligne | Sligo |
| Ressource | Lien ou traduction conservée | `articles/` |
| Radar / archive | Mémoire interne, **pas** un numéro | `RADAR-SUJETS.md`, `VEILLE-*.md` |

Lowdit **génère** newsletter et gazette. Notes, analyses, papers, fiches et présentations se **composent** (rédaction ou Sligo). Pas de fichier hybride liste + thèse.

---

## Génération (capacité, pas module)

| Format | Moteur | Sortie |
| --- | --- | --- |
| Newsletter | Liste Markdown / layout Higo | Page + mail cliquables |
| Gazette | Canon [`GUIDE-NEWSLETTER-EDITIONS.md`](../../bertrandkeller.github.io/docs/GUIDE-NEWSLETTER-EDITIONS.md) + `document: gazette` | PDF / print · profil site [`repogo/docs/MODELE-GAZETTE.md`](MODELE-GAZETTE.md) |
| Note | Dossier recherche | Matière courte → analyse plus tard |
| Analyse / paper | Process recherche + rail Analyses | Article / working paper |
| Fiche | `accessibility-courses` | Cours 10–15 min |
| Présentation | Sligo | Deck en ligne |

Canal (ESP, second build, inscription) : **tuyau**, indifférent au format. Fromago n’y entre pas.

Pilote BK : gazette (kiosque / feuille payante). Newsletter = la queue rendue relisible. Analyses = ce que la gazette a désigné.

---

## Direction visuelle — style « papier » (référence)

> **Référence mood (pas charte à copier) :** [Sea Harvest — contact](https://www.seaharvest.net.au/contact/) · [accueil](https://www.seaharvest.net.au/)  
> Canon motion texture : [`MOUVEMENT.md`](MOUVEMENT.md) (grain SVG) · typo [`../brand/TYPO-COLOR-REFERENCES-IA.md`](../brand/TYPO-COLOR-REFERENCES-IA.md).

| Emprunter | Déclinaison Lowdit lowtech |
| --- | --- |
| **Colophon date** en tête (« vendredi … ») — rappel numéro de gazette | `time` ou meta édition dans le hero Repogo `document: gazette` |
| **Hiérarchie affichiste** : petit label → titre fort → sous-titre (caps mesurés) | Display + intertitres ; pas tout le site en majuscules |
| **Blocs utilitaires** (horaires, contact, colonnes) lisibles comme une **affiche marché** | Grille CSS, filets, aplats crème / bleu **accent** (Repogo ou accent produit) |
| **Ton éditorial** « du producteur au lecteur » (prose courte) | Voir `VUES-PREMIUM` publisher / thinktank — contenu réel, pas décor |
| **Texture papier** très légère | `feTurbulence` § catalogue grain **statique** si `reduce` ; pas animation obligatoire |

| Ne pas reprendre | Pourquoi |
| --- | --- |
| Identité poissonnerie / photos stock | Hors univers Lowdit |
| Thème WordPress, assets lourds | Hugo + CSS tokens |
| Caps + bleu sur toute la coque Minigo | Réservé au **template gazette** / édition print |

**Usage agent :** [Sea Harvest](https://www.seaharvest.net.au/contact/) + fiche **Message Ukraine** ([registre § typo-color](../brand/REFERENCES-DESIGN-SKILLS-ET-SITES.md#patterns-pédagogiques--typo-aplats-one-page)) pour **composition** ; implémentation dans la vue édition gazette, pas le DS global.

**Incrément essai (pas copie) :** [`P-gazette-layout-01`](../../lowtech-dev-method/plans/archived/P-gazette-layout-01.md) — styles sur `gazette.css` + édition échantillon ; checkpoint « gazette Lowdit » obligatoire.
