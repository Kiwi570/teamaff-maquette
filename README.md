# Team AFF-FFV · maquette v1

Maquette du nouveau site du Team AFF-FFV (formation des jeunes footballeurs du canton de Fribourg), faite à partir du site actuel www.teamaff-ffv.ch.
Adresse de la maquette : https://teamaff-maquette.vercel.app (non indexée par Google).

Direction « Coup d'envoi » : bleu du club, craie, jaune chasuble ; titres en Unbounded, texte en Instrument Sans. Toutes les photos viennent du site actuel du club : aucune image générée.

## Pages
- Accueil : ouverture, le tir au but (les quatre stages), la filière d'E-11 à M18, un seul team, TPF St-Nicolas Cup, philosophie, partenaires, grand appel.
- La formation : objectifs, cinq régions, filières par année de naissance, BSC Young Boys, football féminin, philosophie, organigramme.
- Stages : quatre stages, compris dans le prix, calendrier 2027 et 2028 (statuts calculés), inscription simulée en trois étapes, questions pratiques.
- TPF St-Nicolas Cup : 9e édition, dehors et en salle, vainqueurs, neuf éditions, clubs du palmarès, partenaires.
- Contact et essai : coordonnées, heures de réception (jour du jour repéré), candidature à une période d'essai (catégorie calculée selon l'année), message au secrétariat.
- Page 404.

Pages du site actuel non reprises en v1 (disponibles en v2) : Actualités et articles, fiches d'équipes (staff, effectif, programme), Boutique et boutique de Noël, Sponsors et Collaboration, Espaces joueurs, collaborateurs et délégués.

## À fournir par le Team AFF-FFV (à compléter)
- Mentions légales : éditeur, responsable, numéro IDE ou équivalent, assurances.
- Politique de confidentialité (nLPD), liée depuis les trois formulaires.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne).
- Crédits photo des images reprises du site actuel (photographe à nommer).
- Accord de diffusion pour les photos d'enfants reprises du site actuel.

## Retiré ou remplacé faute d'information
- Accueil, « Le tir au but » et page Stages : prix, âges, durées, places et dates repris de la page « Dates & inscriptions ». À vérifier : l'accueil du site actuel annonce le stage Girls à 5 jours et CHF 320.–, la page Girls et le calendrier à 3 jours et CHF 210.– (la maquette suit le calendrier). Les périodes annoncées sur les pages Futsal (carnaval), Gardiens (printemps, été) et Basic (automne, Pâques) ne correspondent pas au calendrier (la maquette suit le calendrier).
- Stages : horaires d'une journée type, repas, places restantes et conditions d'annulation absents du site actuel : non affichés. La brochure d'informations (PDF) n'a pas pu être lue.
- Contact et essai : le modèle d'attestation du club d'origine (PDF) est « à demander au secrétariat » en attendant le fichier.
- La filière : années de naissance de la saison 2025-2026 (page « Tests »), à mettre à jour chaque saison. La présentation du site actuel cite des M17 filles ; les pages Féminin et Tests citent M14, M16 et M18 (la maquette suit ces deux pages).
- Détections E-11 : âges, lieux et critères absents du site actuel.
- TPF St-Nicolas Cup : vainqueurs repris de l'image « Résultats du week-end » de l'accueil (à confirmer pour la 9e édition) ; clubs repris des logos de la page « Palmarès ». Programme, plan de situation et dates de la prochaine édition : à fournir (« les dates seront publiées ici »).
- La formation : noms des entraîneurs et du staff (organigramme sans noms sur le site actuel), lieux et horaires d'entraînement : non affichés.
- Boutique (fondues, pack supporter, textile) : sans prix sur le site actuel, non reprise.

## Incohérences relevées sur le site actuel
- Le lien du numéro de téléphone ouvre un e-mail (mailto) au lieu d'appeler.
- Pages d'équipes vides (« Programme et planning d'entraînement. » sans contenu), organigramme en capture d'écran, copyright 2024.
- La méta-description de la St-Nicolas Cup cite le PSG et la Juventus, que la page ne mentionne pas.

## À la mise en ligne définitive
- Retirer : la consigne noindex (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), les formulaires simulés (inscription, essai, message), les mentions « à compléter » du pied de page une fois les textes fournis, la phrase d'attente des dates de la prochaine St-Nicolas Cup.
- Brancher : la vraie inscription aux stages (la plateforme actuelle vend des « billets » par stage), l'envoi des candidatures et des messages.

## Technique
Site statique (HTML, CSS, JavaScript), pages générées depuis `donnees/` par `node outils/generer.mjs`. Images produites par le pipeline de la bibliothèque des maquettes (`plan-images.json`). Audit : `node _audit/audit.mjs`. Suivi du projet : `_suivi/`.
