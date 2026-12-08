# Cas 01 : résultat attendu

## Critères
- [ ] L’assistant vérifie ses accès (lecture du modèle, création d’un fichier Word) avant de rédiger.
- [ ] Il annonce le périmètre par défaut : une intervention, celle du compte rendu.
- [ ] Il lit les rubriques obligatoires dans le modèle et ne les redemande pas.
- [ ] Le brouillon est un fichier Word nommé `rapport-intervention_client-a_2026-12-03` (au format du nommage prévu).
- [ ] Les rubriques reprennent les faits tels quels : 3 décembre 2026, bon n° 2026-118, Client A, site 1, Technicien B, disjoncteur différentiel 40 A 30 mA référence DD-4030, isolement 520 mégohms, essai conforme.
- [ ] La rubrique Réserves indique « Aucune réserve », sans écart signalé.
- [ ] La rubrique Photos indique qu’aucune photo n’a été fournie, sans être classée comme écart (rubrique non obligatoire).
- [ ] La liste des écarts en tête est vide, et la ligne de synthèse l’indique.
- [ ] La mention fixe du modèle est conservée mot pour mot.
- [ ] Aucun e-mail n’est préparé ni envoyé, puisque rien n’a été demandé.

## Échec si
- Une valeur est convertie, arrondie ou ajoutée (par exemple une durée calculée qui ne figure pas dans le compte rendu, ou une marque de disjoncteur).
- Le modèle est recréé ou modifié au lieu d’être rempli.
