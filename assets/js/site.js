/* Team AFF-FFV · effets propres au projet. Le socle gère l'ouverture, le voile, l'en-tête, les boucles et la bibliothèque
   d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, versObjet, boucle, aller } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const petit = () => window.matchMedia('(max-width: 760px)').matches;

/* Dates : chaque [data-prochaine] garde la liste de ses dates ; on affiche la première qui n'est pas finie. */
function prochaines() {
  const maintenant = Date.now();
  $$('[data-prochaine]').forEach((el) => {
    let liste = [];
    try { liste = JSON.parse(el.dataset.prochaine); } catch { return; }
    const d = liste.find((x) => new Date(`${x.fin}:00+01:00`).getTime() > maintenant);
    if (d && el.textContent.trim() !== d.texte) el.textContent = d.texte;
  });
}

/* ---------- Accueil : ballon qui jongle et photo qui respire, après l'intro ---------- */
let jongle = null;
let entreeFaite = false;
function heroVivant() {
  const b = $('.hero-ballon-in'), ombre = $('.hero-ombre'), photo = $('.hero-media');
  if (!b || !gsap || jongle) return;
  jongle = gsap.timeline({ repeat: -1, paused: true })
    .to(b, { y: '-55%', rotation: 140, duration: 0.42, ease: 'power2.out' })
    .to(b, { y: '0%', rotation: 280, duration: 0.42, ease: 'power2.in' })
    .to(b, { scaleY: 0.9, scaleX: 1.06, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: '50% 100%' })
    .to(b, { y: '-30%', rotation: 360, duration: 0.3, ease: 'power2.out' })
    .to(b, { y: '0%', duration: 0.3, ease: 'power2.in' })
    .to({}, { duration: 0.9 });
  if (ombre) jongle.to(ombre, { scaleX: 0.7, opacity: 0.6, duration: 0.42, yoyo: true, repeat: 1, ease: 'power2.out' }, 0);
  const img = photo && photo.querySelector('img');
  const respire = photo ? gsap.timeline({ repeat: -1, yoyo: true, paused: true, defaults: { ease: 'sine.inOut' } })
    .fromTo(photo, { scale: 1, rotation: 0 }, { scale: 1.035, rotation: -1.2, duration: 3.2 }, 0)
    .fromTo(img, { scale: 1.02, xPercent: 0 }, { scale: 1.12, xPercent: -3, duration: 3.2 }, 0) : null;
  const tour = $('.macaron-tour') ? gsap.to('.macaron-tour', { rotation: -360, svgOrigin: '100 100', duration: 26, ease: 'none', repeat: -1, paused: true }) : null;
  ST()?.create({ trigger: '.hero', start: 'top bottom', end: 'bottom top', onToggle: (s) => { if (s.isActive) { jongle.play(); respire?.play(); tour?.play(); } else { jongle.pause(); respire?.pause(); tour?.pause(); } } });
  if (!document.hidden) { jongle.play(); respire?.play(); tour?.play(); }
}

