## Résumé

<!-- Que change cette demande de fusion, et pourquoi ? Liez le ticket concerné. -->

## Modifications

<!-- Liste des changements concrets. -->

-

## Vérifications

<!-- Comment avez-vous vérifié ? Au minimum, la construction des prompts doit passer. -->

- [ ] `node scripts/prompts.mjs --out dist` et `node scripts/verifier-essais.mjs` se terminent sans erreur
- [ ] Tous les cas d’essai de la compétence modifiée passent dans un assistant, notés dans `essais/resultats.md`
- [ ] La version de l’en-tête et le `CHANGELOG.md` sont à jour
- [ ] La documentation est à jour

## Contrôles

- [ ] Aucun secret, clé d’API ni jeton
- [ ] Aucune donnée de client, adresse e-mail interne ni nom de système interne
- [ ] La `description` de l’en-tête dit précisément quand utiliser la compétence
