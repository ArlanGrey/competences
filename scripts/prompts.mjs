// Construit le prompt à copier de chaque compétence à partir de son SKILL.md, qui reste la seule source.
//   node scripts/prompts.mjs <competence>     affiche un prompt (à envoyer vers pbcopy pour le copier)
//   node scripts/prompts.mjs --out <dossier>  écrit <dossier>/prompts.json, le prompt de premiers pas
//                                             et <dossier>/fiches/ (la liste, un fichier par compétence)
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = join(dirname(fileURLToPath(import.meta.url)), "..");
const DOSSIER = join(RACINE, "ag-competences");
const PREMIERS_PAS = join(RACINE, "premiers-pas.md");
// Adresses prévues des fiches sur le site ; le Markdown produit en fournit le contenu.
const FICHES_URL = "https://arlangrey.com/fr/competences";
const ETAPE_1 = "1. Vérifier d’abord ce dont la compétence a besoin.";

// Un prompt collé arrive sans déclencheur « À utiliser quand » : il demande d’emblée d’appliquer le déroulé.
const INTRO =
  "Applique le déroulé ci-dessous pendant cette conversation. Commence à l’étape 1 et demande-moi ce qu’il te faut et que je ne t’ai pas encore donné, comme le modèle de document ou le compte rendu.\n\n";

function charger(slug) {
  const texte = readFileSync(join(DOSSIER, slug, "SKILL.md"), "utf8");
  const entete = texte.match(/^---\n([\s\S]*?)\n---\n/);
  if (!entete) throw new Error(`${slug} : SKILL.md n’a pas d’en-tête YAML`);
  const champ = (cle) => {
    const valeur = entete[1].match(new RegExp(`^${cle}:\\s*(.+)$`, "m"))?.[1].trim();
    return valeur?.startsWith('"') ? JSON.parse(valeur) : valeur;
  };
  if (champ("name") !== slug) throw new Error(`${slug} : le name de l’en-tête vaut « ${champ("name")} »`);
  if (champ("license") !== "MIT") throw new Error(`${slug} : l’en-tête doit indiquer license: MIT`);
  const description = champ("description");
  // Seules les valeurs sur une ligne sont lues ; un bloc YAML (> ou |) sortirait sous forme de marqueur.
  if (!description || /^[>|]/.test(description)) throw new Error(`${slug} : l’en-tête doit avoir une description sur une ligne`);
  if ([...description].length > 200) throw new Error(`${slug} : la description dépasse 200 caractères`);
  if (/\u2014/.test(texte)) throw new Error(`${slug} : tiret cadratin interdit`);

  const corps = texte.slice(entete[0].length).trim();
  const lignes = corps.split("\n");
  const debut = lignes.findIndex((l) => l.startsWith(ETAPE_1));
  const fin = lignes.findIndex((l, i) => i > debut && l.startsWith("   Requis :"));
  if (debut < 0 || fin < 0) throw new Error(`${slug} : l’étape 1 n’est pas la vérification des accès`);

  return {
    slug,
    description,
    prompt: INTRO + corps + "\n",
    etape1: lignes.slice(debut, fin).join("\n"),
    // La phrase « Requis : » et la phrase « Facultatif : », sans les règles d’arrêt qui suivent.
    applications: lignes[fin]
      .trim()
      .split(/(?<=\.) /)
      .filter((phrase) => /^(Requis|Facultatif) :/.test(phrase))
      .join(" "),
  };
}

function toutCharger() {
  const competences = readdirSync(DOSSIER, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => charger(e.name))
    .sort((a, b) => a.slug.localeCompare(b.slug));
  // Toutes les compétences portent la même étape 1 ; repérer une copie qui s’en écarte.
  const ecarts = competences.filter((c) => c.etape1 !== competences[0].etape1);
  if (ecarts.length) {
    throw new Error(`l’étape 1 diffère de ${competences[0].slug} dans : ${ecarts.map((c) => c.slug).join(", ")}`);
  }
  return competences;
}

const [arg, sortie] = process.argv.slice(2);
const competences = toutCharger();

if (arg === "--out" && sortie) {
  mkdirSync(sortie, { recursive: true });
  const prompts = competences.map(({ slug, description, prompt }) => ({ slug, description, prompt }));
  writeFileSync(join(sortie, "prompts.json"), JSON.stringify(prompts, null, 2) + "\n");
  copyFileSync(PREMIERS_PAS, join(sortie, "premiers-pas.md"));

  const fiches = join(sortie, "fiches");
  mkdirSync(fiches, { recursive: true });
  for (const { slug, prompt } of competences) writeFileSync(join(fiches, `${slug}.md`), prompt);
  const liste = competences.map(
    ({ slug, description, applications }) =>
      `## ${slug}\n\n${description}\n\n${applications}\n\nDéroulé complet : ${FICHES_URL}/${slug}/\n`,
  );
  writeFileSync(
    join(fiches, "catalogue.md"),
    "# Compétences Arlan Grey\n\nChaque compétence s’exécute dans votre assistant IA. « Requis » liste ce dont elle a besoin.\n\n" +
      liste.join("\n"),
  );
  console.error(`${prompts.length} prompt(s), premiers-pas.md et fiches/ écrits dans ${sortie}`);
} else {
  const competence = competences.find((c) => c.slug === arg);
  if (!competence) {
    console.error("Usage : node scripts/prompts.mjs <competence> | --out <dossier>");
    console.error(`Compétences : ${competences.map((c) => c.slug).join(", ")}`);
    process.exit(1);
  }
  process.stdout.write(competence.prompt);
}
