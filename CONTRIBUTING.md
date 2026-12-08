# Contribuer

Merci de votre intérêt pour les compétences Arlan Grey.

## Signaler un problème

Pour un défaut, une demande de compétence ou d’évolution, ou une question, ouvrez un ticket avec les modèles proposés. Pour une faille de sécurité, lisez [SECURITY.md](SECURITY.md) et n’ouvrez pas de ticket public.

## Proposer une modification

1. Créez une copie du dépôt (fork) et une branche à partir de `main`.
2. Faites des modifications ciblées : une seule question par demande de fusion facilite la relecture.
3. Vérifiez localement que toutes les compétences se construisent encore :
   ```bash
   node scripts/prompts.mjs --out dist
   ```
4. Ouvrez une demande de fusion avec le modèle proposé. Décrivez ce qui change et pourquoi, et liez le ticket concerné.

## Conventions des compétences

- Chaque compétence se trouve dans `ag-competences/<nom-de-la-competence>/SKILL.md`.
- Dans l’en-tête, `name` reprend le nom du dossier, et `description` tient sur une ligne, en moins de 200 caractères, et dit quand utiliser la compétence.
- L’en-tête comprend `license: MIT`.
- L’étape 1 de chaque compétence est la même vérification des accès. Le script de construction échoue si une copie s’écarte des autres.
- Une compétence demande l’accord de l’utilisateur avant d’envoyer ou d’écrire quoi que ce soit dans une application reliée.
- Les textes sont rédigés en français, sans tiret cadratin.

## Code de conduite

En participant, vous vous engagez à respecter le [code de conduite](CODE_OF_CONDUCT.md).
