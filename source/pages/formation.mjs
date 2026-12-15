/* La formation : le Team, cinq régions, les filières, les Young Boys, le féminin, la philosophie, l'organigramme. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'formation', fichier: 'formation', imagePartage: 'formation-ouverture-1280.webp' };

export default (c) => {
  const F = c.donnees.filiere, K = c.donnees.contenu;
  /* Schéma des régions : cinq ronds sur un arc, reliés au rond central. */
  const pts = K.regions.map((nom, i) => { const a = Math.PI * (1.06 + (i * 0.88) / 4); return { nom, x: 300 + 232 * Math.cos(a), y: 330 + 232 * Math.sin(a) + 120 }; });
  return html`
<section class="f-tete fond-bleu" id="debut">
  <div class="f-tete-grille">
    <div class="f-tete-texte">
      <p class="surtitre">${c.t('formation.tete.surtitre')}</p>
      <h1 data-anime="lignes">${c.t('formation.tete.titre')}</h1>
      <p data-anime>${c.t('formation.tete.texte')}</p>
      <p class="f-tete-actions" data-anime>${c.lien('contact', { ancre: 'essai', classe: 'bouton', texte: c.t('formation.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="f-tete-info" data-info-cle>${c.t('formation.tete.info')}</span></p>
      <ul class="plots-regions" aria-label="${c.s('formation.regions.titre')}">${K.regions.map((r, i) => html`<li style="--i:${i}"><span class="cone" aria-hidden="true" data-effet="plots-qui-tombent"></span><span>${r}</span></li>`)}</ul>
    </div>
    ${c.media({ nom: 'formation-ouverture', alt: 'Toutes les équipes du Team AFF-FFV en bleu, réunies devant un pont couvert en bois', priorite: true, classe: 'f-tete-media', sizes: '(max-width: 760px) 92vw, 52vw', cadrage: '50% 62%', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  </div>
</section>

<section class="f-objectifs fond-craie" id="team">
  <div class="conteneur f-deux">
    <div>
      <h2 data-anime="lignes">${c.t('formation.objectifs.titre')}</h2>
      <p data-anime>${c.t('formation.objectifs.texte')}</p>
    </div>
    <ul class="coches" data-anime="cascade" data-effet="coches" data-visuel>${K.objectifs.map((o, i) => html`<li style="--i:${i}"><span class="coche" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg></span>${o}</li>`)}</ul>
  </div>
</section>

<section class="f-regions fond-bleu" id="regions">
  <div class="conteneur f-deux f-deux--inverse">
    <figure class="schema" data-visuel>
      <svg viewBox="0 0 600 560" role="img" aria-label="${c.s('formation.regions.schema')}" data-fx="trace">
        ${pts.map((p) => html`<path d="M${p.x.toFixed(0)} ${p.y.toFixed(0)} L300 450" fill="none" stroke="#0B4A8F" stroke-width="6" stroke-linecap="round" data-fx-trait/>`)}
        ${pts.map((p) => html`<g><circle cx="${p.x.toFixed(0)}" cy="${p.y.toFixed(0)}" r="54" fill="#ffffff" stroke="#0B4A8F" stroke-width="4"/><text x="${p.x.toFixed(0)}" y="${(p.y + 6).toFixed(0)}" text-anchor="middle" class="schema-nom">${p.nom}</text></g>`)}
        <circle cx="300" cy="450" r="92" fill="#E4FF3A"/><text x="300" y="459" text-anchor="middle" class="schema-un">${c.t('formation.regions.un')}</text>
      </svg>
    </figure>
    <div>
      <h2 data-anime="lignes">${c.t('formation.regions.titre')}</h2>
      <p data-anime>${c.t('formation.regions.texte')}</p>
    </div>
  </div>
</section>

<section class="f-filieres fond-craie" id="filieres">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('formation.filieres.titre')}</h2>
    <p data-anime>${c.t('formation.filieres.texte')}</p>
    <div class="f-colonnes">
      ${['garcons', 'filles'].map((g) => html`<div class="f-col">
        <h3>${c.t(`formation.filieres.${g}`)}</h3>
        <ol class="categories" data-anime="cascade">${F[g].filter((x) => x.annees).map((x) => html`<li><strong>${x.cat}</strong><span class="cat-nom cat-nom--${x.nom}">${x.nom}</span><span class="cat-annees">${c.t(g === 'filles' ? 'formation.filieres.nees' : 'formation.filieres.nes')} ${x.annees}</span><span class="cat-texte">${x.texte}</span></li>`)}</ol>
      </div>`)}
    </div>
    <div class="detection" data-anime>
      <h3>${c.t('formation.filieres.detection')}</h3>
      <p>${c.t('formation.filieres.detectionTexte')}</p>
    </div>
  </div>
</section>

<section class="f-yb fond-encre" id="young-boys">
  <div class="conteneur f-deux">
    <div>
      <h2 data-anime="lignes">${c.t('formation.yb.titre')}</h2>
      <p data-anime>${c.t('formation.yb.texte')}</p>
      <p class="fleche-yb" aria-hidden="true"><span>M15</span><span class="fleche-trait" data-effet="fleche-vers-berne"></span><span>BSC YB</span></p>
    </div>
    ${c.media({ nom: 'young-boys', alt: c.s('formation.yb.alt'), classe: 'f-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="f-feminin fond-craie" id="feminin">
  <div class="conteneur f-deux f-deux--inverse">
    ${c.media({ nom: 'feminin', alt: 'Deux joueuses du stage, pouce levé sur le terrain', classe: 'f-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('formation.feminin.titre')}</h2>
      <p data-anime>${c.t('formation.feminin.texte')}</p>
      <p data-anime>${c.lien('stages', { params: 'stage=girls', ancre: 'inscription', classe: 'lien-fleche', texte: c.t('formation.feminin.lien') })}</p>
    </div>
  </div>
</section>

<section class="f-philo fond-bleu" id="philosophie">
  <div class="conteneur f-philo-grille">
    <div>
      <h2 data-anime="lignes">${c.t('formation.philo.titre')}</h2>
      <ul class="piliers" data-anime="cascade">${K.piliers.map((p) => html`<li><h3>${p.titre}</h3><p>${p.texte}</p></li>`)}</ul>
    </div>
    ${c.media({ nom: 'formation-philo', alt: 'Jeune gardienne qui relance le ballon à la main', classe: 'f-philo-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="f-orga fond-craie" id="organigramme">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('formation.orga.titre')}</h2>
    <p data-anime>${c.t('formation.orga.texte')}</p>
    <div class="orga" data-visuel>
      <p class="orga-tete">${c.t('formation.orga.comite')}</p>
      <span class="orga-lien" aria-hidden="true" data-effet="organigramme"></span>
      <p class="orga-tete orga-tete--dg">${c.t('formation.orga.directeur')}</p>
      <span class="orga-lien" aria-hidden="true" data-effet="organigramme"></span>
      <ul class="orga-poles" data-anime="cascade">${K.poles.map((p) => html`<li><p class="orga-pole">${p.nom}</p><ul>${p.items.map((x) => html`<li>${x}</li>`)}</ul></li>`)}</ul>
    </div>
  </div>
</section>

<section class="bande fond-encre" id="essai-bande">
  <div class="conteneur bande-grille">
    <div>
      <h2 data-anime="lignes">${c.t('formation.fin.titre')}</h2>
      <p data-anime>${c.t('formation.fin.texte')}</p>
    </div>
    <p data-anime>${c.lien('contact', { ancre: 'essai', classe: 'bouton', texte: c.t('formation.fin.action'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>
`;
};
