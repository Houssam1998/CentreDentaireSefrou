/**
 * Dossier cartonné A4 (chemise, porte-documents) remis aux patients, dans le style de la carte de visite :
 * fond crème, marron, logo au trait et grandes lignes.
 *
 * Extérieur à plat, en un seul fichier : 4ᵉ de couverture à gauche, pli de 5 mm, couverture à droite.
 * 4 px = 1 mm. Page de 451 × 316 mm = format fini 445 × 310 mm + 3 mm de fond perdu de chaque côté.
 * Le rabat et la poche dépendent du gabarit de l'imprimeur : ils ne sont pas dessinés ici (intérieur uni).
 */
import { brand } from '../config.js';
import { icons, logo, logoLines } from '../brand/motifs.js';
import { md } from './parts.js';
import { qr } from './qr.js';

/* Couleurs relevées sur la carte de visite */
export const BROWN = '#52463a';
const CREAM = '#fff9ed';
const TINT = '#eadfcd';

const H = 1264;
const BACK = { x: 12, w: 880, bleedX: 0, bleedW: 902 };
const FRONT = { x: 912, w: 880, bleedX: 902, bleedW: 902 };

const box = (left, top, width, height) => `left:${left}px;top:${top}px;width:${width}px;height:${height}px`;

const fill = (face, color, name) => `<div class="fl-abs" data-shape="rect" data-fill="${color}" data-name="${name}" style="${box(face.bleedX, 0, face.bleedW, H)};background:${color}"></div>`;
export const rect = (b, color, name) => `<div class="fl-abs" data-shape="rect" data-fill="${color}" data-name="${name}" style="${box(...b)};background:${color}"></div>`;

/** Grandes lignes du logo, recadrées : view = partie du dessin visible, thick = épaisseur en px. */
export const lines = (b, color, view, thick) => {
  const scale = Math.max(b[2] / view[2], b[3] / view[3]);
  const sw = Math.round((thick / scale) * 100) / 100;
  return `<div class="fl-abs ds-lines" data-motif="lignes" data-view="${view.join(' ')}" data-sw="${sw}" style="${box(...b)};color:${color}">${logoLines(view, sw)}</div>`;
};
export const logoEl = (x, y, w, color) => `<div class="fl-abs ds-logo" data-motif="logo" style="${box(x, y, w, Math.round(w * 0.8266 * 10) / 10)};color:${color}">${logo.full}</div>`;

export const text = (x, y, w, cls, html, color, align = 'left') => (html ? `<p class="fl-abs ${cls}" style="left:${x}px;top:${y}px;width:${w}px;color:${color};text-align:${align}">${html}</p>` : '');

/** Coordonnées : téléphone, WhatsApp, adresse FR + AR, site. */
const contacts = (x, y, w, d, color, align = 'left') => [
  text(x, y, w, 'ds-t', `${brand.phone}  ·  ${brand.whatsapp}`, color, align),
  text(x, y + 36, w, 'ds-t', md(d.adresseFr), color, align),
  text(x, y + 70, w, 'ds-ar', md(d.adresseAr), color, align),
  text(x, y + 112, w, 'ds-t', brand.website, color, align),
].join('');

const qrEl = (x, y, color) => `<div class="fl-abs ds-qr" style="left:${x}px;top:${y}px"><div class="qr" data-url="${brand.bookingUrl}">${qr(brand.bookingUrl)}</div></div>
  ${text(x - 80, y + 138, 280, 'ds-s', 'Rendez-vous en ligne', color, 'center')}`;

const names = (x, y, color) => text(x, y, 400, 'ds-name-ar', brand.nameAr, color, 'center') + text(x, y + 44, 400, 'ds-name', `- ${brand.name} -`, color, 'center');

