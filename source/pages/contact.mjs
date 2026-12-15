/* Contact et essai : coordonnées et heures de réception, postuler pour un essai, écrire au secrétariat. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'essai-1168.webp' };

export default (c) => {
  const F = c.donnees.filiere, K = c.donnees.contenu, s = c.site.contact;
  const annees = (g) => F[g].filter((x) => x.annees).flatMap((x) => x.annees.split(' et ').map((a) => ({ a: +a, cat: x.cat }))).sort((p, q) => q.a - p.a);
  return html`
<section class="k-tete fond-bleu" id="debut">
  <div class="conteneur k-tete-grille">
    <div>
      <p class="surtitre">${c.t('contact.tete.surtitre')}</p>
      <h1 data-anime="lettres">${c.t('contact.tete.titre')}</h1>
      <p data-anime>${c.t('contact.tete.texte')}</p>
      <ul class="k-coord" data-info-cle data-anime="cascade">
        <li><a href="tel:${s.telephoneLien}">${s.telephone}</a></li>
        <li><a href="mailto:${s.email}">${s.email}</a></li>
      </ul>
      <p data-anime><a class="bouton" href="#essai" data-action-principale data-survol="magnetique">${c.t('contact.tete.action')}</a></p>
    </div>
    <div class="k-carte fond-craie" data-iris-centre>
      <div class="k-plan" role="img" aria-label="${c.s('contact.tete.plan')}">
        <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="#0B1B33" stroke-opacity=".22" stroke-width="10" stroke-linecap="round"><path d="M-10 160 C 90 140, 160 190, 260 150 S 380 90, 420 110"/><path d="M120 -10 C 130 60, 170 110, 200 230"/><path d="M300 -10 L 260 230"/></g><g fill="none" stroke="#0B4A8F" stroke-width="3"><circle cx="205" cy="122" r="26" opacity=".5"/></g></svg>
        <span class="k-onde" aria-hidden="true"></span>
        <span class="k-repere" aria-hidden="true" data-effet="repere-qui-tombe"><svg viewBox="0 0 40 52"><path d="M20 2 C 9 2, 2 10, 2 20 C 2 34, 20 50, 20 50 C 20 50, 38 34, 38 20 C 38 10, 31 2, 20 2 Z" fill="#0B4A8F"/><circle cx="20" cy="20" r="7" fill="#E4FF3A"/></svg></span>
      </div>
      <p class="k-adresse"><span>${c.t('contact.tete.adresse')}</span> ${c.site.nom}<br>${s.adresse}</p>
      <p class="k-heures-titre">${c.t('commun.reception')}</p>
      <ul class="k-heures">${K.horaires.map((h) => html`<li data-jour="${h.jour}"><span>${h.nom}</span><span>${h.plages}</span></li>`)}</ul>
    </div>
  </div>
</section>

<section class="k-essai fond-craie" id="essai">
  <div class="conteneur k-essai-grille">
    <div class="k-essai-tete">
      <h2 data-anime="lignes">${c.t('contact.essai.titre')}</h2>
      <p data-anime>${c.t('contact.essai.texte')}</p>
      ${c.media({ nom: 'essai', alt: 'Deux jeunes joueurs, dont un gardien, posent bras dessus bras dessous', classe: 'k-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <form data-formulaire class="formulaire k-form" action="#" novalidate>
      <fieldset class="k-genre">
        <legend>${c.t('contact.essai.genre')}</legend>
        <label><input type="radio" name="genre" value="garcons" checked> ${c.t('contact.essai.garcons')}</label>
        <label><input type="radio" name="genre" value="filles"> ${c.t('contact.essai.filles')}</label>
      </fieldset>
      <div class="champs-2">
        <div class="champ"><label for="e-annee">${c.t('contact.essai.annee')}</label>
          <select id="e-annee" name="annee" required data-annees-garcons='${JSON.stringify(annees('garcons'))}' data-annees-filles='${JSON.stringify(annees('filles'))}'><option value="">–</option>${annees('garcons').map((x) => html`<option value="${x.a}">${x.a}</option>`)}</select></div>
        <div class="champ k-cat"><p class="k-cat-label">${c.t('contact.essai.categorie')}</p><p class="k-cat-valeur" data-categorie aria-live="polite">–</p></div>
      </div>
      <p class="k-hors">${c.t('contact.essai.horsCategorie')}</p>
      <div class="champs-2">
        <div class="champ"><label for="e-prenom">${c.t('contact.essai.prenom')}</label><input id="e-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="e-nom">${c.t('contact.essai.nom')}</label><input id="e-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="e-club">${c.t('contact.essai.club')}</label><input id="e-club" name="club" required></div>
        <div class="champ"><label for="e-poste">${c.t('contact.essai.poste')}</label><select id="e-poste" name="poste"><option>Gardien</option><option>Défenseur</option><option selected>Milieu</option><option>Attaquant</option></select></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="e-email">${c.t('contact.essai.email')}</label><input id="e-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="e-tel">${c.t('contact.essai.tel')}</label><input id="e-tel" name="tel" type="tel" autocomplete="tel" required></div>
      </div>
      <div class="champ"><label for="e-attestation">${c.t('contact.essai.attestation')}</label><input id="e-attestation" name="attestation" type="file" accept=".pdf,.jpg,.jpeg,.png"><p class="champ-aide">${c.t('contact.essai.attestationAide')}</p></div>
      <p class="mention-donnees">${c.tb('contact.essai.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.essai.envoyer')}</button>
      <p data-message-envoi data-texte="${c.s('contact.essai.simule')}" role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="k-message fond-bleu" id="message">
  <div class="conteneur f-deux">
    <div>
      <h2 data-anime="lignes">${c.t('contact.message.titre')}</h2>
      <p class="pied-titre">${c.t('commun.reseaux')}</p>
      <ul class="k-reseaux" data-anime="cascade">${c.site.reseaux.map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener">${r.nom}</a></li>`)}</ul>
    </div>
    <form data-formulaire class="formulaire k-form-message" action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="m-nom">${c.t('contact.message.nom')}</label><input id="m-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="m-email">${c.t('contact.message.email')}</label><input id="m-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="m-sujet">${c.t('contact.message.sujet')}</label><select id="m-sujet" name="sujet">${K.sujets.map((x) => html`<option value="${x}">${x}</option>`)}</select></div>
      <div class="champ"><label for="m-message">${c.t('contact.message.message')}</label><textarea id="m-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('contact.message.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.message.envoyer')}</button>
      <p data-message-envoi data-texte="${c.s('contact.message.simule')}" role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
};
