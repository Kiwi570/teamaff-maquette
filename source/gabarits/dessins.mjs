/* Dessins et petits calculs partagés par les pages : ballon, gardien, dates des stages. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Ballon dessiné : un pentagone au centre, cinq demi-pentagones au bord, rognés par le cercle. */
const pent = (cx, cy, r, rot = -90) => Array.from({ length: 5 }, (_, k) => {
  const a = ((rot + 72 * k) * Math.PI) / 180;
  return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');
export function ballon(id = 'b') {
  const bords = Array.from({ length: 5 }, (_, k) => {
    const a = ((-90 + 72 * k) * Math.PI) / 180;
    return { x: 50 * Math.cos(a), y: 50 * Math.sin(a), ix: 15 * Math.cos(a), iy: 15 * Math.sin(a), ox: 38 * Math.cos(a), oy: 38 * Math.sin(a), rot: -90 + 72 * k + 180 };
  });
  const s = `<svg class="ballon-svg" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><defs><clipPath id="clip-${id}"><circle r="47"/></clipPath></defs>`
    + `<circle r="47" fill="#ffffff"/><g clip-path="url(#clip-${id})" fill="#0E1A13" stroke="#0E1A13" stroke-width="2.2" stroke-linejoin="round">`
    + `<polygon points="${pent(0, 0, 15)}"/>`
    + bords.map((b) => `<line x1="${b.ix.toFixed(1)}" y1="${b.iy.toFixed(1)}" x2="${b.ox.toFixed(1)}" y2="${b.oy.toFixed(1)}" fill="none"/><polygon points="${pent(b.x, b.y, 13, b.rot)}"/>`).join('')
    + `</g><circle r="47" fill="none" stroke="#0E1A13" stroke-width="3"/></svg>`;
  return brut(s);
}

/* Gardien dessiné de face, en tenue jaune fluo comme les gardiens du Team. */
export function gardien() {
  return brut(`<svg class="gardien-svg" viewBox="0 0 120 170" aria-hidden="true" focusable="false">
<g class="gardien-bras"><path d="M22 58 L4 22" stroke="#E4FF3A" stroke-width="14" stroke-linecap="round" fill="none"/><path d="M98 58 L116 22" stroke="#E4FF3A" stroke-width="14" stroke-linecap="round" fill="none"/>
<circle cx="4" cy="18" r="10" fill="#0E1A13"/><circle cx="116" cy="18" r="10" fill="#0E1A13"/></g>
<path d="M44 112 L38 160" stroke="#0E1A13" stroke-width="15" stroke-linecap="round"/><path d="M76 112 L82 160" stroke="#0E1A13" stroke-width="15" stroke-linecap="round"/>
<rect x="24" y="48" width="72" height="62" rx="22" fill="#E4FF3A"/><rect x="34" y="96" width="52" height="24" rx="8" fill="#0E1A13"/>
<circle cx="60" cy="30" r="18" fill="#7a4b2e"/><path d="M42 26 Q60 6 78 26 L78 22 Q60 2 42 22 Z" fill="#0E1A13"/>
</svg>`);
}

/* Dates : « du mardi 30 mars au jeudi 1er avril 2027 », calculées à l'heure de Fribourg. */
/* Les dates du fichier sont des heures de Fribourg sans fuseau : lues et écrites en UTC, elles ne bougent pas. */
const jour = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const an = new Intl.DateTimeFormat('fr-FR', { year: 'numeric', timeZone: 'UTC' });
const lire = (x) => new Date(`${x}:00Z`);
const premier = (s) => s.replace(/(^|\s)1 /, '$11er ');
export function periode(d) {
  const a = lire(d.debut), b = lire(d.fin);
  return `du ${premier(jour.format(a))} au ${premier(jour.format(b))} ${an.format(b)}`;
}
export function heures(d) {
  const h = (x) => { const [hh, mm] = x.slice(11, 16).split(':').map(Number); return `${hh} h${mm ? String(mm).padStart(2, '0') : ''}`; };
  return `de ${h(d.debut)} le premier jour à ${h(d.fin)} le dernier`;
}
export const prochaines = (dates, type) => dates.filter((d) => (!type || d.type === type) && lire(d.fin) > new Date());
export const prix = (n) => `CHF ${n}.–`;