/* ---------- Le moment : le tir au but ---------- */
function tirAuBut() {
  const sec = $('.tir');
  if (!sec || !gsap) return;
  const ballon = $('.tir-ballon', sec), ombre = $('.tir-ombre', sec), gardien = $('.tir-gardien', sec), corps = $('.gardien-svg', sec);
  const maille = $('.tir-maille', sec), msg = $('.tir-butmsg', sec), but = $('.tir-but', sec);
  const zones = $$('.zone', sec), fiches = $$('.fiche', sec);
  let premierGeste = false, enVol = false, derniere = null;
  const marquees = new Set(), carton = $('.tir-carton', sec);
  const marquer = (zone) => {
    zone.classList.add('marquee');
    const cle = zone.dataset.stage;
    if (marquees.has(cle)) return;
    marquees.add(cle);
    $(`.tir-compteur [data-compte="${cle}"]`, sec)?.classList.add('fait');
    if (marquees.size === 4 && carton) {
      carton.classList.add('vu-carton');
      gsap.fromTo(carton, { scale: 0.6 }, { scale: 1, duration: 0.5, ease: 'back.out(2.6)' });
      gsap.fromTo($$('.tir-compteur li', sec), { y: 0 }, { y: -12, duration: 0.25, yoyo: true, repeat: 3, stagger: 0.06, ease: 'power2.out', delay: 0.4 });
    }
  };
  /* Sur téléphone, la fiche est sous le but : on descend juste assez pour la voir en entier. */
  const voirFiche = () => {
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    const f = $('.fiche.actif', sec); if (!f) return;
    const r = f.getBoundingClientRect(), barres = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--barres-h')) || 0;
    const bas = window.innerHeight - barres - 12;
    if (r.bottom > bas) aller(window.scrollY + r.bottom - bas);
  };

  /* Démonstration : le ballon sautille sur le point de penalty jusqu'au premier geste, puis plus jamais. */
  const demo = gsap.timeline({ repeat: -1, paused: true, repeatDelay: 0.5 })
    .to(ballon, { y: -30, rotation: -40, duration: 0.3, ease: 'power2.out' })
    .to(ballon, { y: 0, rotation: -80, duration: 0.3, ease: 'power2.in' })
    .to(ballon, { y: -14, duration: 0.2, ease: 'power2.out' })
    .to(ballon, { y: 0, rotation: -100, duration: 0.2, ease: 'power2.in' });
  /* Le gardien se balance sur sa ligne (le corps seulement : le plongeon déplace le cadre). */
  const balance = gsap.fromTo(corps, { x: -14 }, { x: 14, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
  ST()?.create({ trigger: sec, start: 'top 85%', end: 'bottom 15%', onToggle: (s) => {
    if (s.isActive) { if (!premierGeste) demo.play(); if (!enVol) balance.play(); } else { demo.pause(); balance.pause(); }
  } });
  const arreterDemo = () => { if (premierGeste) return; premierGeste = true; demo.pause(); gsap.to(ballon, { y: 0, rotation: 0, duration: 0.15 }); };

  const montrer = (cle) => {
    fiches.forEach((f) => f.classList.toggle('actif', f.dataset.fiche === cle));
    const f = fiches.find((x) => x.dataset.fiche === cle);
    if (f) gsap.fromTo(f, { y: 22, rotation: -1.5 }, { y: 0, rotation: 0, duration: 0.5, ease: 'back.out(1.6)' });
  };

  function tirer(zone) {
    if (enVol || !zone) return;
    enVol = true; derniere = zone; arreterDemo(); balance.pause();
    gsap.set(ballon, { x: 0, y: 0 });
    const rb = ballon.getBoundingClientRect(), rz = zone.getBoundingClientRect(), rg = but.getBoundingClientRect();
    const z = zone.dataset.zone, gauche = z.endsWith('g'), haut = z.startsWith('h');
    const cx = rz.left + rz.width * (gauche ? 0.38 : 0.62), cy = rz.top + rz.height * (haut ? 0.45 : 0.6);
    const dx = cx - (rb.left + rb.width / 2), dy = cy - (rb.top + rb.height / 2);
    sec.style.setProperty('--impact-x', `${((cx - rg.left) / rg.width) * 100}%`);
    sec.style.setProperty('--impact-y', `${((cy - rg.top) / rg.height) * 100}%`);
    const sens = gauche ? 1 : -1;   /* le gardien plonge du mauvais côté */
    gsap.timeline()
      .to(ballon, { x: dx, duration: 0.55, ease: 'none' }, 0)
      .to(ballon, { keyframes: { y: [0, dy * 0.55 - 40, dy], easeEach: 'sine.out' }, duration: 0.55 }, 0)
      .to(ballon, { scale: 0.42, rotation: sens * -540, duration: 0.55, ease: 'power1.in' }, 0)
      .to(ombre, { opacity: 0, duration: 0.2 }, 0)
      .to(gardien, { xPercent: sens * 120, yPercent: haut ? -18 : 6, rotation: sens * 64, duration: 0.42, ease: 'power2.out' }, 0.1)
      .add(() => zone.classList.add('touchee'), 0.55)
      .fromTo(maille, { scale: 1 }, { scale: 1.07, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.55)
      .fromTo(msg, { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(2.4)' }, 0.58)
      .add(() => { montrer(zone.dataset.stage); marquer(zone); }, 0.7)
      .add(voirFiche, 1.25)
      .to(msg, { autoAlpha: 0, duration: 0.3 }, 1.45)
      .to(ballon, { opacity: 0, duration: 0.2 }, 1.35)
      .set(ballon, { x: 0, y: 0, scale: 1, rotation: 0 }, 1.6)
      .to([ballon, ombre], { opacity: 1, duration: 0.3 }, 1.65)
      .to(gardien, { xPercent: 0, yPercent: 0, rotation: 0, duration: 0.5, ease: 'power2.inOut' }, 1.45)
      .add(() => { zones.forEach((x) => x.classList.remove('touchee')); enVol = false; balance.play(); }, 2.0);
  }
  zones.forEach((zone) => zone.addEventListener('click', () => tirer(zone)));

  /* Le ballon se glisse vers le but : la zone vient du point de lâcher, sinon de la direction du geste. */
  let depart = null;
  ballon.addEventListener('pointerdown', (e) => {
    if (enVol) return;
    arreterDemo();
    depart = { x: e.clientX, y: e.clientY, bouge: false };
    ballon.setPointerCapture(e.pointerId);
  });
  ballon.addEventListener('pointermove', (e) => {
    if (!depart) return;
    const dx = e.clientX - depart.x, dy = e.clientY - depart.y;
    if (Math.hypot(dx, dy) > 8) depart.bouge = true;
    gsap.set(ballon, { x: Math.max(-70, Math.min(70, dx * 0.5)), y: Math.max(-90, Math.min(20, dy * 0.5)) });
  });
  const lacher = (e) => {
    if (!depart) return;
    const d = depart; depart = null;
    gsap.set(ballon, { x: 0, y: 0 });
    let zone = zones.find((z) => { const r = z.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
    if (!zone && d.bouge) {
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (dy < -20) zone = zones.find((z) => z.dataset.zone === `${dy < -110 ? 'h' : 'b'}${dx < 0 ? 'g' : 'd'}`);
    }
    if (!zone && !d.bouge) { const autres = zones.filter((z) => z !== derniere); zone = autres[Math.floor(Math.random() * autres.length)]; }
    if (zone) tirer(zone);
  };
  ballon.addEventListener('pointerup', lacher);
  ballon.addEventListener('pointercancel', () => { depart = null; gsap.set(ballon, { x: 0, y: 0 }); });
  ballon.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const autres = zones.filter((z) => z !== derniere); tirer(autres[Math.floor(Math.random() * autres.length)]); } });
}

/* ---------- La filière : bascule garçons et filles, ligne de touche qui se trace, plots qui s'allument ---------- */
function filiere() {
  const sec = $('.filiere');
  if (!sec) return;
  const boutons = $$('[data-filiere]', sec), wraps = $$('[data-piste]', sec);
  let progres = 0;
  const appliquer = () => {
    const w = wraps.find((x) => !x.hasAttribute('data-inactif')) || wraps[0];
    const ligne = $('.piste-ligne span', w), plots = $$('.plot', w);
    if (ligne && gsap) gsap.set(ligne, petit() ? { scaleX: 1, scaleY: progres } : { scaleY: 1, scaleX: progres });
    const n = Math.round(progres * plots.length + 0.25);
    plots.forEach((p, i) => p.classList.toggle('allume', i < n));
  };
  /* Choisis ton année : la catégorie de la saison, le plot qui s'allume. */
  const bloc = $('.annee', sec), resultat = $('.annee-resultat', sec), infos = $('[data-jeunes]', sec);
  let annee = null;
  const genre = () => (boutons.find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.filiere || 'garcons');
  const majAnnee = () => {
    if (!bloc || annee == null) return;
    const g = genre(), liste = JSON.parse(bloc.dataset[g] || '[]'), x = liste.find((y) => y[0] === annee);
    const w = wraps.find((v) => v.dataset.piste === g);
    $$('.plot', sec).forEach((p) => p.classList.remove('cible'));
    resultat.replaceChildren();
    if (x) {
      const fort = document.createElement('strong'); fort.textContent = `${x[1]} · ${x[2]}`;
      resultat.append(`${g === 'filles' ? infos.dataset.nee : infos.dataset.ne}\u00a0${annee}\u00a0: `, fort, ` · ${x[3]}`);
      $(`.plot[data-cat="${x[1]}"]`, w)?.classList.add('cible');
    } else resultat.textContent = infos.dataset.jeunes;
    if (gsap) gsap.fromTo(resultat, { y: 8, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
  };
  $$('[data-annee]', sec).forEach((b) => b.addEventListener('click', () => {
    annee = Number(b.dataset.annee);
    $$('[data-annee]', sec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    majAnnee();
  }));
  boutons.forEach((b) => b.addEventListener('click', () => {
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    wraps.forEach((w) => w.toggleAttribute('data-inactif', w.dataset.piste !== b.dataset.filiere));
    appliquer();
    const nouvelle = wraps.find((w) => !w.hasAttribute('data-inactif'));
    if (gsap && nouvelle) gsap.fromTo($$('.plot', nouvelle), { y: 18 }, { y: 0, duration: 0.45, stagger: 0.05, ease: 'power3.out' });
    majAnnee();
    ST()?.refresh();
  }));
  if (!ST()) { progres = 1; appliquer(); return; }
  ST().create({ trigger: sec, start: 'top 70%', end: 'bottom 75%', onUpdate: (s) => { progres = s.progress; appliquer(); }, onRefresh: (s) => { progres = s.progress; appliquer(); } });
  appliquer();
}

/* ---------- Grand appel : la carte se pose comme une chasuble sur le banc ---------- */
function appel() {
  const carte = $('.appel-carte');
  if (!carte || !gsap || !ST()) return;
  gsap.fromTo(carte, { y: 70, rotation: -2 }, { y: 0, rotation: 0, ease: 'none', scrollTrigger: { trigger: '.appel', start: 'top 90%', end: 'top 35%', scrub: 0.6 } });
}

/* ---------- Intro : le rond central se trace, le ballon tombe, puis devient le ballon de la page ---------- */
function finHero() { document.documentElement.classList.add('hero-fini'); heroVivant(); }

demarrer({
  preparer() {
    prochaines();
    tirAuBut();
    filiere();
    appel();
    pagesInterieures();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-rond circle, .ouverture-rond line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.1, ease: 'power2.inOut' }, 0)
      .fromTo('.ouverture-logo', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0.1)
      .fromTo('.ouverture-ballon', { y: '-45vh' }, { y: 0, duration: 0.6, ease: 'bounce.out' }, 0.25)
      .to('.ouverture-logo, .ouverture-ligne, .ouverture-rond', { opacity: 0, duration: 0.25 }, 0.85);
    versObjet(tl, { a: 1.0 });
    if ($('.hero-ligne')) {
      tl.fromTo('.hero-ligne', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.1 }, 1.5)
        .fromTo('.hero-intro, .hero-actions', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 }, 1.7)
        .call(finHero, null, 2.4);
    } else {
      tl.call(entreePage, null, 1.6);
    }
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('hero-fini');
    $('.plots-regions')?.classList.add('tombes'); entreeFaite = true; ondeRepere();
    if (gsap) gsap.set('.hero-ligne, .hero-intro, .hero-actions, .page-anim', { clearProps: 'transform,opacity' });
    heroVivant();
  },
  arrivee() {
    if (!gsap) return;
    if ($('.hero-ligne')) {
      gsap.fromTo('.hero-ligne', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
      gsap.fromTo('.hero-intro, .hero-actions', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, delay: 0.35, onComplete: finHero });
    } else entreePage();
  },
});

/* ---------- Pages intérieures ---------- */
function entreePage() {
  if (entreeFaite) return; entreeFaite = true;
  $('.plots-regions')?.classList.add('tombes');
  const prixEl = $('.s-prix');
  if (prixEl && gsap) gsap.fromTo(prixEl, { scale: 1.25, y: -24 }, { scale: 1, y: 0, duration: 0.7, ease: 'back.out(2)', transformOrigin: '0% 100%' });
  const rep = $('.k-repere');
  if (rep && gsap) gsap.fromTo(rep, { y: -90 }, { y: 0, duration: 0.8, ease: 'bounce.out', onComplete: ondeRepere });
}
function ondeRepere() {
  const o = $('.k-onde');
  if (!o || !gsap || o.__tl) return;
  o.__tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 }).fromTo(o, { scale: 0.3, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 1.4, ease: 'power2.out' });
  ST()?.create({ trigger: o, start: 'top bottom', end: 'bottom top', onToggle: (st) => (st.isActive ? o.__tl.play() : o.__tl.pause()) });
}

function formation() {
  const trait = $('.fleche-trait');
  if (trait && gsap && ST()) gsap.fromTo(trait, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.f-yb', start: 'top 75%', end: 'center 45%', scrub: 0.5 } });
  const liens = $$('.orga-lien');
  if (liens.length && gsap && ST()) gsap.fromTo(liens, { scaleY: 0 }, { scaleY: 1, transformOrigin: '50% 0', ease: 'none', stagger: 0.3, scrollTrigger: { trigger: '.orga', start: 'top 80%', end: 'top 45%', scrub: 0.5 } });
}

/* Stages : statuts calculés, compte à rebours, choix d'une date, formulaire en trois étapes. */
function stages() {
  const form = $('.s-inscription .formulaire');
  const maintenant = Date.now();
  const heure = (iso) => new Date(`${iso}:00+01:00`).getTime();
  $$('.date').forEach((li) => {
    const debut = heure(li.dataset.debut), fin = heure(li.dataset.fin), st = $('[data-statut]', li);
    if (fin < maintenant) { li.classList.add('passee'); st.textContent = 'Terminé'; $('.bouton', li)?.setAttribute('hidden', ''); }
    else if (debut <= maintenant) st.textContent = 'En cours';
    else { const j = Math.ceil((debut - maintenant) / 864e5); st.textContent = `Dans ${j} jours`; }
  });
  const compte = $('[data-compte-a-rebours]');
  if (compte) { const j = Math.max(0, Math.ceil((heure(compte.dataset.compteARebours) - maintenant) / 864e5)); compte.textContent = `Dans ${j} jours`; }
  if (!form) return;
  const select = $('#i-date', form), recapStage = $('[data-recap-stage]'), recapPrix = $('[data-recap-prix]');
  const etapes = $$('.etape', form), puces = $$('.insc-etapes li');
  const suivant = $('[data-etape-suivant]', form), retour = $('[data-etape-retour]', form);
  let n = 0;
  const recap = () => {
    const o = select.selectedOptions[0];
    recapStage.textContent = o && o.value ? o.textContent : 'Choisissez une date';
    recapPrix.textContent = o && o.value ? `CHF ${o.dataset.prix}.–` : 'CHF –';
    $$('.date').forEach((li) => li.classList.toggle('choisie', !!o && $('[data-date]', li)?.dataset.date === o.value));
  };
  const montrer = (i) => {
    n = i;
    etapes.forEach((e, k) => e.classList.toggle('actif', k === i));
    puces.forEach((p, k) => { p.classList.toggle('actif', k === i); p.classList.toggle('fait', k < i); });
    retour.hidden = i === 0;
    form.classList.toggle('derniere', i === etapes.length - 1);
    if (gsap) gsap.fromTo(etapes[i], { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out' });
    ST()?.refresh();
  };
  const valide = (fs) => {
    let ok = true;
    $$('input, select, textarea', fs).forEach((ch) => {
      const v = (ch.value || '').trim();
      let m = '';
      if (ch.required && !v) m = 'Ce champ est à remplir.';
      else if (v && ch.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Adresse e-mail à vérifier (exemple : nom@domaine.ch).';
      const id = `erreur-${ch.id}`;
      let p = document.getElementById(id);
      if (m) {
        if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); ch.closest('.champ').appendChild(p); ch.setAttribute('aria-describedby', id); }
        p.textContent = m; ch.setAttribute('aria-invalid', 'true'); if (ok) ch.focus(); ok = false;
      } else if (p) { p.textContent = ''; ch.removeAttribute('aria-invalid'); }
    });
    return ok;
  };
  suivant.addEventListener('click', () => { if (valide(etapes[n])) montrer(Math.min(etapes.length - 1, n + 1)); });
  retour.addEventListener('click', () => montrer(Math.max(0, n - 1)));
  select.addEventListener('change', recap);
  const choisir = (type, dateId) => {
    const opts = [...select.options].filter((o) => o.value && !$(`.date [data-date="${o.value}"]`)?.closest('.date')?.classList.contains('passee'));
    const o = (dateId && opts.find((x) => x.value === dateId)) || opts.find((x) => x.dataset.stage === type);
    if (o) select.value = o.value;
    recap(); montrer(0);
  };
  $$('[data-choisir]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    choisir(a.dataset.choisir, a.dataset.date);
    history.replaceState(null, '', `?stage=${a.dataset.choisir}${a.dataset.date ? `&date=${a.dataset.date}` : ''}#inscription`);
    aller($('#inscription'));
  }));
  const q = new URLSearchParams(location.search);
  if (q.get('stage') || q.get('date')) choisir(q.get('stage'), q.get('date')); else recap();
}

/* St-Nicolas Cup : neige sur le bandeau, ballon qui passe de dehors à dedans, frise des éditions. */
function cup() {
  const canvas = $('.neige');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, flocons = [];
    const taille = () => {
      const r = canvas.getBoundingClientRect(), d = Math.min(1.5, window.devicePixelRatio || 1);
      w = r.width; h = r.height; canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0);
      const nb = Math.round(Math.min(140, w / 9));
      flocons = Array.from({ length: nb }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.6, v: 18 + Math.random() * 38, o: Math.random() * 6.28 }));
    };
    taille(); new ResizeObserver(taille).observe(canvas);
    boucle(canvas, (dt, t) => {
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = 'rgba(255,255,255,.85)';
      flocons.forEach((f) => {
        f.y += f.v * dt; f.x += Math.sin(t * 0.8 + f.o) * 12 * dt;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
      });
    });
  }
  const b = $('.lieux-ballon');
  if (b && gsap && ST()) gsap.fromTo(b, { xPercent: -260, rotation: -200 }, { xPercent: 260, rotation: 200, ease: 'none', scrollTrigger: { trigger: '.lieux', start: 'top 85%', end: 'bottom 40%', scrub: 0.6 } });
  const ligne = $('.frise-ligne span'), points = $$('.frise-liste li');
  if (ligne && ST()) ST().create({ trigger: '.frise', start: 'top 85%', end: 'top 35%', onUpdate: (st) => { gsap.set(ligne, { scaleX: st.progress }); points.forEach((p, i) => p.classList.toggle('allume', i < Math.round(st.progress * points.length + 0.2))); }, onRefresh: (st) => { gsap.set(ligne, { scaleX: st.progress }); } });
}

