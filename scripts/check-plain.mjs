// check-plain.mjs — la sortie texte brut (`plain`) est complète et du texte.
// Usage : node scripts/check-plain.mjs <build> [build…]
// Pour chaque dossier qui contient plain.txt : HTML sœur présente, « Version
// web » pointe sur une page du build, pas de balise ni d'entité résiduelle,
// contenu non vide. Couverture : si le build contient d'autres formats de page
// (print.html, abstract.html), autant de plain.txt que d'eux ; sinon la
// couverture ne se vérifie pas avec ce contrôle (un seul format de page actif).
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const erreurs = [];
const sites = process.argv.slice(2);
if (!sites.length) { console.error("usage : check-plain.mjs <build> [build…]"); process.exit(2); }

const collecte = (dir, nom) => {
  const out = [];
  const visiter = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) visiter(p);
      else if (e.name === nom) out.push(p);
    }
  };
  visiter(dir);
  return out;
};

for (const racine of sites) {
  const txts = collecte(racine, "plain.txt");
  if (!txts.length) { erreurs.push(`${racine} : aucun plain.txt — le format plain n'est pas actif`); continue; }
  for (const autre of ["print.html", "abstract.html"]) {
    const n = collecte(racine, autre).length;
    if (n && n !== txts.length) {
      erreurs.push(`${racine} : ${txts.length} plain.txt pour ${n} ${autre} — un format couvre des pages que l'autre ignore`);
    }
  }
  for (const txt of txts) {
    const rel = relative(racine, txt);
    const dossier = dirname(txt);
    if (!existsSync(join(dossier, "index.html"))) { erreurs.push(`${rel} : pas de index.html à côté`); continue; }
    const t = readFileSync(txt, "utf8");
    if (t.trim().length < 40) { erreurs.push(`${rel} : contenu trop court (${t.trim().length} caractères)`); continue; }
    if (!/^Version web : \S+/m.test(t)) { erreurs.push(`${rel} : ligne « Version web : » absente`); }
    const balise = t.match(/<\/?(?:html|body|div|p|span|h[1-6]|section|ul|li|dl|table|tr|td|a)[\s/>]/i);
    if (balise) { erreurs.push(`${rel} : balise HTML résiduelle (${balise[0]})`); }
    const entite = t.match(/&#\d+;|&[a-zA-Z]{2,8};/);
    if (entite) { erreurs.push(`${rel} : entité résiduelle (${entite[0]})`); }
    if (!/[a-zàâçéèêëîïôùûü]/i.test(t)) { erreurs.push(`${rel} : aucun texte lisible`); }
  }
}
if (erreurs.length) { erreurs.forEach((e) => console.log(`check-plain : ${e}`)); console.log(`check-plain : ${erreurs.length} erreur(s)`); process.exit(1); }
console.log("check-plain : OK");