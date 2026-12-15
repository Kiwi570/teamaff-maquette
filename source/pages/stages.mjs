/* Stages net+ FR : prix d'appel, quatre stages, compris dans le prix, calendrier, inscription en trois étapes, questions. */
import { html, brut } from '../../outils/gabarit.mjs';
import { periode, heures, prochaines, prix, ballon } from '../gabarits/dessins.mjs';

export const page = { cle: 'stages', fichier: 'stages', imagePartage: 'stages-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.stages;
  const type = (cle) => S.types.find((t) => t.cle === cle);
  const suivante = prochaines(S.dates)[0];
  const jour = (iso) => Number(iso.slice(8, 10));
  const mois = (iso) => new Intl.DateTimeFormat('fr-FR', { month: 'short', timeZone: 'UTC' }).format(new Date(`${iso}:00Z`)).replace('.', '');
  const trait = 'fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"';
  const pictos = [
    brut(`<svg viewBox="0 0 32 32"><path d="M10 3 H13 Q16 9 19 3 H22 L25 9 V29 H7 V9 Z" ${trait}/><path d="M12 17 H20 M12 22 H20" ${trait}/></svg>`),
    ballon('plus'),
    brut(`<svg viewBox="0 0 32 32"><path d="M5 6 H27 V21 H15 L9 27 V21 H5 Z" ${trait}/><path d="M16 9.5 L17.6 12.8 21.2 13.3 18.6 15.8 19.2 19.3 16 17.6 12.8 19.3 13.4 15.8 10.8 13.3 14.4 12.8 Z" ${trait}/></svg>`),
    brut(`<svg viewBox="0 0 32 32"><path d="M8 29 V7 Q8 3 12 3 H20 Q24 3 24 7 V29" ${trait}/><path d="M4 29 H28" ${trait}/><circle cx="19.5" cy="17" r="1.6" fill="currentColor"/></svg>`),
  ];
  return html`
<section class="s-tete fond-bleu" id="debut">
  <div class="s-tete-grille">
    <div class="s-tete-texte">
      <p class="surtitre">${c.t('stages.tete.surtitre')}</p>
      <p class="s-prix" data-prix aria-hidden="true" data-effet="prix-qui-se-pose"><span class="s-prix-des">${c.t('stages.tete.des')}</span> <span class="s-prix-chf">CHF</span> <span class="s-prix-n">${c.t('stages.tete.prix')}</span></p>
      <h1 data-anime="lignes">${c.t('stages.tete.titre')}</h1>
      <p class="s-tete-intro" data-anime>${c.t('stages.tete.texte')}</p>
      <div class="s-tete-actions" data-anime>
        <a class="bouton" href="#calendrier" data-action-principale data-survol="magnetique">${c.t('stages.tete.action')}</a>
        <p class="s-compte" data-info-cle><span>${c.t('stages.tete.info')}</span> <strong>${type(suivante.type).nom} · ${periode(suivante)}</strong> <em data-compte-a-rebours="${suivante.debut}">${c.t('stages.calendrier.dans')} ${Math.max(0, Math.ceil((new Date(`${suivante.debut}:00+01:00`) - Date.now()) / 864e5))} ${c.t('stages.calendrier.jours')}</em></p>
      </div>
    </div>
    ${c.media({ nom: 'stages-ouverture', alt: 'Enfants en chasubles pendant un stage de futsal en salle', priorite: true, classe: 's-tete-media', sizes: '(max-width: 760px) 92vw, 48vw', cadrage: '55% 55%', attrs: 'data-iris-centre data-fx="zoom"' })}
  </div>
</section>

<section class="s-types fond-craie" id="stages-liste">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('stages.types.titre')}</h2>
    <ul class="cartes-stages" data-anime="cascade">
      ${S.types.map((t) => html`<li class="carte-stage" id="stage-${t.cle}" data-survol="incline">
        ${c.media({ nom: t.image, alt: t.alt, classe: 'carte-stage-media', sizes: '(max-width: 760px) 92vw, 24vw' })}
        <div class="carte-stage-corps">
          <h3>${t.nom}</h3>
          <p class="carte-stage-public">${t.public}</p>
          <p>${t.texte}</p>
          <ul class="fiche-faits"><li>${t.duree}</li><li>${t.places} ${c.t('commun.places')}</li></ul>
          <p class="carte-stage-prix" data-prix>${prix(t.prix)} <small>${c.t('commun.toutCompris')}</small></p>
          <a class="bouton" href="?stage=${t.cle}#inscription" data-choisir="${t.cle}" data-sans-transition>${c.t('stages.types.choisir')}</a>
        </div>
      </li>`)}
    </ul>
  </div>
</section>

<section class="s-plus fond-bleu" id="compris">
  <div class="conteneur f-deux">
    <div>
      <h2 data-anime="lignes">${c.t('stages.plus.titre')}</h2>
      <p data-anime>${c.t('stages.plus.texte')}</p>
    </div>
    <ul class="plus" data-anime="cascade" data-effet="chasubles" data-visuel>
      ${S.plus.map((p, i) => html`<li><span class="plus-picto" aria-hidden="true">${pictos[i]}</span><h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
    </ul>
  </div>
</section>

<section class="s-calendrier fond-craie" id="calendrier">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('stages.calendrier.titre')}</h2>
    <p data-anime>${c.t('stages.calendrier.texte')}</p>
    <ol class="dates" data-anime="cascade" data-effet="dates-qui-se-cochent" data-visuel>
      ${S.dates.map((d) => { const t = type(d.type); return html`<li class="date" data-debut="${d.debut}" data-fin="${d.fin}">
        <p class="date-jour"><strong>${jour(d.debut)}</strong><span>${mois(d.debut)}</span></p>
        <div class="date-corps">
          <h3>${d.nom}</h3>
          <p>${periode(d)}, ${heures(d)}</p>
          <p class="date-faits">${t.age} · ${t.duree} · ${t.places} ${c.t('commun.places')}</p>
        </div>
        <p class="date-prix" data-prix>${prix(t.prix)}</p>
        <p class="date-statut"><span class="statut" data-statut>${c.t('stages.calendrier.dans')} ${Math.max(0, Math.ceil((new Date(`${d.debut}:00+01:00`) - Date.now()) / 864e5))} ${c.t('stages.calendrier.jours')}</span></p>
        <a class="bouton bouton--petit" href="?stage=${d.type}&date=${d.id}#inscription" data-choisir="${d.type}" data-date="${d.id}" data-sans-transition aria-label="${c.s('stages.calendrier.choisir')} : ${d.nom}">${c.t('stages.calendrier.choisir')}</a>
      </li>`; })}
    </ol>
  </div>