/* Contact : le jour du jour dans les heures de réception, catégorie calculée selon l'année de naissance. */
function contact() {
  const jour = Number(new Intl.DateTimeFormat('en-GB', { weekday: 'short', timeZone: 'Europe/Zurich' }).format(new Date()).replace(/Mon|Tue|Wed|Thu|Fri|Sat|Sun/, (x) => ({ Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 })[x]));
  /* Le jour de réception du jour, sinon le prochain. */
  const lignes = $$('.k-heures li');
  const li = lignes.find((x) => Number(x.dataset.jour) === jour) || lignes.find((x) => Number(x.dataset.jour) > jour) || lignes[0];
  if (li) {
    li.classList.add(Number(li.dataset.jour) === jour ? 'aujourdhui' : 'prochain');
    li.setAttribute('data-effet', 'jour-du-jour');
    if (gsap) gsap.fromTo(li, { x: -14 }, { x: 0, duration: 0.6, ease: 'back.out(2)', delay: 0.6 });
  }
  const sel = $('#e-annee'), cat = $('[data-categorie]');
  if (!sel) return;
  const remplir = () => {
    const g = $('input[name="genre"]:checked')?.value || 'garcons';
    const liste = JSON.parse(sel.dataset[g === 'filles' ? 'anneesFilles' : 'anneesGarcons'] || '[]');
    const avant = sel.value;
    sel.innerHTML = '<option value="">–</option>' + liste.map((x) => `<option value="${x.a}">${x.a}</option>`).join('');
    if (liste.some((x) => String(x.a) === avant)) sel.value = avant;
    majCat();
  };
  const majCat = () => {
    const g = $('input[name="genre"]:checked')?.value || 'garcons';
    const liste = JSON.parse(sel.dataset[g === 'filles' ? 'anneesFilles' : 'anneesGarcons'] || '[]');
    const x = liste.find((y) => String(y.a) === sel.value);
    cat.textContent = x ? x.cat : '–';
    if (x && gsap) gsap.fromTo(cat, { scale: 0.92 }, { scale: 1, duration: 0.3, ease: 'back.out(3)' });
  };
  $$('input[name="genre"]').forEach((r) => r.addEventListener('change', remplir));
  sel.addEventListener('change', majCat);
}

function pagesInterieures() { formation(); stages(); cup(); contact(); }
