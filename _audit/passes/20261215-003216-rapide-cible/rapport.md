# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 00:35:58 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /stages

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261215-003216-rapide-cible` · version ?v=1
- Échecs : **1**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (2), liens vers la page en cours (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (17), souris immobile (2), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261215-002037-rapide-cible | rapide | / | toutes | 12 | 5 | 1 | échecs |
| 20261215-002735-rapide-cible | rapide | /formation | toutes | 10 | 8 | 1 | échecs |
| **20261215-003216-rapide-cible** (celle-ci) | rapide | /stages | toutes | 1 | 8 | 1 | échecs |

## Échecs

### effet du plan absent (1)

- **effet du plan absent** — « jour-du-jour » : aucun élément data-effet="jour-du-jour"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/stages` — div.s-tete-grille > div.s-tete-texte > div.s-tete-actions > p.s-compte « Prochain stage Gardiens · du mardi 30 mars au jeud » _(844×390 normal)_

### section sans visuel (5)

- **section sans visuel** — `/stages` — section#compris « COMPRIS DANS LE PRIX. Les séances sont supervisées » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#calendrier « LES PROCHAINES DATES. Toutes les dates annoncées p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#inscription « INSCRIPTION. Trois étapes : le stage, l'enfant, pu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#questions « QUESTIONS PRATIQUES. Qui peut participer ? Où se p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/stages` — section#secretariat « UNE QUESTION AVANT D'INSCRIRE VOTRE ENFANT ? Le se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 60 min de travail pour 100 min de budget, 1 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /stages (1366×768) : 2494 ms depuis le premier octet
- Ouverture /stages (390×844) : 2493 ms depuis le premier octet
- Bords de l’écran : 71 images d’intro, 3 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /stages : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 283, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- mouvement /stages 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /stages 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse /stages : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mouvement
```
