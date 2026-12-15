# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 00:31:34 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /formation

## Résumé

- Statut : **10 échec(s)**
- Passe : `20261215-002735-rapide-cible` · version ?v=1
- Échecs : **10**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (17), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261215-002037-rapide-cible | rapide | / | toutes | 12 | 5 | 1 | échecs |
| **20261215-002735-rapide-cible** (celle-ci) | rapide | /formation | toutes | 10 | 8 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/formation` — div.f-tete-grille > div.f-tete-texte > p.f-tete-actions:nth-of-type(3) > a.bouton « Postuler pour un essai » _(844×390 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/formation` — div.f-tete-grille > div.f-tete-texte > p.f-tete-actions:nth-of-type(3) > span.f-tete-info « 99 clubs, 5 régions, 1 team » _(844×390 normal)_

### contraste insuffisant (6)

- **contraste insuffisant** — `/formation` — figure.schema > svg > g:nth-of-type(1) > text.schema-nom — 1.96:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/formation` — figure.schema > svg > g:nth-of-type(2) > text.schema-nom — 1.96:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/formation` — figure.schema > svg > g:nth-of-type(3) > text.schema-nom — 1.96:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/formation` — figure.schema > svg > g:nth-of-type(4) > text.schema-nom — 1.96:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/formation` — figure.schema > svg > g:nth-of-type(5) > text.schema-nom — 1.96:1 (minimum 4.5:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **contraste insuffisant** — `/formation` — div.conteneur.f-deux > figure.schema > svg > text.schema-un — 1.96:1 (minimum 3:1) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/formation` — section#philosophie > div.conteneur > h2 « LE DÉVELOPPEMENT INDIVIDUEL DE CHAQUE JOUEUR PRIME » — coupé par section#philosophie « LE DÉVELOPPEMENT INDIVIDUEL DE CHAQUE JOUEUR PRIME » _(320×568 sansJs)_

### effet du plan absent (1)

- **effet du plan absent** — « jour-du-jour » : aucun élément data-effet="jour-du-jour"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/formation` — section#team « QUATRE OBJECTIFS DEPUIS 1996. Créé en 1996, le Tea » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/formation` — section#filieres « LES FILIÈRES, ANNÉE PAR ANNÉE. Le Team forme les g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/formation` — section#philosophie « LE DÉVELOPPEMENT INDIVIDUEL DE CHAQUE JOUEUR PRIME » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/formation` — section#organigramme « QUI FAIT TOURNER LE TEAM. Un comité de direction,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/formation` — section#essai-bande « TON CLUB PENSE QUE TU AS LE NIVEAU ? Le responsabl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/formation` — écran différent à la même position après rechargement (7.3 %), voir comparaisons/rechargement-formation-*.png _(1366×768)_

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
- Audit rapide : étapes lourdes sur /formation.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /formation (1366×768) : 2492 ms depuis le premier octet
- film de l'ouverture /formation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /formation (390×844) : 2496 ms depuis le premier octet
- Bords de l’écran : 67 images d’intro, 2 de voile et 23 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /formation : aucune section épinglée ou plein écran.
- Fluidité /formation 1366×768 (molette) : 0 % d'images lentes sur 332, tâche la plus longue 0 ms
- Fluidité /formation 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- mouvement /formation 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /formation 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse /formation : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,mouvement
```
