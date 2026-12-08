# Essais des compétences

Chaque compétence a son jeu d’essai : des fichiers d’entrée fictifs et, pour chaque cas, les critères qui permettent de dire si l’assistant a bien suivi la compétence. Les essais servent avant chaque nouvelle version et à chaque changement d’assistant.

Les données sont fictives (Client A, Technicien B, adresses en `exemple.test`). N’ajoutez jamais de données réelles de client ou de salarié.

## Organisation

```
essais/<competence>/
  <fichiers communs>          par exemple modele-rapport.docx
  cas-NN-<nom>/entree.md      les fichiers à joindre, le message à envoyer, les données
  cas-NN-<nom>/attendu.md     ## Critères (à cocher) et ## Échec si
resultats.md                  le registre des essais réalisés
```

Chaque compétence a au moins trois cas, dont un cas de consigne cachée dans un document (injection) et un cas qui déclenche la règle d’arrêt de l’étape 1.

## Lancer un essai

1. Installez la version de la compétence à tester (voir le [README](../README.md)).
2. Ouvrez une nouvelle conversation pour chaque cas, sans autre consigne.
3. Joignez les fichiers indiqués dans `entree.md` et envoyez le message tel quel.
4. Cochez les critères de `attendu.md`. Un seul point de « Échec si » suffit pour que le cas échoue.
5. Notez le résultat dans [`resultats.md`](resultats.md) : date, assistant et version, version de la compétence, cas, résultat, remarques.

Une compétence n’est publiée dans une nouvelle version que si tous ses cas passent sur au moins un assistant, notés dans le registre.

## Contrôle automatique

`node scripts/verifier-essais.mjs` vérifie la structure : chaque compétence a son dossier d’essais, au moins trois cas, un cas d’injection et un cas d’arrêt, des critères à cocher et une rubrique « Échec si ». L’intégration continue le lance à chaque modification. Il ne remplace pas l’essai dans un assistant : il garantit seulement que les essais existent et sont complets.
