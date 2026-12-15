# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 00:25:28 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261215-002037-rapide-cible` · version ?v=1
- Échecs : **12**
- À regarder : **5**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (11), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (17), souris immobile (1), vitesse (1), captures (1)

## Échecs

### zone tactile sous 44 px (10)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(1) > a « Accueil » — 58 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « La formation » — 99 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(3) > a « Stages » — 54 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « St-Nicolas Cup » — 117 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(5) > a « Contact » — 63 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(4) > ul > li:nth-of-type(1) > a « Instagram » — 79 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(4) > ul > li:nth-of-type(2) > a « Facebook » — 76 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(4) > ul > li:nth-of-type(3) > a « YouTube » — 68 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — div:nth-of-type(4) > ul > li:nth-of-type(4) > a « TikTok » — 51 × 32 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/` — footer#pied > div.conteneur.pied-bas:nth-of-type(2) > p:nth-of-type(3) > a « Retour en haut » — 97 × 32 px _(844×390 normal)_

### erreur de console ou ressource (1)

- **erreur de console ou ressource** — `/` — console : [socle] etatFinal ReferenceError: Cannot access 'entreeFaite' before initialization
    at etatFinal (http://127.0.0.1:41455/assets/js/site.js?v=1:195:63)
    at etatFinal (http://127.0.0.1:41455/asse _(1366×768 film, 390×844 film)_

### effet du plan absent (1)

- **effet du plan absent** — « jour-du-jour » : aucun élément data-effet="jour-du-jour"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/` — section#filiere « La filière DE LA DÉTECTION AUX M18. Chaque catégor » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#partenaires « ILS FONT JOUER LE CANTON. Le Team AFF-FFV remercie » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (14.5 %), voir comparaisons/rechargement-*.png _(1366×768)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2682 ms depuis le premier octet
- Ouverture / (390×844) : 2673 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 47 images d’intro, 3 de voile et 21 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 312, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1441, tâche la plus longue 0 ms
- mouvement / 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 8 section(s) sur 8 bougent au défilement
- Vitesse / : 0.66 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,mouvement
```
