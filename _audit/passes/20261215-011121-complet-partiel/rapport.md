# Rapport d’audit

Projet : `teamaff-maquette` · 15/12/2026 01:17:11 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261215-011121-complet-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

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
| **20261215-011121-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 4 | 12 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.k-tete-grille > div:nth-of-type(1) > p:nth-of-type(3) > a.bouton « Postuler pour un essai » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_
- **premier écran : bouton principal hors de l’écran** — `/stages` — div.s-tete-grille > div.s-tete-texte > div.s-tete-actions > a.bouton « Choisir une date » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/formation` — div.f-tete-grille > div.f-tete-texte > p.f-tete-actions:nth-of-type(3) > span.f-tete-info « 99 clubs, 5 régions, 1 team » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/stages` — div.s-tete-grille > div.s-tete-texte > div.s-tete-actions > p.s-compte « Prochain stage Gardiens · du mardi 30 mars au jeud » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

## À regarder

### texte de contenu sous 13 px (ordinateur) (4)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.tir-zones:nth-of-type(2) > button.zone.zone--hg:nth-of-type(1) > span.zone-etiquette > span.zone-info:nth-of-type(2) « 7–12 ans · CHF 320.– » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.tir-zones:nth-of-type(2) > button.zone.zone--hd:nth-of-type(2) > span.zone-etiquette > span.zone-info:nth-of-type(2) « 7–12 ans · CHF 210.– » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.tir-zones:nth-of-type(2) > button.zone.zone--bg:nth-of-type(3) > span.zone-etiquette > span.zone-info:nth-of-type(2) « 7–15 ans · CHF 250.– » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.tir-zones:nth-of-type(2) > button.zone.zone--bd:nth-of-type(4) > span.zone-etiquette > span.zone-info:nth-of-type(2) « 7–15 ans · CHF 210.– » — 12.3 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

### section sans visuel (8)

- **section sans visuel** — `/contact` — section#message « ÉCRIRE AU SECRÉTARIAT. SUIVRE LE TEAM Instagram Fa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « PARLONS FOOTBALL. +41 78 845 21 22 info@teamaff-ff » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/formation` — section#filieres « LES FILIÈRES, ANNÉE PAR ANNÉE. Le Team forme les g » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/formation` — section#essai-bande « TON CLUB PENSE QUE TU AS LE NIVEAU ? Le responsabl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/st-nicolas-cup` — section#organisateurs « UN CLUB QUI VOUDRAIT JOUER LA PROCHAINE ÉDITION ?  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#inscription « INSCRIPTION. Trois étapes : le stage, l'enfant, pu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#questions « QUESTIONS PRATIQUES. Qui peut participer ? Où se p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/stages` — section#secretariat « 30 mars Prochain stage · Gardiens · CHF 210.– UNE  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /formation : aucune section épinglée ou plein écran.
- Tient dans l'écran /st-nicolas-cup : aucune section épinglée ou plein écran.
- Tient dans l'écran /stages : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact,/formation,/stages --seulement=fichiers,mesures
```
