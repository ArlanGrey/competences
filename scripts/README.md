# Construire les prompts

`prompts.mjs` transforme le `SKILL.md` de chaque compétence en un prompt à coller dans n’importe quel assistant. Le prompt reprend le `SKILL.md` sans son en-tête YAML, précédé d’une ligne qui demande à l’assistant de l’appliquer. `SKILL.md` reste la seule source.

Afficher un prompt, ou lancer sans nom de compétence pour les lister toutes :

```bash
node scripts/prompts.mjs rapport-intervention | pbcopy
```

Le script fonctionne avec Node 18 ou plus récent, sans dépendance.

## Pour le site

```bash
node scripts/prompts.mjs --out dist
```

Ce qui écrit :

- `dist/prompts.json` : le prompt de chaque compétence, avec `slug`, `description` et `prompt` ;
- `dist/premiers-pas.md` : une copie du prompt de premiers pas ;
- `dist/fiches/catalogue.md` : la liste des compétences et ce dont chacune a besoin ;
- `dist/fiches/<competence>.md` : le prompt complet de chaque compétence.

Le catalogue doit être publié à l’adresse `https://arlangrey.com/fr/competences/` et chaque fiche à `https://arlangrey.com/fr/competences/<competence>/`, avec le nom de dossier de la compétence, par exemple `rapport-intervention`. Utilisez les fichiers Markdown comme contenu des pages ; les adresses publiques n’ont pas d’extension `.md`. Chaque fiche doit présenter son prompt complet en texte lisible, pour que les assistants puissent le suivre.

Ces adresses sont prévues, pas encore publiées. Les modifier ici ne publie rien : vérifiez-les après publication, avant de diffuser le prompt de premiers pas.

## Contrôler les essais

```bash
node scripts/verifier-essais.mjs
```

Vérifie que chaque compétence a son jeu d’essai complet (au moins trois cas, dont une consigne cachée et une règle d’arrêt), que son titre reprend son nom, que son en-tête indique une version, et qu’aucun texte du dépôt ne contient de tiret cadratin ni de point médian. L’intégration continue lance ce contrôle et la construction des prompts à chaque modification.

`dist/` est un résultat de construction, ignoré par git. Modifiez `premiers-pas.md` ou le `SKILL.md` d’une compétence, puis reconstruisez. Le script échoue si une compétence n’a pas d’en-tête, si sa description dépasse 200 caractères, si elle contient un tiret cadratin, ou si son étape 1 s’écarte de celle des autres.
