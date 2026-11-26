> Déplacé depuis `lowdit-brand/docs/COUCHES-SITE-PRINT.md` le 2026-11-26 (plan `lowtech-dev-method/plans/drafts/P-nettoyage-lowdit-01.md`) : un modèle vit dans le module qui le sert.

# Couches — sites CR / dossiers / print (Higo + Repogo)

> **Référence normative** pour publier plusieurs sites du même profil (association, collectif, observatoire) sans mélanger thème et identité org.  
> Complète `UNIVERS-COMPOSITION-SITES.md` (retiré le 2026-11-26), `ECOSYSTEME-THMES-ET-BRAND.md` (retiré le 2026-11-26), [`repogo/docs/PRINT.md`](../../repogo/docs/PRINT.md).

## Profil visé

Site **public léger** (navigation, listes, lecture écran) + **export PDF** (Paged.js) pour rapports, comptes rendus et courriers.

```toml
theme = ["higo", "repogo"]

[outputs]
  page = ["HTML", "print"]
```

Polices : copiées depuis **`lowdit-brand`** via `scripts/sync-brand.sh` (`static/assets/css/fonts.css` + `.woff2`) — voir écosystème brand.

---

## Schéma des couches

```text
┌─────────────────────────────────────────────────────────────┐
│  lowdit-brand (source) — tokens, fonts.css, typo de base    │
└──────────────────────────────┬──────────────────────────────┘
                               │
         ┌─────────────────────┴─────────────────────┐
         ▼                                           ▼
┌─────────────────┐                       ┌─────────────────┐
│  Higo           │                       │  Repogo         │
│  HTML écran     │                       │  sortie print   │
│  menus, SEO     │                       │  Paged.js       │
└────────┬────────┘                       └────────┬────────┘
         │                                         │
         └──────────────────┬──────────────────────┘
                            ▼
                 ┌──────────────────────┐
                 │  Site Hugo (repo)    │
                 │  content, data/orgs  │
                 │  peaux org, logos    │
                 │  archetypes, params  │
                 └──────────────────────┘
```

**Règle d’or :** tout ce qui cite un **nom d’association**, une **adresse légale**, une **couleur de marque** ou un **logo** reste dans le **site**. Repogo et Higo restent **réutilisables** entre orgs.

---

## Qui fait quoi (tableau)

| Couche | Dépôt | Responsabilité | Exemples |
|--------|--------|----------------|----------|
| **Marque transverse** | `lowdit-brand` | `--lowdit-*`, `@font-face`, logos de référence Lowdit | `assets/tokens/colors.css` |
| **Web** | `higo` | Layouts écran, menu, taxonomies, `params.custom_css` (peau **web** du site) | `list.html`, `single.html` |
| **Print générique** | `repogo` | Routage `document`, partials, CSS **structurels** | `pagejs.css`, `courrier.css`, `record.css`, `print/main.html` |
| **Site porteur** | repo du site | Markdown, métadonnées org, **peaux print par org**, logos statiques | voir arborescence ci-dessous |

### Ce que le site ne doit **pas** dupliquer

| Fichier / logique | Où ça vit |
|-------------------|-----------|
| `assets/css/courrier.css`, `record.css`, `pagejs.css` | **Repogo** |
| `layouts/_partials/print/main.html` (sauf surcharge ponctuelle) | **Repogo** |
| Partials `courrier.html`, `record.html` | **Repogo** |

### Ce que le site **doit** fournir pour chaque org utilisée

| Chemin | Rôle |
|--------|------|
| `data/orgs/{id}.yaml` | Nom, signataire (`sign`), couleurs, URL — consommé par `hugo.Data.orgs` |
| `assets/css/courrier/{id}.css` | Pied de page / `@page` courrier & CR (Paged.js) |
| `assets/css/print/{id}.css` | Variables `--repogo-*` et accents **rapport** (couverture + chapitres) |
| `static/images/courrier/{id}/logo.png` | Logo en-tête courrier / CR |
| `assets/css/{site}-theme.css` (optionnel) | **Uniquement écran** Higo (`params.custom_css`) |

