/* Page 404 : le gardien a bloqué le ballon. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <h1 data-anime="lettres">${c.t('introuvable.titre')}</h1>
      <p data-anime data-info-cle>${c.t('introuvable.texte')}</p>
      <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    </div>
    ${c.media({ nom: 'stage-gardiens', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom" data-iris-centre' })}
  </div>
</section>
`;
