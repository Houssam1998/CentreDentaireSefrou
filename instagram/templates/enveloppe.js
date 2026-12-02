/**
 * Enveloppes blanches du cabinet (recto), dans le style de la carte de visite : logo et textes marron sur blanc.
 *  - enveloppedl : 220 × 110 mm ;
 *  - enveloppea4 : 229 × 324 mm (C4, pour un A4 non plié), en hauteur.
 *
 * 8 px = 1 mm. Rien ne touche les bords (pas de fond perdu) : impression possible sur des enveloppes déjà fabriquées.
 * Modèle 1 (retenu) : logo au centre, coordonnées sur deux lignes en bas. Modèles 2 et 3 : moitié droite libre pour l'adresse.
 */
import { brand } from '../config.js';
import { md } from './parts.js';
import { BROWN, rect, lines, logoEl, text } from './dossier.js';

const WHITE = '#ffffff';

/** Coordonnées sur 4 lignes ; k = échelle (1 pour le 110 × 220). */
const contacts = (x, y, k, d) => [
  text(x, y, 500 * k, 'env-t', `${brand.phone}  ·  ${brand.whatsapp}`, BROWN),
  text(x, y + 40 * k, 500 * k, 'env-t', md(d.adresseFr), BROWN),
  text(x, y + 78 * k, 500 * k, 'env-ar', md(d.adresseAr), BROWN),
  text(x, y + 124 * k, 500 * k, 'env-t', brand.website, BROWN),
].join('');

const STYLES = {
  logo: {
    label: '1 · Logo (logo au centre, coordonnées en bas)',
    render: (d, { W, H, k, m, logoW }) => `
      ${logoEl((W - logoW) / 2, Math.round((H - logoW * 0.8266) / 2), logoW, BROWN)}
      ${text(m, H - m - 76 * k, W - 2 * m, 'env-t', [brand.phone, brand.whatsapp, md(d.adresseFr), brand.website].join('&emsp;·&emsp;'), BROWN, 'center')}
      ${text(m, H - m - 34 * k, W - 2 * m, 'env-ar', md(d.adresseAr), BROWN, 'center')}`,
  },
  filet: {
    label: '2 · Filet (comme le recto de la carte)',
    render: (d, { k, m }) => `
      ${logoEl(m, m + 14 * k, 300 * k, BROWN)}
      ${rect([m + 344 * k, m, 4, 276 * k], BROWN, 'Filet vertical')}
      ${text(m + 388 * k, m + 4 * k, 500 * k, 'env-dr', md(d.doctor), BROWN)}
      ${text(m + 388 * k, m + 44 * k, 500 * k, 'env-t', md(d.role), BROWN)}
      ${contacts(m + 388 * k, m + 106 * k, k, d)}`,
  },
  bande: {
    label: '3 · Bande (bande marron à lignes, à gauche)',
    render: (d, { H, k, m, band }) => {
      const b = [m, m, band, H - 2 * m];
      const x = m + band + 52 * k;
      // Bande étroite : 450 unités du dessin en hauteur, au milieu de la dent
      const view = [540, 80, Math.round((450 * band * 10) / b[3]) / 10, 450];
      return `
      ${rect(b, BROWN, 'Bande')}${lines(b, '#ded6ca', view, 1.8)}
      ${logoEl(x, m, 360 * k, BROWN)}
      ${contacts(x, H - m - 160 * k, k, d)}`;
    },
  },
};

const enveloppe = (label, size, g) => ({
  label,
  size,
  fields: [
    { k: 'style', label: 'Modèle', type: 'select', options: Object.fromEntries(Object.entries(STYLES).map(([k, s]) => [k, s.label])) },
    { k: 'doctor', label: 'Nom (modèle 2)', type: 'text' }, { k: 'role', label: 'Profession (modèle 2)', type: 'text' },
    { k: 'adresseFr', label: 'Adresse (FR)', type: 'text' }, { k: 'adresseAr', label: 'Adresse (AR)', type: 'ar' },
  ],
  defaults: {
    style: 'logo', doctor: 'Dr Mohamed Amine El Omari', role: 'Chirurgien-dentiste',
    // Adresse telle qu'elle figure sur la carte de visite
    adresseFr: 'Derb El Miter, 1er étage, N°464, Sefrou', adresseAr: 'درب المتر، الطابق الأول، رقم 464، صفرو',
  },
  render(d) {
    const s = STYLES[d.style] ?? STYLES.logo;
    return `<div class="ig fl env" data-tone="light" data-size="${size}" data-bg="${WHITE}" data-colors="raw" style="background:${WHITE}">${s.render(d, g)}</div>`;
  },
});

export const enveloppes = {
  enveloppedl: enveloppe('Enveloppe 110 × 220', 'envdl', { W: 1760, H: 880, k: 1, m: 72, band: 88, logoW: 480 }),
  enveloppea4: enveloppe('Enveloppe A4', 'enva4', { W: 1832, H: 2592, k: 1.25, m: 112, band: 176, logoW: 800 }),
};