const STYLES = {
  carte: {
    label: '1 · Carte de visite (crème, dos marron à lignes)',
    render: (d) => `
      ${fill(BACK, BROWN, 'Fond dos')}${lines([BACK.bleedX, 0, BACK.bleedW, H], '#ded6ca', [480, 90, 320, 448], 1.6)}
      ${rect([0, 1090, 452, 174], BROWN, 'Cache sous le nom')}${names(38, 1122, CREAM)}
      ${fill(FRONT, CREAM, 'Fond couverture')}
      ${logoEl(FRONT.x + 265, 270, 350, BROWN)}
      ${rect([FRONT.x + 410, 650, 60, 3], BROWN, 'Filet')}
      ${text(FRONT.x + 90, 684, 700, 'ds-h', md(d.titleFr), BROWN, 'center')}
      ${text(FRONT.x + 90, 748, 700, 'ds-har', md(d.titleAr), BROWN, 'center')}
      ${contacts(FRONT.x + 90, 1060, 700, d, BROWN, 'center')}`,
  },
  filet: {
    label: '2 · Filet (tout crème, comme le recto de la carte)',
    render: (d) => `
      ${fill(BACK, CREAM, 'Fond dos')}${lines([BACK.bleedX, 0, BACK.bleedW, H], TINT, [480, 90, 320, 448], 2)}
      ${fill(FRONT, CREAM, 'Fond couverture')}
      ${logoEl(FRONT.x + 76, 500, 300, BROWN)}
      ${rect([FRONT.x + 428, 360, 4, 544], BROWN, 'Filet vertical')}
      ${text(FRONT.x + 484, 372, 360, 'ds-h', md(d.titleFr), BROWN)}
      ${text(FRONT.x + 484, 494, 360, 'ds-har', md(d.titleAr), BROWN)}
      ${text(FRONT.x + 484, 622, 360, 'ds-dr', md(d.doctor), BROWN)}
      ${text(FRONT.x + 484, 656, 360, 'ds-t', md(d.role), BROWN)}
      ${contacts(FRONT.x + 484, 752, 360, d, BROWN)}`,
  },
  marron: {
    label: '3 · Marron (couverture à lignes, dos crème)',
    render: (d) => `
      ${fill(BACK, CREAM, 'Fond dos')}
      ${logoEl(BACK.x + 320, 330, 240, BROWN)}
      ${text(BACK.x + 90, 586, 700, 'ds-dr', md(d.doctor), BROWN, 'center')}
      ${text(BACK.x + 90, 622, 700, 'ds-t', md(d.role), BROWN, 'center')}
      ${contacts(BACK.x + 90, 700, 700, d, BROWN, 'center')}
      ${qrEl(BACK.x + 380, 910, BROWN)}
      ${fill(FRONT, BROWN, 'Fond couverture')}${lines([FRONT.bleedX, 0, FRONT.bleedW, H], '#ded6ca', [480, 90, 320, 448], 1.6)}
      ${rect([FRONT.x + 60, 860, 480, 340], BROWN, 'Cache sous le titre')}
      ${text(FRONT.x + 84, 888, 440, 'ds-h', md(d.titleFr), CREAM)}
      ${text(FRONT.x + 84, 1010, 440, 'ds-har', md(d.titleAr), CREAM)}
      ${text(FRONT.x + 84, 1096, 440, 'ds-name-ar', brand.nameAr, CREAM)}
      ${text(FRONT.x + 84, 1140, 440, 'ds-name', brand.name, CREAM)}`,
  },
  vague: {
    label: '4 · Vague (bandeau marron à lignes, dos marron uni)',
    render: (d) => `
      ${fill(BACK, BROWN, 'Fond dos')}
      ${logoEl(BACK.x + 330, 330, 220, CREAM)}
      ${contacts(BACK.x + 90, 620, 700, d, CREAM, 'center')}
      ${qrEl(BACK.x + 380, 850, CREAM)}
      ${fill(FRONT, CREAM, 'Fond couverture')}
      ${logoEl(FRONT.x + 76, 80, 230, BROWN)}
      ${text(FRONT.x + 76, 372, 700, 'ds-h', md(d.titleFr), BROWN)}
      ${text(FRONT.x + 76, 436, 700, 'ds-har', md(d.titleAr), BROWN)}
      ${rect([FRONT.bleedX - 4, 620, FRONT.bleedW + 4, H - 620], BROWN, 'Bandeau')}${lines([FRONT.bleedX, 620, FRONT.bleedW, H - 620], '#ded6ca', [420, 138, 440, 314], 1.6)}`,
  },
};

const dossier = {
  label: 'Dossier cartonné A4 (chemise, porte-documents)',
  size: 'dossier',
  fields: [
    { k: 'style', label: 'Modèle', type: 'select', options: Object.fromEntries(Object.entries(STYLES).map(([k, s]) => [k, s.label])) },
    { k: 'titleFr', label: 'Titre (FR)', type: 'text' }, { k: 'titleAr', label: 'Titre (AR)', type: 'ar' },
    { k: 'doctor', label: 'Nom (modèles 2 et 3)', type: 'text' }, { k: 'role', label: 'Profession (modèles 2 et 3)', type: 'text' },
    { k: 'adresseFr', label: 'Adresse (FR)', type: 'text' }, { k: 'adresseAr', label: 'Adresse (AR)', type: 'ar' },
  ],
  defaults: {
    style: 'carte', titleFr: 'Votre dossier dentaire', titleAr: 'ملفكم الطبي للأسنان',
    doctor: 'Dr Mohamed Amine El Omari', role: 'Chirurgien-dentiste',
    // Adresse telle qu'elle figure sur la carte de visite
    adresseFr: 'Derb El Miter, 1er étage, N°464, Sefrou', adresseAr: 'درب المتر، الطابق الأول، رقم 464، صفرو',
  },
  render(d) {
    const s = STYLES[d.style] ?? STYLES.carte;
    return `<div class="ig fl ds" data-tone="light" data-size="dossier" data-bg="${CREAM}" data-colors="raw" style="background:${CREAM}">${s.render(d)}</div>`;
  },
};

export const dossiers = { dossier };
export const DOSSIER_STYLES = Object.keys(STYLES);
