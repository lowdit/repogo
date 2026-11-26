> Déplacé depuis `lowdit-brand/docs/PROFIL-SITE-REPORT.md` le 2026-11-26 (plan `lowtech-dev-method/plans/drafts/P-nettoyage-lowdit-01.md`) : un modèle vit dans le module qui le sert.

# Profil site — `report@v1`

> **Statut : PROPOSÉ** · YAML : [`../profiles/sites/report.v1.yaml`](../profiles/sites/report.v1.yaml) · contrat : [`../../lowtech-dev-method/docs/CONTRAT-TYPES-SITE-HUGO.md`](../../lowtech-dev-method/docs/CONTRAT-TYPES-SITE-HUGO.md).

## Rôle

Produire une **restitution HTML Brand** à partir de **données Observer** (et signaux crawl optionnels), **sans** site client Frago **ni** dossier mission Audit Kit.

Ce profil formalise ce que fait déjà **`lowdit-reports`** en recette `diag-flash` (mini-site Hugo).

## Architecture

```text
Observer (parc, observatory, crawl)
        ↓
lowdit-reports (Node — corps du rapport)
        ↓
.hugo/data/report.json + static/assets (Brand)
        ↓
hugo build → out/<parc>/diag-flash/<runId>/index.html
        ↓
manifest.json + check + preview ui-check
```

## Paramètres Hugo

Pas de `theme = [...]` : squelette [`lowdit-reports/hugo-skeleton`](../../lowdit-reports/hugo-skeleton/) avec `publishDir = '..'`.

Déclaration durable (si un jour le rapport devient un dépôt fixe) :

```toml
[params.lowdit]
  siteType = "report"
  view = "status-observatory"
```

## Brand (sans Audit Kit)

| Élément | Source |
| --- | --- |
| Tokens, base, compositions | `lowdit-brand` via `sync-assets.js` |
| Vue | `status-observatory.css` |
| Prose rapport | `product-doc.css` |
| Surcharge export | `lowdit-reports/assets/css/report-export.css` |

**Interdit :** embarquer `findings.json`, libellés `confirmed`, grilles NC — [`lowdit-brand/docs/AUDIT-ET-PATTERNS.md`](../../lowdit-brand/docs/AUDIT-ET-PATTERNS.md).

Les **reportIndicator** (compteurs, pills) sont de la **restitution**, pas des constats signés.

## Exemple reproductible

```bash
cd lowdit-reports
npm install
node src/cli.js run-diag-flash --parc franciliane-pilote-www
node src/cli.js check --run out/franciliane-pilote-www/diag-flash/<runId>
```

Ouvrir `index.html` en `file://` ou :

```bash
node src/cli.js preview --run out/franciliane-pilote-www/diag-flash/<runId>
```

## Équivalent `lowdit site init`

Aujourd’hui : les commandes ci-dessus **sont** l’init report@v1. Futur : `lowdit site init --type report --version 1` copiera `hugo-skeleton` + hook recette.

## Hors périmètre v1

PDF, portail pluriannuel, Frago, CMS, conversion automatique en mission kit.