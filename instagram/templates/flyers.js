/**
 * Flyers à imprimer (A5 ou A4, page de 1080 × 1528) :
 *  - flyer : le prototype d'origine du docteur (losanges, brun et sable), complété ;
 *  - flyerlumiere : la version dans la charte « Lumière & lignes d'or », avec les photos du cabinet.
 *
 * Attributs lus par l'importateur du Studio (studio/model/importer.ts) :
 *  data-shape / data-fill / data-shadow : forme modifiable ; data-mask : forme du cadre photo ;
 *  data-bg : couleur de la page ; data-colors="raw" : couleurs propres au modèle, indépendantes de l'ambiance.
 *
 * ⚠️ Textes médicaux et arabes à relire par le Dr El Omari avant impression.
 */
import { brand, hours } from '../config.js';
import { icons, waves, logo } from '../brand/motifs.js';
import { clipPath } from '../brand/shapes.js';
import { photoUrl } from '../brand/photos.js';
import { md, rows, icon, head, frame } from './parts.js';
import { qr } from './qr.js';

const px = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}px`).join(';');

/** Forme découpée (losange, écusson) : .fill porte la couleur, le conteneur porte l'ombre. */
const cut = (shape, { left, top, width, height }, color, { name = '', shadow = false, inner = '', cls = '' } = {}) =>
  `<div class="fl-abs ${cls}${shadow ? ' fl-drop' : ''}" data-shape="${shape}" data-name="${name}"${shadow ? ' data-shadow="1"' : ''} style="${px({ left, top, width, height })}">
    <div class="fill" style="background:${color};clip-path:${clipPath(shape, width, height)}"></div>${inner}
  </div>`;

/** Ligne de contact : icône + texte. */
const line = (ic, text) => `<div class="fl-line"><span class="fl-ic">${icons[ic]}</span><p>${text}</p></div>`;

const contactLines = () => [
  line('phone', brand.phone),
  line('whatsapp', `WhatsApp ${brand.whatsapp}`),
  line('pin', `${brand.street}, ${brand.cityShort}`),
  line('globe', brand.website),
].join('');

const hoursLines = () => hours.filter((h) => h.time).map((h) => `<div class="fl-hr"><p>${h.fr}</p><p class="t">${h.time.join(' · ')}</p></div>`).join('');

const qrBlock = () => `<div class="fl-qr"><div class="qr" data-url="${brand.bookingUrl}">${qr(brand.bookingUrl)}</div><p class="fr">Rendez-vous en ligne</p><p class="ar">حجز موعد</p></div>`;

/* ------------------------------------------------------------------ */
/* Prototype complété                                                   */

/**
 * Couleurs du flyer : le marron du prototype (#52463a) et les couleurs du site (src/styles/global.css) :
 * sarcelle #0f6e77, sarcelle foncé #0b5960, or #c8a97e, or profond #9a7b4f, ivoire #faf8f4.
 *  struct : bandeau du logo, bordure de la photo, bandeau du bas ; col : colonne ; bar : bandeau du titre ;
 *  ac : textes arabes ; ic : icônes ; cap : icônes et titres sur le bandeau du bas ; bg : page.
 */
const PALETTES = {
  origine: { label: 'A · Marron et sable (prototype)', struct: '#52463a', col: '#dab184', bar: '#52463a', ac: '#7a5c36', ic: '#2b241e', cap: '#e9c9a1', bg: '#ffffff' },
  or: { label: 'B · Marron et or du site', struct: '#52463a', col: '#c8a97e', bar: '#86683d', ac: '#86683d', ic: '#52463a', cap: '#e8d3b0', bg: '#faf8f4' },
  sarcelle: { label: 'C · Marron et colonne sarcelle', struct: '#52463a', col: '#0f6e77', bar: '#0f6e77', ac: '#0f6e77', ic: '#52463a', cap: '#e8d3b0', bg: '#faf8f4' },
  inverse: { label: 'D · Sarcelle et colonne marron', struct: '#0b5960', col: '#52463a', bar: '#52463a', ac: '#0f6e77', ic: '#52463a', cap: '#e8d3b0', bg: '#faf8f4' },
  site: { label: 'E · Sarcelle et or, titre marron', struct: '#0b5960', col: '#c8a97e', bar: '#52463a', ac: '#0f6e77', ic: '#52463a', cap: '#e8d3b0', bg: '#faf8f4' },
  grege: { label: 'F · Marron et grège, touches sarcelle', struct: '#52463a', col: '#d9d2c7', bar: '#0f6e77', ac: '#0f6e77', ic: '#0f6e77', cap: '#d9d2c7', bg: '#ffffff' },
};
const PALETTE_OPTIONS = Object.fromEntries(Object.entries(PALETTES).map(([k, p]) => [k, p.label]));

const flyer = {
  label: 'Flyer du cabinet (prototype complété)',
  size: 'flyer',
  fields: [
    { k: 'palette', label: 'Couleurs', type: 'select', options: PALETTE_OPTIONS },
    { k: 'photo', label: 'Photo', type: 'photo' }, { k: 'photoPos', label: 'Cadrage photo (x% y%)', type: 'text' },
    { k: 'title1', label: 'Titre, ligne 1', type: 'text' }, { k: 'title2', label: 'Titre, ligne 2 (bandeau)', type: 'text' }, { k: 'titleAr', label: 'Titre (AR)', type: 'ar' },
    { k: 'textFr', label: 'Texte (FR)', type: 'textarea' },
    { k: 'services', label: '5 losanges (icône | FR | AR)', type: 'textarea' },
    { k: 'points', label: '6 soins, un par ligne', type: 'textarea' },
  ],
  defaults: {
    palette: 'grege', photo: 'flyer-sourire', photoPos: '50% 50%',
    title1: 'Soins dentaires', title2: 'professionnels', titleAr: 'رعاية مهنية لأسنانكم',
    textFr: 'Du contrôle à l’implant, chaque étape vous est expliquée. Radiographie 3D et scanner intra-oral au cabinet.',
    services: [
      'toothShield | Prévention | الوقاية',
      'implant | Implants | زراعة الأسنان',
      'toothAligner | Aligneurs | التقويم الشفاف',
      'toothSurgery | Chirurgie orale | جراحة الفم',
      'toothSparkle | Blanchiment | تبييض الأسنان',
    ].join('\n'),
    points: 'Facettes\nSmile design\nCouronnes\nSoin des caries\nSoin des gencives\nDents de sagesse',
  },
  render(d) {
    const p = PALETTES[d.palette] ?? PALETTES.origine;
    // Centres des 5 losanges, en quinconce comme sur le prototype
    const spots = [[180, 414], [400, 592], [180, 770], [400, 948], [180, 1126]];
    const H = 160;
    const diamonds = rows(d.services).slice(0, 5).map(([ic, fr, ar], i) => cut('diamond', { left: spots[i][0] - H, top: spots[i][1] - H, width: 2 * H, height: 2 * H }, '#ffffff', {
      name: `Losange ${i + 1}`, shadow: true, cls: 'fl-dia',
      inner: `<span class="ic">${icon(ic)}</span><div class="ln" data-shape="line" data-fill="#8f867d"></div><p class="fr">${md(fr)}</p><p class="ar">${md(ar ?? '')}</p>`,
    })).join('');
    const photoBox = { left: 0, top: 0, width: 1046, height: 800 };
    return `<div class="ig fl fl1" data-tone="light" data-size="flyer" data-bg="${p.bg}" data-colors="raw" style="background:${p.bg};--struct:${p.struct};--col:${p.col};--bar:${p.bar};--ac:${p.ac};--ic:${p.ic};--cap:${p.cap}">
      ${cut('chevron', { left: 0, top: 0, width: 1080, height: 846 }, p.struct, { name: 'Bordure de la photo' })}
      <img class="fl-abs fl-photo" data-mask="chevron" src="${photoUrl(d.photo)}" style="${px(photoBox)};object-position:${d.photoPos || '50% 50%'};clip-path:${clipPath('chevron', photoBox.width, photoBox.height)}" alt="">
      <div class="fl-abs fl1-col" data-shape="rect" data-radius="32" data-name="Colonne"></div>
      ${cut('chevron', { left: 88, top: 0, width: 368, height: 262 }, p.struct, { name: 'Bandeau du logo' })}
      <div class="fl-abs fl1-logo" data-motif="logo">${logo.full}</div>
      ${diamonds}
      <div class="fl-abs fl1-text">
        <p class="h">${md(d.title1)}</p>
        <p class="h bar">${md(d.title2)}</p>
        ${d.titleAr ? `<p class="har">${md(d.titleAr)}</p>` : ''}
        <p class="tx">${md(d.textFr)}</p>
        <div class="pts">${rows(d.points).slice(0, 6).map(([t]) => `<div class="p"><span class="b"></span><p>${md(t)}</p></div>`).join('')}</div>
      </div>
      <div class="fl-abs fl-band fl1-band" data-shape="rect" data-name="Bandeau des coordonnées"></div>
      <div class="fl-abs fl-info">
        <div class="col">${contactLines()}</div>
        <div class="col hrs"><p class="cap">Horaires · <span class="ar">أوقات العمل</span></p>${hoursLines()}</div>
        ${qrBlock()}
      </div>
    </div>`;
  },
};

/* ------------------------------------------------------------------ */
/* Version « Lumière & lignes d'or »                                    */

const flyerlumiere = {
  label: 'Flyer « Lumière & lignes d’or »',
  size: 'flyer',
  fields: [
    { k: 'tone', label: 'Ambiance', type: 'select', options: { light: 'Clair (ivoire)', greige: 'Grège (mur du cabinet)', night: 'Soirée (sombre)' } },
    { k: 'kicker', label: 'Sur-titre (FR)', type: 'text' }, { k: 'titleFr', label: 'Titre (FR) — *mot* = accent', type: 'textarea' }, { k: 'titleAr', label: 'Titre (AR)', type: 'ar' },
    { k: 'textFr', label: 'Texte (FR)', type: 'textarea' }, { k: 'textAr', label: 'Texte (AR)', type: 'ar' }, { k: 'signature', label: 'Signature', type: 'text' },
    { k: 'photo', label: 'Photo', type: 'photo' }, { k: 'photoPos', label: 'Cadrage photo (x% y%)', type: 'text' },
    { k: 'services', label: '6 soins (icône | FR | AR)', type: 'textarea' },
  ],
  defaults: {
    tone: 'light', kicker: 'Votre dentiste à Sefrou', titleFr: 'Prendre soin de *votre sourire*', titleAr: 'نعتني بابتسامتكم',
    textFr: 'Du contrôle à l’implant, chaque étape vous est expliquée. Radiographie 3D et scanner intra-oral au cabinet.',
    textAr: 'من الفحص إلى الزراعة، نشرح لكم كل مرحلة',
    signature: 'Dr Amine El Omari', photo: 'clinic/doctor-standing', photoPos: '50% 12%',
    services: [
      'implant | Implants & chirurgie | الزراعة والجراحة',
      'toothSparkle | Facettes & blanchiment | القشور والتبييض',
      'toothAligner | Aligneurs | التقويم الشفاف',
      'toothShield | Caries & gencives | علاج التسوس واللثة',
      'toothBrush | Détartrage | إزالة الجير',
      'sleep | Sommeil & bruxisme | النوم وصرير الأسنان',
    ].join('\n'),
  },
  render(d) {
    const cards = rows(d.services).slice(0, 6).map(([ic, fr, ar]) => `<div class="card sv"><div class="icon-disc">${icon(ic)}</div><p class="fr">${md(fr)}</p><p class="ar">${md(ar ?? '')}</p></div>`).join('');
    return frame({
      tone: d.tone,
      size: 'flyer',
      cls: 'fl fl2',
      bg: waves({ w: 1200, h: 620, n: 16, gap: 15, amp: 44, tilt: -0.14, bump: 60, color: '#c8a97e', width: 1.6, opacity: 0.35, x: -90, y: 420 }),
      body: `${head()}
        <div class="fl2-hero">
          <span class="t-kicker">${md(d.kicker)}</span>
          <h1 class="t-h1">${md(d.titleFr)}</h1>
          <p class="t-h1-ar">${md(d.titleAr)}</p>
          <hr class="rule">
          <p class="t-body">${md(d.textFr)}</p>
          <p class="t-ar-body">${md(d.textAr)}</p>
          ${d.signature ? `<p class="signature">${md(d.signature)}</p>` : ''}
        </div>
        <div class="photo-arch fl2-photo"><img src="${photoUrl(d.photo)}" style="object-position:${d.photoPos || '50% 50%'}" alt=""></div>
        <div class="fl2-grid">${cards}</div>
        <div class="fl-abs fl-band" data-shape="rect" data-fill="text" data-name="Bandeau des coordonnées"></div>
        <div class="fl-abs fl-info">
          <div class="col">${contactLines()}</div>
          <div class="col hrs"><p class="cap">Horaires · <span class="ar">أوقات العمل</span></p>${hoursLines()}</div>
          ${qrBlock()}
        </div>`,
    });
  },
};

export const flyers = { flyer, flyerlumiere };
