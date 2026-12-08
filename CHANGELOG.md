# Journal des modifications

Chaque compétence a son propre numéro de version, indiqué dans son en-tête (`metadata.version`). Le numéro suit la règle habituelle : correctif (1.1.1), évolution compatible (1.2.0), changement qui modifie ce que l’utilisateur doit fournir ou obtient (2.0.0).

## rapport-intervention

### 1.2.0 (8 décembre 2026)
- Contradiction : les deux valeurs sont écrites dans la rubrique avec leur source, sans choisir ; nom de fichier en `date-a-confirmer` si la date est contradictoire. Correctif issu du cas d’essai 02, où l’assistant avait retenu l’une des deux dates.

### 1.1.0 (8 décembre 2026)
- Étape 1 détaillée selon l’environnement : fichiers, applications reliées, règle d’arrêt.
- Périmètre annoncé par défaut ; rubriques obligatoires demandées une seule fois, à partir du modèle.
- Plafonds de 10 interventions par passage et de 20 photos par rapport.
- Écarts classés en trois types : manquant, incertain, contradictoire.
- Nommage des fichiers, tableau et ligne de synthèse chiffrés.
- Garde-fous propres au rapport : jamais deux interventions réunies, jamais de rubrique obligatoire supposée.

### 1.0.0 (8 décembre 2026)
- Première version.

## Dépôt

### 8 décembre 2026
- Jeu d’essai de `rapport-intervention` : quatre cas, dont une consigne cachée et une absence de modèle.
- Intégration continue : construction des prompts, contrôle des essais et de la typographie à chaque modification.
- Versions par compétence et journal des modifications.
- Structure reprise d’un dépôt de compétences public : prompt de premiers pas, script de construction, politique de sécurité, code de conduite, guide de contribution, modèles de tickets.
- Dépôt transféré dans l’organisation ArlanGrey.