</section>

<section class="s-inscription fond-bleu" id="inscription">
  <div class="conteneur insc-grille">
    <div class="insc-tete">
      <h2 data-anime="lignes">${c.t('stages.inscription.titre')}</h2>
      <p data-anime>${c.t('stages.inscription.texte')}</p>
      <ol class="insc-etapes" aria-hidden="true"><li class="actif">${c.t('stages.inscription.etape1')}</li><li>${c.t('stages.inscription.etape2')}</li><li>${c.t('stages.inscription.etape3')}</li></ol>
    </div>
    <div class="insc-carte">
      <form data-formulaire class="formulaire" action="#" novalidate>
        <fieldset class="etape actif" data-etape="1">
          <legend>${c.t('stages.inscription.etape1')}</legend>
          <div class="champ"><label for="i-date">${c.t('stages.inscription.date')}</label>
            <select id="i-date" name="date" required><option value="">${c.t('stages.inscription.aucun')}</option>${S.dates.map((d) => html`<option value="${d.id}" data-stage="${d.type}" data-prix="${type(d.type).prix}">${d.nom} · ${periode(d)}</option>`)}</select></div>
        </fieldset>
        <fieldset class="etape" data-etape="2">
          <legend>${c.t('stages.inscription.etape2')}</legend>
          <div class="champs-2">
            <div class="champ"><label for="i-prenom">${c.t('stages.inscription.prenom')}</label><input id="i-prenom" name="prenom" autocomplete="off" required></div>
            <div class="champ"><label for="i-nom">${c.t('stages.inscription.nom')}</label><input id="i-nom" name="nom" autocomplete="off" required></div>
          </div>
          <div class="champs-2">
            <div class="champ"><label for="i-naissance">${c.t('stages.inscription.naissance')}</label><input id="i-naissance" name="naissance" type="date" required></div>
            <div class="champ"><label for="i-taille">${c.t('stages.inscription.taille')}</label><select id="i-taille" name="taille"><option>116</option><option>128</option><option selected>140</option><option>152</option><option>164</option><option>S</option><option>M</option></select></div>
          </div>
          <div class="champ"><label for="i-club">${c.t('stages.inscription.club')}</label><input id="i-club" name="club" autocomplete="off"></div>
        </fieldset>
        <fieldset class="etape" data-etape="3">
          <legend>${c.t('stages.inscription.etape3')}</legend>
          <div class="champ"><label for="i-parent">${c.t('stages.inscription.parent')}</label><input id="i-parent" name="parent" autocomplete="name" required></div>
          <div class="champs-2">
            <div class="champ"><label for="i-email">${c.t('stages.inscription.email')}</label><input id="i-email" name="email" type="email" autocomplete="email" required></div>
            <div class="champ"><label for="i-tel">${c.t('stages.inscription.tel')}</label><input id="i-tel" name="tel" type="tel" autocomplete="tel" required></div>
          </div>
          <p class="mention-donnees">${c.tb('stages.inscription.donnees')}</p>
        </fieldset>
        <div class="insc-boutons">
          <button type="button" class="bouton bouton--contour" data-etape-retour hidden>${c.t('stages.inscription.retour')}</button>
          <button type="button" class="bouton" data-etape-suivant>${c.t('stages.inscription.suivant')}</button>
          <button type="submit" class="bouton" data-etape-envoi>${c.t('stages.inscription.envoyer')}</button>
        </div>
        <p data-message-envoi data-texte="${c.s('stages.inscription.simule')}" role="status" tabindex="-1" hidden></p>
      </form>
      <aside class="recap" aria-live="polite">
        <p class="recap-titre">${c.t('stages.inscription.recap')}</p>
        <p class="recap-stage" data-recap-stage>${c.t('stages.inscription.aucun')}</p>
        <p class="recap-total"><span>${c.t('stages.inscription.total')}</span> <strong data-recap-prix data-prix>CHF –</strong></p>
      </aside>
    </div>
  </div>
</section>

<section class="s-faq fond-craie" id="questions">
  <div class="conteneur f-deux">
    <div>
      <h2 data-anime="lignes">${c.t('stages.faq.titre')}</h2>
      ${c.media({ nom: 'stages-questions', alt: 'Joueuses du stage Girls à l\'entraînement sur le synthétique', classe: 'f-media', sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <div data-anime="cascade">${c.donnees.contenu.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}</div>
  </div>
</section>

<section class="rappel fond-bleu" id="secretariat">
  <div class="conteneur rappel-grille">
    <p class="rappel-date" aria-hidden="true"><strong>${jour(suivante.debut)}</strong><span>${mois(suivante.debut)}</span></p>
    <div>
      <p class="rappel-prochain">${c.t('stages.tete.info')} · ${type(suivante.type).nom} · ${prix(type(suivante.type).prix)}</p>
      <h2 data-anime="lignes">${c.t('stages.fin.titre')}</h2>
      <p data-anime>${c.t('stages.fin.texte')}</p>
    </div>
    <p class="rappel-actions" data-anime>${c.lien('contact', { ancre: 'message', params: 'sujet=Stages', classe: 'bouton', texte: c.t('stages.fin.action'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>
`;
};
