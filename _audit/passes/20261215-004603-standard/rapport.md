# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 01:01:23 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261215-004603-standard` · version ?v=1
- Échecs : **1**
- À regarder : **11**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (17), souris immobile (5), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261215-002037-rapide-cible | rapide | / | toutes | 12 | 5 | 1 | échecs |
| 20261215-002735-rapide-cible | rapide | /formation | toutes | 10 | 8 | 1 | échecs |
| 20261215-003216-rapide-cible | rapide | /stages | toutes | 1 | 8 | 1 | échecs |
| 20261215-003656-rapide-cible | rapide | /st-nicolas-cup | toutes | 2 | 4 | 1 | échecs |
| 20261215-004157-rapide-cible | rapide | /contact | toutes | 1 | 7 | 1 | échecs |
| **20261215-004603-standard** (celle-ci) | standard | toutes | toutes | 1 | 11 | 1 | échecs |

## Échecs

### effet du plan absent (1)

- **effet du plan absent** — « jour-du-jour » : aucun élément data-effet="jour-du-jour"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/contact` — section#message « ÉCRIRE AU SECRÉTARIAT. SUIVRE LE TEAM Instagram Fa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « PARLONS FOOTBALL. +41 78 845 21 22 info@teamaff-ff » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/formation` — section#filieres « LES FILIÈRES, ANNÉE PAR ANNÉE. Le Team forme les g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/formation` — section#essai-bande « TON CLUB PENSE QUE TU AS LE NIVEAU ? Le responsabl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/st-nicolas-cup` — section#organisateurs « UN CLUB QUI VOUDRAIT JOUER LA PROCHAINE ÉDITION ?  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#inscription « INSCRIPTION. Trois étapes : le stage, l'enfant, pu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#questions « QUESTIONS PRATIQUES. Qui peut participer ? Où se p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/stages` — section#secretariat « UNE QUESTION AVANT D'INSCRIRE VOTRE ENFANT ? Le se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/formation` — écran différent à la même position après rechargement (4.9 %), voir comparaisons/rechargement-formation-*.png _(1366×768)_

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
- Audit standard : étapes lourdes sur /, /formation, /st-nicolas-cup, /stages.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2553 ms depuis le premier octet
- Ouverture /formation (1366×768) : 2476 ms depuis le premier octet
- Ouverture /st-nicolas-cup (1366×768) : 2491 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2457 ms depuis le premier octet
- film de l'ouverture /stages 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2583 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /formation (390×844) : 2478 ms depuis le premier octet
- film de l'ouverture /formation 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /st-nicolas-cup (390×844) : 2469 ms depuis le premier octet
- film de l'ouverture /st-nicolas-cup 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /stages (390×844) : 2475 ms depuis le premier octet
- film de l'ouverture /stages 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 343 images d’intro, 12 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /stages : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /formation : aucune section épinglée ou plein écran.
- Tient dans l'écran /st-nicolas-cup : aucune section épinglée ou plein écran.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 342, tâche la plus longue 0 ms
- Fluidité /formation 1366×768 (molette) : 0 % d'images lentes sur 322, tâche la plus longue 0 ms
- Fluidité /st-nicolas-cup 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /stages 1366×768 (molette) : 0 % d'images lentes sur 277, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1425, tâche la plus longue 0 ms
- Fluidité /formation 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /st-nicolas-cup 390×844 (doigt) : 0 % d'images lentes sur 1418, tâche la plus longue 0 ms
- Fluidité /stages 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement /formation 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /st-nicolas-cup 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /stages 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- mouvement /formation 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /st-nicolas-cup 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /stages 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /formation : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /st-nicolas-cup : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /stages : 0.32 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mouvement
```
