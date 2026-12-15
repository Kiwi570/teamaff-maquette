# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 02:17:07 · 3 min · 6 page(s) · audit complet (étapes : fichiers, films, bords)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261215-021342-complet-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), films d’ouverture (10), films de transition (10), bords de l’écran (6)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261215-002037-rapide-cible | rapide | / | toutes | 12 | 5 | 1 | échecs |
| 20261215-002735-rapide-cible | rapide | /formation | toutes | 10 | 8 | 1 | échecs |
| 20261215-003216-rapide-cible | rapide | /stages | toutes | 1 | 8 | 1 | échecs |
| 20261215-003656-rapide-cible | rapide | /st-nicolas-cup | toutes | 2 | 4 | 1 | échecs |
| 20261215-004157-rapide-cible | rapide | /contact | toutes | 1 | 7 | 1 | échecs |
| 20261215-004603-standard | standard | toutes | toutes | 1 | 11 | 1 | échecs |
| 20261215-010252-standard-cible | standard | /stages,/contact | toutes | 0 | 11 | 1 | complet |
| 20261215-011121-complet-partiel | complet | toutes | mesures, ecran | 4 | 12 | 0 | échecs |
| 20261215-012030-complet-cible-partiel | complet | /contact,/formation,/stages | fichiers, mesures | 0 | 9 | 0 | complet |
| 20261215-014929-complet | complet | toutes | toutes | 0 | 16 | 3 | INCOMPLET |
| **20261215-021342-complet-partiel** (celle-ci) | complet | toutes | fichiers, films, bords | 0 | 2 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `stages.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 126 min de travail pour 145 min de budget, 1 min d’attente de l’utilisateur.
- Journal : « audit, regard neuf et corrections » 65 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2656 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2476 ms depuis le premier octet
- Ouverture /formation (1366×768) : 2464 ms depuis le premier octet
- Ouverture /st-nicolas-cup (1366×768) : 2393 ms depuis le premier octet
- Ouverture /stages (1366×768) : 2455 ms depuis le premier octet
- film de l'ouverture /stages 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2567 ms depuis le premier octet
- Ouverture /contact (390×844) : 2467 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /formation (390×844) : 2444 ms depuis le premier octet
- Ouverture /st-nicolas-cup (390×844) : 2466 ms depuis le premier octet
- Ouverture /stages (390×844) : 2457 ms depuis le premier octet
- film de l'ouverture /stages 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /formation 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /st-nicolas-cup 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 488 images d’intro, 15 de voile et 136 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