Identifiant **`{id}`** : slug stable (`fne-ain`, `a11y-france`), identique partout.

---

## Paramètre `org`

- **`site.Params.org`** : org par défaut du site (ex. FNE Ain).
- **`page.Params.org`** : surcharge pour une page multi-org dans le même repo.
- **`org` ne choisit pas le type de document** — seulement la **peau** (classe `org-{id}` + CSS org).

Type de document : **`document`** (+ signaux courrier documentés dans [`PRINT.md`](../../repogo/docs/PRINT.md)).

---

## Arborescence type (nouveau site)

```text
mon-org-site/
├── hugo.toml              # theme, outputs, params.org, menus
├── content/               # sections + front matter
├── data/orgs/
│   └── mon-org.yaml
├── assets/css/
│   ├── mon-org-theme.css  # web Higo seulement
│   ├── courrier/
│   │   └── mon-org.css
│   └── print/
│       └── mon-org.css
├── static/images/courrier/mon-org/logo.png
├── archetypes/
│   ├── compte-rendu.md    # document: compte_rendu
│   └── letter.md          # document: letter
└── layouts/               # vide ou surcharges **exceptionnelles**
```

Référence concrète : dépôt **FNE** (`associations/fne/`).

---

## Checklist — nouveau site (même modèle que FNE)

1. Créer le repo Hugo, `theme = ["higo", "repogo"]`, `[outputs] page = ["HTML", "print"]`.
2. Copier les polices depuis **lowdit-brand** (`sync-brand.sh`) : `fonts.css` + `.woff2`.
3. Définir `params.org` et `data/orgs/{id}.yaml`.
4. Ajouter peaux `assets/css/courrier/{id}.css` et `assets/css/print/{id}.css`.
5. Déposer le logo `static/images/courrier/{id}/logo.png`.
6. Copier / adapter archetypes (`compte_rendu`, `letter`) avec `outputs: print`.
7. **Ne pas** copier les partials print depuis un autre site — utiliser Repogo.
8. Vérifier trois URLs `…/print.html` : rapport (sans `document` ou `report`), CR (`compte_rendu`), courrier (`letter`).

---

## Checklist — nouvel organisme (site multi-org)

1. Nouveau `data/orgs/{id}.yaml`.
2. Paire CSS `courrier/{id}.css` + `print/{id}.css`.
3. Logo static.
4. Pages concernées : `org: {id}` dans le front matter.

---

## Anti-patterns

| Problème | Conséquence | Correction |
|----------|-------------|------------|
| Logo ou mentions légales dans Repogo | Impossible de réutiliser le thème | Déplacer vers le site |
| `courrier.css` recopié dans le site | Divergence entre sites | Supprimer, ne garder que `courrier/{org}.css` |
| Override `print/main.html` pour une org | Fork par site | Peau CSS + `data/orgs` |
| `document: report` pour un CR de réunion | Couverture + TOC inutiles | `document: compte_rendu` (ou `cr` / `record`) |
| Cascades Hugo `cascade` sur `document` (Hugo 0.167+) | Erreurs de type Params | Mettre `document` sur chaque page ou archetype |

---

## Évolution (sans casser les couches)

- **Params structurés** (`letter:` YAML) : à implémenter **dans Repogo** avec rétrocompat params plats — le site ne change pas de dossiers.
- **Minigo** : coque liste + liens print pour sites « CR only » — le contenu et les peaux org restent identiques.
- **Renommage** `courrier.css` → `letter.css` : alias dans Repogo ; les sites gardent `assets/css/courrier/{org}.css` (peau org, pas le fichier de base).

---

*Dernière révision : 2026-10-09 — aligné sur Repogo `print/main.html` et site FNE.*
