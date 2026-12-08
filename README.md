# Compétences Arlan Grey

[![Contrôle](https://github.com/ArlanGrey/competences/actions/workflows/controle.yml/badge.svg)](https://github.com/ArlanGrey/competences/actions/workflows/controle.yml)

Des déroulés prêts à l’emploi qu’un assistant IA exécute avec vos fichiers et vos applications. Le premier rédige vos rapports d’intervention dans votre modèle ; les suivants arrivent au fil des fiches publiées sur [arlangrey.com](https://arlangrey.com/fr/). Chaque compétence s’exécute dans votre assistant, ne transmet rien à Arlan Grey et demande votre accord avant d’envoyer quoi que ce soit.

## Pour commencer

Collez [`premiers-pas.md`](premiers-pas.md) dans votre assistant IA. Il vous demande votre métier, vérifie ce que votre assistant sait faire, vous propose les compétences adaptées et lance la première avec vous.

Si vous savez déjà quelle compétence vous voulez, copiez son prompt et collez-le dans n’importe quel assistant :

```bash
node scripts/prompts.mjs rapport-intervention | pbcopy
```

Ou installez-la comme compétence, pour la retrouver la prochaine fois :

```bash
npx skills add ArlanGrey/competences --skill rapport-intervention
```

Vous pouvez aussi copier un dossier de `ag-competences/` dans `~/.claude/skills/`, ou le compresser en .zip et l’importer dans les applications Claude, sous Personnaliser → Compétences. Activez aussi la création de fichiers dans les paramètres.

## Relier vos applications

Chaque compétence vérifie ses accès à l’étape 1 et vous dit quoi relier s’il manque quelque chose.

- **Fichiers :** l’assistant doit pouvoir lire vos documents et vos images, et créer des fichiers Word ou PDF. Dans Claude, activez la création de fichiers dans les paramètres.
- **Messagerie et autres applications :** reliez-les par les connecteurs de votre assistant (Gmail, Outlook ou autre). Une compétence n’en a besoin que si sa ligne « Requis » les cite.
- **Vos données :** utilisez un assistant que votre entreprise autorise pour ses données clients.

## Les compétences

| Compétence | Ce qu’elle fait | Requiert |
|---|---|---|
| [Rapport d’intervention](ag-competences/rapport-intervention/SKILL.md) | Le compte rendu et les photos d’un technicien rangés dans votre modèle, avec ce qui manque | Votre modèle de rapport, le compte rendu |

La construction des prompts pour le site est décrite dans [`scripts/README.md`](scripts/README.md).

## Qualité

Chaque compétence a un jeu d’essai dans [`essais/`](essais/README.md) : des fichiers fictifs, des critères à cocher et un registre des essais réalisés. Une nouvelle version n’est publiée que si tous ses cas passent. L’intégration continue vérifie à chaque modification que les prompts se construisent, que les essais sont complets et que la typographie est respectée. Les évolutions sont notées dans le [journal des modifications](CHANGELOG.md).

## Aller plus loin

Arlan Grey met en service des versions reliées à vos outils et forme vos équipes à s’en servir. [Premier échange de 30 minutes, sans frais](https://arlangrey.com/fr/#contact).

## Licence

[MIT](LICENSE).
