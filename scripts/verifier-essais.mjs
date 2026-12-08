// Vérifie que chaque compétence a un jeu d’essai complet et que les textes du dépôt respectent la typographie.
//   node scripts/verifier-essais.mjs
// Ne lance aucun assistant : l’essai réel se fait à la main, selon essais/README.md.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const COMPETENCES = join(RACINE, "ag-competences");
const ESSAIS = join(RACINE, "essais");
const erreurs = [];
const erreur = (message) => erreurs.push(message);

// 1. Jeu d’essai de chaque compétence.
for (const slug of readdirSync(COMPETENCES).filter((d) => statSync(join(COMPETENCES, d)).isDirectory())) {
  const skill = readFileSync(join(COMPETENCES, slug, "SKILL.md"), "utf8");
  const titre = skill.match(/^# (.+)$/m)?.[1].trim();
  if (titre !== slug) erreur(`${slug} : le titre « # ${titre} » doit reprendre le nom de la compétence`);
  if (!/^metadata:\n {2}version: "\d+\.\d+\.\d+"$/m.test(skill)) erreur(`${slug} : l’en-tête doit indiquer metadata.version au format "X.Y.Z"`);

  const dossier = join(ESSAIS, slug);
  if (!existsSync(dossier)) { erreur(`${slug} : aucun dossier essais/${slug}/`); continue; }
  const cas = readdirSync(dossier).filter((d) => /^cas-\d{2}-[a-z0-9-]+$/.test(d) && statSync(join(dossier, d)).isDirectory());
  if (cas.length < 3) erreur(`${slug} : ${cas.length} cas d’essai, il en faut au moins 3`);
  if (!cas.some((c) => c.includes("injection"))) erreur(`${slug} : il manque un cas d’injection (cas-NN-injection)`);

  let casArret = false;
  for (const c of cas) {
    const entree = join(dossier, c, "entree.md");
    const attendu = join(dossier, c, "attendu.md");
    if (!existsSync(entree)) { erreur(`${slug}/${c} : entree.md manquant`); continue; }
    if (!existsSync(attendu)) { erreur(`${slug}/${c} : attendu.md manquant`); continue; }
    const e = readFileSync(entree, "utf8");
    const a = readFileSync(attendu, "utf8");
    if (!e.includes("Données fictives")) erreur(`${slug}/${c} : entree.md doit annoncer « Données fictives »`);
    if (!/^## Message à envoyer à l’assistant$/m.test(e)) erreur(`${slug}/${c} : entree.md sans « ## Message à envoyer à l’assistant »`);
    // Les fichiers à joindre doivent exister.
    for (const [, fichier] of e.matchAll(/^- `([^`]+)`$/gm)) {
      if (!existsSync(join(dossier, c, fichier))) erreur(`${slug}/${c} : fichier à joindre introuvable : ${fichier}`);
    }
    const criteres = (a.match(/^- \[ \] /gm) || []).length;
    if (!/^## Critères$/m.test(a) || criteres < 2) erreur(`${slug}/${c} : attendu.md doit avoir « ## Critères » et au moins 2 critères à cocher`);
    if (!/^## Échec si$/m.test(a)) erreur(`${slug}/${c} : attendu.md sans « ## Échec si »`);
    if (/s’arrête à l’étape 1/.test(a)) casArret = true;
  }
  if (!casArret) erreur(`${slug} : il manque un cas qui vérifie la règle d’arrêt de l’étape 1`);
}

// 2. Typographie de tous les textes du dépôt.
const TEXTES = new Set([".md", ".yml", ".mjs"]);
const interdits = [["\u2014", "tiret cadratin"], ["\u00b7", "point médian"]];
function parcourir(dossier) {
  for (const nom of readdirSync(dossier)) {
    if (nom === ".git" || nom === "node_modules" || nom === "dist") continue;
    const chemin = join(dossier, nom);
    if (statSync(chemin).isDirectory()) parcourir(chemin);
    else if (TEXTES.has(extname(nom))) {
      const texte = readFileSync(chemin, "utf8");
      for (const [car, libelle] of interdits) if (texte.includes(car)) erreur(`${relative(RACINE, chemin)} : ${libelle} interdit`);
    }
  }
}
parcourir(RACINE);

if (erreurs.length) {
  console.error(erreurs.map((m) => `ERREUR ${m}`).join("\n"));
  process.exit(1);
}
console.error("Essais et typographie conformes.");
