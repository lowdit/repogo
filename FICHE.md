---
fiche: 1
nom: Repogo
une_phrase: "Une même page Hugo, à lire à l'écran et à imprimer en document paginé."
type: "Module Hugo print"
etat: "exampleSite prêt"
repose_sur: []
demo: "https://lowdit.github.io/repogo/"
fonctionnalites:
  - titre: "Ajouter un print à une page"
    dit: "Chaque page garde son adresse en ligne et gagne une version imprimable, à la même adresse, en un clic."
  - titre: "Choisir le modèle du document"
    dit: "Rapport, magazine ou courrier : la mise en page change, le contenu reste."
  - titre: "Écrire une fois"
    dit: "Le texte lu à l'écran est celui du document imprimé : pas de copie bureautique à maintenir à part."
  - titre: "Se poser sur n'importe quel site"
    dit: "Repogo s'ajoute à un site Hugo existant, quel qu'il soit ; il ne remplace ni ses pages ni sa navigation."
ne_fait_pas:
  - "Ne crée pas le contenu : il le met en page."
  - "N'est pas un site à part : la version imprimable vit à côté des autres."
  - "Ne garantit pas à lui seul l'accessibilité du PDF ou du papier : le statut du document se vérifie à part."
diagramme: "images/fiche-repogo.svg"
---

# Repogo

## À quoi ça sert

Un site Hugo existe déjà et se lit à l'écran. Repogo ajoute, **page par page**, une
version imprimable : le même contenu, mis en page comme un document papier. On l'utilise
quand une page doit aussi devenir **un rapport à archiver, un compte rendu à remettre,
une brochure ou un courrier** — sans recréer une version bureautique à la main, et sans
changer le site.

## Les fonctionnalités, en clair

- **Ajouter un print à une page** — chaque page garde son adresse en ligne et gagne
  une version imprimable, à la même adresse, en un clic.
- **Choisir le modèle du document** — rapport, magazine, courrier : la mise en page
  change, le contenu reste.
- **Écrire une fois** — le texte lu à l'écran est celui du document imprimé ; pas de
  copie à maintenir à part.
- **Se poser sur n'importe quel site** — Repogo s'ajoute à un site Hugo existant,
  quel qu'il soit ; il ne remplace ni ses pages ni sa navigation. Le kit Lowdit
  (polices, couleurs, contrastes) est un **plus** quand il est là, pas une condition.

## Ce que ce n'est pas

- Repogo **ne crée pas** le contenu : il le met en page.
- Ce n'est **pas un site à part** : la version imprimable vit à côté des autres pages.
- Il **ne garantit pas à lui seul** l'accessibilité du document : structure et ordre
  de lecture se vérifient à part.

## Le diagramme

![Repogo : une page Hugo vers l'écran et vers une version imprimable](images/fiche-repogo.svg)

*Une page de site Hugo ; Repogo en produit la lecture à l'écran et la version print.
Source : [`diagrams/fiche-repogo.json`](diagrams/fiche-repogo.json).*

## Ce qu'on peut en dire

- « On a un site ; on veut aussi des documents à imprimer. Repogo ajoute cette
  version page par page, sans refaire le site. »
- « Le contenu et la mise en page sont séparés : une même page peut devenir un
  rapport ou un magazine. »
- « Le texte n'existe qu'une fois : la page lue et le document imprimé sont le même. »
- « Si le kit Lowdit est déjà là, la charte et les contrastes sont réglés d'office. »
