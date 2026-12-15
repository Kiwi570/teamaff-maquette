/* TPF St-Nicolas Cup : grand titre puis bandeau sous la neige, dehors et dedans, vainqueurs, éditions, partenaires. */
import { html } from '../../outils/gabarit.mjs';
import { ballon } from '../gabarits/dessins.mjs';

export const page = { cle: 'st-nicolas-cup', fichier: 'st-nicolas-cup', imagePartage: 'cup-ouverture-1280.webp' };

export default (c) => {
  const K = c.donnees.cup;
  return html`
<section class="c-tete fond-encre" id="debut">
  <div class="conteneur c-tete-haut">
    <div>
      <p class="surtitre">${c.t('cup.tete.surtitre')}</p>
      <h1 class="c-titre" data-anime="lignes">${c.tb('cup.tete.titre')}</h1>
    </div>
    <img class="c-logo" src="/assets/images/st-nicolas-cup-320.webp" alt="TPF St-Nicolas Cup, Fribourg" width="320" height="282">
  </div>
  <div class="conteneur c-tete-bas">
    <p data-anime>${c.t('cup.tete.texte')}</p>
    <p class="c-tete-actions" data-anime><a class="bouton" href="#vainqueurs" data-action-principale data-survol="magnetique">${c.t('cup.tete.action')}</a><span data-info-cle>${c.t('cup.tete.info')}</span></p>
  </div>
  <div class="c-bandeau">
    ${c.media({ nom: 'cup-ouverture', alt: 'Joueurs qui s\'élancent en criant de joie sous la neige pendant la St-Nicolas Cup', priorite: true, classe: 'c-bandeau-media', sizes: '100vw', cadrage: '44% 58%', attrs: 'data-iris-centre data-fx="parallaxe"' })}
    <canvas class="neige" aria-hidden="true" data-effet="neige"></canvas>
  </div>
</section>

<section class="c-lieux fond-craie" id="lieux">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cup.lieux.titre')}</h2>
    <p data-anime>${c.t('cup.lieux.categories')}</p>
    <div class="lieux">
      <article class="lieu">
        ${c.media({ nom: 'cup-match', alt: c.s('cup.lieux.alt'), classe: 'lieu-media', sizes: '(max-width: 760px) 92vw, 44vw' })}
        <h3>${c.t('cup.lieux.dehors')}</h3>
        <p>${c.t('cup.lieux.dehorsTexte')}</p>
      </article>
      <span class="lieux-ballon" aria-hidden="true" data-effet="dehors-dedans">${ballon('lieux')}</span>
      <article class="lieu lieu--salle">
        <div class="salle" data-visuel aria-hidden="true">
          <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid meet"><rect x="10" y="10" width="380" height="220" rx="6" fill="#C9A06B"/><g fill="none" stroke="#ffffff" stroke-width="3"><rect x="22" y="22" width="356" height="196"/><line x1="200" y1="22" x2="200" y2="218"/><circle cx="200" cy="120" r="30"/><path d="M22 70 A 60 60 0 0 1 22 170"/><path d="M378 70 A 60 60 0 0 0 378 170"/><rect x="12" y="100" width="10" height="40"/><rect x="378" y="100" width="10" height="40"/></g></svg>
        </div>
        <h3>${c.t('cup.lieux.dedans')}</h3>
        <p>${c.t('cup.lieux.dedansTexte')}</p>
      </article>
    </div>
  </div>
</section>

<section class="c-vainqueurs fond-bleu" id="vainqueurs">
  <div class="conteneur cup-grille">
    <div>
      <h2 data-anime="lignes">${c.t('cup.vainqueurs.titre')}</h2>
      <p data-anime>${c.t('cup.vainqueurs.texte')}</p>
      <ul class="vainqueurs vainqueurs--grand" data-anime="cascade">
        ${K.vainqueurs.map((v) => html`<li${v.nous ? ' class="nous"' : ''}><span>${v.cat}</span><strong>${v.club}</strong></li>`)}
      </ul>
    </div>
    ${c.media({ nom: 'cup-joie', alt: c.s('cup.vainqueurs.alt'), classe: 'cup-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="c-editions fond-encre" id="editions">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cup.editions.titre')}</h2>
    <p data-anime>${c.t('cup.editions.texte')}</p>
    <div class="frise" data-visuel>
      <span class="frise-ligne" aria-hidden="true"><span data-effet="frise-des-editions"></span></span>
      <ol class="frise-liste">${K.editions.map((a, i) => html`<li style="--i:${i}"><span class="frise-point" aria-hidden="true"></span><span>${a}</span></li>`)}</ol>
    </div>
    <h3 class="c-clubs-titre">${c.t('cup.clubs.titre')}</h3>
    <p>${c.t('cup.clubs.texte')}</p>
    <ul class="clubs" data-anime="cascade">${K.clubs.map((n) => html`<li>${n}</li>`)}</ul>
  </div>
</section>

<section class="c-partenaires fond-craie" id="partenaires">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('cup.partenaires.titre')}</h2>
    <ul class="logos logos--cup" data-anime="cascade" data-visuel>
      ${K.partenaires.map((p) => html`<li><img src="/assets/images/${p.image}-320.webp" alt="${p.nom}" loading="lazy" width="320" height="${p.h}"></li>`)}
    </ul>
  </div>
</section>

<section class="bande fond-bleu" id="organisateurs">
  <div class="conteneur bande-grille">
    <div>
      <h2 data-anime="lignes">${c.t('cup.fin.titre')}</h2>
      <p data-anime>${c.t('cup.fin.texte')}</p>
    </div>
    <p data-anime>${c.lien('contact', { ancre: 'message', params: 'sujet=St-Nicolas%20Cup', classe: 'bouton', texte: c.t('cup.fin.action'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>
`;
};
