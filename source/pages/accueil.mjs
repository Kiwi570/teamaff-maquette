/* Accueil du Team AFF-FFV · direction « Coup d'envoi ».
   Plan : ouverture · le tir au but (moment, les quatre stages) · la filière · un seul team · St-Nicolas Cup · philosophie ·
   partenaires · grand appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ballon, gardien, periode, prochaines, prix } from '../gabarits/dessins.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

export default (c) => {
  const S = c.donnees.stages, F = c.donnees.filiere, K = c.donnees.cup;
  const suivante = prochaines(S.dates)[0];
  const typeSuivant = S.types.find((t) => t.cle === suivante.type);
  const listeDates = (cle) => brut(JSON.stringify(prochaines(S.dates, cle).map((d) => ({ fin: d.fin, texte: (cle ? '' : S.types.find((t) => t.cle === d.type).nom + ' · ') + periode(d) }))).replace(/&/g, '&amp;').replace(/'/g, '&#39;'));
  const ordreZones = ['hg', 'hd', 'bg', 'bd'];
  const zones = ordreZones.map((z) => S.types.find((t) => t.zone === z));
  return html`
<section class="hero ecran" id="debut">
  <svg class="hero-craie" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-audit-ignorer><circle cx="760" cy="520" r="300" fill="none" stroke="currentColor" stroke-width="4"/><line x1="760" y1="-20" x2="760" y2="1020" stroke="currentColor" stroke-width="4"/><circle cx="760" cy="520" r="9" fill="currentColor"/></svg>
  <div class="hero-texte">
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${c.t('accueil.hero.l1')}</span> <span class="hero-ligne">${c.t('accueil.hero.l2')}</span> <span class="hero-ligne">${c.t('accueil.hero.l3')} <mark>${c.t('accueil.hero.l3mot')}</mark></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('stages', { ancre: 'inscription', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="hero-info" data-info-cle><span>${c.t('accueil.hero.info')}</span> <strong data-prochaine='${listeDates()}'>${typeSuivant.nom} · ${periode(suivante)}</strong></p>
    </div>
  </div>
  <div class="hero-visuel">
    ${c.media({ nom: 'accueil-ouverture', alt: c.s('accueil.hero.alt'), priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 92vw, 46vw', cadrage: '54% 58%', attrs: 'data-effet="photo-qui-respire"' })}
    <div class="hero-ballon" data-iris-centre="disque" aria-hidden="true"><span class="hero-ballon-in" data-effet="ballon-qui-jongle">${ballon('hero')}</span></div>
    <span class="hero-ombre" aria-hidden="true"></span>
    <div class="macaron" aria-hidden="true" data-superpose><svg viewBox="0 0 200 200"><defs><path id="cercle-macaron" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/></defs><g class="macaron-tour" data-effet="macaron-qui-tourne"><text class="macaron-texte" textLength="440" lengthAdjust="spacing"><textPath href="#cercle-macaron">${c.t('accueil.hero.macaron')}</textPath></text></g><circle cx="100" cy="100" r="40" fill="#ffffff"/><image href="/assets/images/logo-240.webp" x="70" y="66" width="60" height="68"/></svg></div>
  </div>
</section>

<section class="tir" id="stages-tir" data-moment aria-labelledby="tir-titre">
  <div class="tir-grille conteneur">
    <div class="tir-texte">
      <p class="surtitre">${c.t('accueil.tir.surtitre')}</p>
      <h2 id="tir-titre" data-anime="lignes">${c.t('accueil.tir.titre')}</h2>
      <p class="tir-intro">${c.t('accueil.tir.texte')}</p>
    </div>
    <div class="tir-scene" data-visuel>
      <div class="tir-but">
        <svg class="tir-filet" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
          <defs><pattern id="maille" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M0 7 L7 0 L14 7 L7 14 Z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/></pattern></defs>
          <g class="tir-maille"><rect x="0" y="0" width="400" height="200" fill="url(#maille)"/></g>
          <path class="tir-fond" d="M3 3 L34 28 H366 L397 3 M34 28 V182 L3 200 M366 28 V182 L397 200 M34 182 H366" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.5"/>
          <path class="tir-poteaux" d="M3 200 V3 H397 V200" fill="none" stroke="#ffffff" stroke-width="7" stroke-linejoin="round"/>
        </svg>
        <span class="tir-surface" aria-hidden="true"></span>
        <div class="tir-gardien" aria-hidden="true" data-audit-ignorer>${gardien()}</div>
        <div class="tir-zones" role="group" aria-label="${c.s('accueil.tir.region')}">
          ${zones.map((t) => html`<button type="button" class="zone zone--${t.zone}" data-zone="${t.zone}" data-stage="${t.cle}" aria-label="${c.s('accueil.tir.viser')} ${t.nom}, ${t.age}, ${prix(t.prix)}"><span class="zone-etiquette"><span class="zone-nom">${t.nom}</span><span class="zone-info">${t.age} · ${prix(t.prix)}</span></span></button>`)}
        </div>
      </div>
      <div class="tir-point">
        <button type="button" class="tir-ballon" data-effet="tir-au-but" aria-label="${c.s('accueil.tir.consigne')}">${ballon('tir')}</button>
        <span class="tir-ombre" aria-hidden="true"></span>
      </div>
      <p class="tir-consigne">${c.t('accueil.tir.consigne')}</p>
      <div class="tir-defi">
        <p class="tir-defi-titre">${c.t('accueil.tir.defi')}</p>
        <ol class="tir-compteur" aria-label="${c.s('accueil.tir.defi')}">${S.types.map((t) => html`<li data-compte="${t.cle}"><span class="tir-mini" aria-hidden="true">${ballon(`m-${t.cle}`)}</span><span class="visuellement-cache">${t.nom}</span></li>`)}</ol>
        <p class="tir-carton" aria-live="polite" data-effet="carton-plein">${c.t('accueil.tir.carton')}</p>
      </div>
      <p class="tir-butmsg" aria-hidden="true" data-audit-ignorer>${c.t('accueil.tir.but')}</p>
    </div>
    <div class="tir-fiches" aria-live="polite">
      ${S.types.map((t) => html`<article class="fiche${t.cle === typeSuivant.cle ? ' actif' : ''}" data-fiche="${t.cle}">
        <p class="fiche-tag">${c.t('accueil.tir.surtitre')}</p>
        <h3>${t.nom}</h3>
        <ul class="fiche-faits"><li>${t.public}</li><li>${t.duree}</li><li>${t.places} ${c.t('commun.places')}</li></ul>
        <p class="fiche-prix" data-prix>${prix(t.prix)} <small>${c.t('commun.toutCompris')}</small></p>
        <p class="fiche-date"><span>${c.t('accueil.tir.prochaine')}</span> <strong data-prochaine='${listeDates(t.cle)}'>${periode(prochaines(S.dates, t.cle)[0])}</strong></p>
        <p class="fiche-actions">${c.lien('stages', { ancre: 'inscription', params: `stage=${t.cle}`, classe: 'bouton', texte: c.t('accueil.tir.inscrire') })}</p>
      </article>`)}
    </div>
  </div>
</section>

<section class="filiere fond-craie" id="filiere">
  <div class="conteneur">
    <div class="filiere-tete">
      <div>
        <p class="surtitre">${c.t('accueil.filiere.surtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.filiere.titre')}</h2>
      </div>
      <div>
        <p data-anime>${c.t('accueil.filiere.texte')}</p>
        <div class="bascule" role="group" aria-label="${c.s('accueil.filiere.choix')}">
          <button type="button" aria-pressed="true" data-filiere="garcons">${c.t('accueil.filiere.garcons')}</button>
          <button type="button" aria-pressed="false" data-filiere="filles">${c.t('accueil.filiere.filles')}</button>
        </div>
      </div>
    </div>
    <div class="annee" data-garcons='${brut(JSON.stringify(F.garcons.filter((x) => x.annees).flatMap((x) => x.annees.split(' et ').map((a) => [+a, x.cat, x.nom, x.texte]))).replace(/&/g, '&amp;').replace(/'/g, '&#39;'))}' data-filles='${brut(JSON.stringify(F.filles.filter((x) => x.annees).flatMap((x) => x.annees.split(' et ').map((a) => [+a, x.cat, x.nom, x.texte]))).replace(/&/g, '&amp;').replace(/'/g, '&#39;'))}'>
      <span hidden data-jeunes="${c.s('accueil.filiere.jeunes')}" data-ne="${c.s('accueil.filiere.nes')}" data-nee="${c.s('accueil.filiere.nees')}"></span>
      <p class="annee-titre">${c.t('accueil.filiere.annee')}</p>
      <div class="annee-chips" role="group" aria-label="${c.s('accueil.filiere.annee')}">${[2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019].map((a) => html`<button type="button" data-annee="${a}" aria-pressed="false">${a}</button>`)}</div>
      <p class="annee-resultat" aria-live="polite" data-effet="ton-annee">${c.t('accueil.filiere.anneeAide')}</p>
    </div>
    <div class="pistes">
    ${['garcons', 'filles'].map((g) => html`<div class="piste-wrap" data-visuel data-piste="${g}"${g === 'filles' ? ' data-inactif' : ''}>
      <h3 class="piste-titre">${c.t(`accueil.filiere.${g}`)}</h3>
      <div class="piste-ligne" aria-hidden="true"><span data-effet="ligne-de-touche"></span></div>
      <ol class="piste">
        ${F[g].map((x, i) => html`<li class="plot" style="--i:${i}" data-cat="${x.cat}"><span class="plot-rond" aria-hidden="true"></span><strong class="plot-cat">${x.cat}</strong><span class="plot-annees">${x.annees ? x.annees : x.nom}</span><span class="plot-texte">${x.annees ? x.nom : ''}</span></li>`)}
        ${g === 'garcons' ? html`<li class="plot plot--yb" style="--i:${F[g].length}"><span class="plot-rond" aria-hidden="true"></span><strong class="plot-cat">${c.t('accueil.filiere.yb')}</strong><span class="plot-annees">${c.t('accueil.filiere.ybTexte')}</span></li>` : ''}
      </ol>
    </div>`)}
    </div>
    <div class="filiere-pied">
      <p class="filiere-note">${c.t('accueil.filiere.saison')}</p>
      ${c.lien('contact', { ancre: 'essai', classe: 'bouton', texte: c.t('accueil.filiere.action'), attrs: 'data-survol="magnetique"' })}
    </div>
  </div>
</section>

<section class="depuis" id="team">
  <div class="conteneur depuis-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.depuis.titre')}</h2>
      <p data-anime>${c.t('accueil.depuis.texte')}</p>
      <ul class="compteurs" data-anime="cascade">
        <li><strong>1996</strong><span>${c.t('accueil.depuis.c1')}</span></li>
        <li><strong data-compteur="99">99</strong><span>${c.t('accueil.depuis.c2')}</span></li>
        <li><strong data-compteur="5">5</strong><span>${c.t('accueil.depuis.c3')}</span></li>
        <li><strong>1</strong><span>${c.t('accueil.depuis.c4')}</span></li>
      </ul>
      <p data-anime>${c.lien('formation', { classe: 'bouton bouton--contour', texte: c.t('accueil.depuis.lien') })}</p>
    </div>
    ${c.media({ nom: 'depuis-1996', alt: 'Jeune joueur du Team AFF-FFV qui jongle devant le but', classe: 'depuis-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="cup fond-encre" id="cup">
  <div class="conteneur cup-grille">
    <div class="cup-texte">
      <p class="surtitre">${c.t('accueil.cup.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.cup.titre')}</h2>
      <p data-anime>${c.t('accueil.cup.texte')}</p>
      <h3 class="cup-sous">${c.t('accueil.cup.vainqueurs')}</h3>
      <ul class="vainqueurs" data-anime="cascade">
        ${K.vainqueurs.map((v) => html`<li${v.nous ? ' class="nous"' : ''}><span>${v.cat}</span><strong>${v.club}</strong></li>`)}
      </ul>
      <p>${c.lien('st-nicolas-cup', { classe: 'bouton', texte: c.t('accueil.cup.lien'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
    ${c.media({ nom: 'cup-joie', alt: 'Joueurs invités, sourire aux lèvres sous les flocons de la St-Nicolas Cup', classe: 'cup-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
  </div>
  <div class="conteneur editions">
    <p class="editions-titre">${c.t('accueil.cup.editions')}</p>
    <ol class="editions-liste" data-anime="cascade" data-effet="neuf-ballons">${K.editions.map((a, i) => html`<li style="--i:${i}"><span class="editions-ballon" aria-hidden="true">${ballon(`e${i}`)}</span><span>${a}</span></li>`)}</ol>
  </div>
</section>

<section class="philo fond-craie" id="philosophie">
  <div class="conteneur philo-grille">
    ${c.media({ nom: 'philosophie', alt: c.s('accueil.philo.alt'), classe: 'philo-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-fx="zoom"' })}
    <figure class="philo-citation">
      <blockquote><p data-anime="mots">«&nbsp;${c.t('accueil.philo.citation')}&nbsp;»</p></blockquote>
      <svg class="philo-trait" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M4 16 C 90 4, 180 22, 270 10 S 380 8, 396 14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>
      <figcaption>${c.t('accueil.philo.source')}</figcaption>
      <p>${c.t('accueil.philo.texte')}</p>
      <p>${c.lien('formation', { ancre: 'philosophie', classe: 'lien-fleche', texte: c.t('accueil.philo.lien') })}</p>
    </figure>
  </div>
</section>

<section class="partenaires" id="partenaires">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('accueil.partenaires.titre')}</h2>
    <p data-anime>${c.t('accueil.partenaires.texte')}</p>
    <ul class="logos" data-anime="cascade" data-visuel>
      ${c.donnees.partenaires.map((p) => html`<li class="${p.principal ? 'logo-principal' : ''}">${p.principal ? html`<span class="logo-mention">${c.t('commun.partenaire')}</span>` : ''}<img src="/assets/images/${p.image}-320.webp" alt="${p.nom}" loading="lazy" width="320" height="${p.h}"></li>`)}
    </ul>
  </div>
</section>

<section class="appel" id="appel">
  ${c.media({ nom: 'appel', alt: 'Photo de groupe d\'un stage : des dizaines d\'enfants et leurs éducateurs sur la pelouse', classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
  <div class="conteneur appel-carte-wrap">
    <div class="appel-carte" data-effet="chasuble-qui-se-pose">
      <h2>${c.t('accueil.appel.titre')}</h2>
      <p>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions">
        ${c.lien('stages', { ancre: 'inscription', classe: 'bouton', texte: c.t('accueil.appel.stage'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('contact', { ancre: 'essai', classe: 'bouton bouton--sombre', texte: c.t('accueil.appel.essai'), attrs: 'data-survol="magnetique"' })}
      </p>
    </div>
  </div>
</section>
`;
};
