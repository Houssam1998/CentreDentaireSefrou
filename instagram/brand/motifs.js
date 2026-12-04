/**
 * Motifs graphiques maison : lignes d'or (tirées du logo), arches lumineuses, icônes, symboles des fêtes.
 * Tout est en SVG pour rester net à n'importe quelle taille.
 */
import markSvg from './logo-mark.svg?raw';
import arSvg from './logo-ar.svg?raw';
import frSvg from './logo-fr.svg?raw';
import linesSvg from './logo-lignes.svg?raw'; // axes des lignes du logo : traits fins, épaisseur réglable
import fullSvg from './logo-complet.svg?raw'; // logo amélioré (repère + noms), tiré de assets/logo.pdf

export const logo = { mark: markSvg, ar: arSvg, fr: frSvg, full: fullSvg };

/** Lignes du logo recadrées : view = [x, y, largeur, hauteur] dans le dessin, width = épaisseur (mêmes unités). */
export const logoLines = (view = [277, -3, 720, 752], width = 6) => linesSvg
  .replace(/viewBox="[^"]*"/, `viewBox="${view.join(' ')}" preserveAspectRatio="xMidYMid slice"`)
  .replace(/stroke-width="[^"]*"/, `stroke-width="${width}"`);

/**
 * « Lignes d'or » : faisceau de courbes parallèles qui ondulent comme les lignes du logo.
 * @param {object} o  w,h taille ; n nombre de lignes ; gap écart ; amp amplitude ; tilt pente ; bump bosse centrale
 */
export function waves({ w = 1080, h = 600, n = 18, gap = 16, amp = 46, tilt = -0.18, bump = 70, color = 'currentColor', width = 2, opacity = 1, x = 0, y = 0, cls = '', draw = false } = {}) {
  const paths = [];
  for (let i = 0; i < n; i++) {
    const pts = [];
    const steps = 48;
    const y0 = h * 0.18 + i * gap;
    const phase = i * 0.09;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const px = t * w;
      const py =
        y0 +
        tilt * px +
        amp * Math.sin(t * Math.PI * 1.35 + phase) -
        bump * Math.exp(-(((t - 0.62 + i * 0.006) / 0.16) ** 2)) * (0.35 + i / n);
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    const len = Math.round(w * 1.8);
    const dash = draw ? ` stroke-dasharray="${len}" stroke-dashoffset="${len}"` : '';
    paths.push(`<polyline points="${pts.join(' ')}"${dash} />`);
  }
  return `<svg class="${cls}" style="left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}">${paths.join('')}</svg>`;
}

/** Paire d'arches rétro-éclairées, comme sur le mur de l'accueil. side = 'left' | 'right' */
export function arches(side = 'left', { top = 260, scale = 1 } = {}) {
  const s = (v) => Math.round(v * scale);
  const edge = side === 'left' ? 'left' : 'right';
  return `
    <div class="glow-arch" style="${edge}:${s(-70)}px;top:${top}px;width:${s(150)}px;height:${s(430)}px"></div>
    <div class="glow-arch" style="${edge}:${s(-70)}px;top:${top + s(470)}px;width:${s(150)}px;height:${s(360)}px"></div>
    <div class="glow-arch" style="${edge}:${s(108)}px;top:${top + s(150)}px;width:${s(150)}px;height:${s(560)}px"></div>`;
}

const ic = (body, vb = 48) =>
  `<svg viewBox="0 0 ${vb} ${vb}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

/** Icônes au trait (dessinées pour la charte). */
export const icons = {
  tooth: ic('<path d="M15 7c-4.5 0-8 3.5-8 9 0 4 1.6 7 2.6 10.5 1 4 1.6 14.5 5.4 14.5 2.6 0 3.2-6 4.8-9.2.8-1.6 2-2.3 3.2-2.3s2.4.7 3.2 2.3c1.6 3.2 2.2 9.2 4.8 9.2 3.8 0 4.4-10.5 5.4-14.5 1-3.5 2.6-6.5 2.6-10.5 0-5.5-3.5-9-8-9-3.2 0-5 1.6-8 1.6S18.2 7 15 7z"/>'),
  sparkle: ic('<path d="M24 5v10M24 33v10M5 24h10M33 24h10M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6"/>'),
  brush: ic('<rect x="3" y="31" width="26" height="6" rx="3"/><rect x="27" y="30" width="18" height="8" rx="2.5"/><path d="M30 30v-8M34 30v-9M38 30v-9M42 30v-8"/><path d="M29 18c2.5-3 5.5-3 8 0 2-2 5-2 7 0" stroke-width="2"/>'),
  floss: ic('<rect x="6" y="18" width="24" height="24" rx="7"/><circle cx="18" cy="30" r="4.5"/><path d="M27 21c6-3 10-8 13-15"/><path d="M38 4l4 3" stroke-width="2"/>'),
  water: ic('<path d="M24 5c7 9 13 16 13 23a13 13 0 0 1-26 0c0-7 6-14 13-23z"/><path d="M18 30a6 6 0 0 0 6 6"/>'),
  sugar: ic('<path d="M17 16h14a8 8 0 0 1 0 16H17a8 8 0 0 1 0-16z"/><path d="M9 24 3 17v14zM39 24l6-7v14z"/><path d="M20 16c-2 5-2 11 0 16M28 16c2 5 2 11 0 16" stroke-width="1.8"/>'),
  calendar: ic('<rect x="6" y="10" width="36" height="32" rx="5"/><path d="M6 19h36M16 5v9M32 5v9"/><path d="M15 27h4M22 27h4M29 27h4M15 34h4M22 34h4"/>'),
  clock: ic('<circle cx="24" cy="24" r="18"/><path d="M24 13v11l7 5"/>'),
  pin: ic('<path d="M24 44s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z"/><circle cx="24" cy="20" r="5"/>'),
  phone: ic('<path d="M15 6h-4a4 4 0 0 0-4 4c0 17 14 31 31 31a4 4 0 0 0 4-4v-5l-8-3-4 4c-5-2-9-6-11-11l4-4-3-8z"/>'),
  whatsapp: ic('<path d="M8 40l3-8a16 16 0 1 1 6 6z"/><path d="M18 17c0 7 6 13 13 13l2-3-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" stroke-width="2"/>'),
  instagram: ic('<rect x="7" y="7" width="34" height="34" rx="10"/><circle cx="24" cy="24" r="8"/><circle cx="34.5" cy="13.5" r="1.4" fill="currentColor"/>'),
  tiktok: ic('<path d="M30 6c.6 4.6 3.4 8 8 8.6v6.6c-3 0-5.8-.8-8-2.4v12.2a11.2 11.2 0 1 1-11.2-11.2c.6 0 1.2 0 1.8.2v6.8a4.6 4.6 0 1 0 3 4.2V6z"/>'),
  globe: ic('<circle cx="24" cy="24" r="18"/><path d="M6 24h36M24 6c6 6 6 30 0 36M24 6c-6 6-6 30 0 36"/>'),
  check: ic('<path d="M10 25l9 9 19-20"/>'),
  cross: ic('<path d="M13 13l22 22M35 13 13 35"/>'),
  dot: ic('<circle cx="24" cy="24" r="5" fill="currentColor"/>'),
  drop: ic('<path d="M24 6c6 8 11 14 11 20a11 11 0 0 1-22 0c0-6 5-12 11-20z"/><path d="M12 42h24"/>'),
  gum: ic('<path d="M13 9c-3.6 0-6.4 2.8-6.4 7.2 0 3.2 1.3 5.6 2.1 8.4.8 3.2 1.3 11.6 4.3 11.6 2.1 0 2.6-4.8 3.8-7.4.6-1.3 1.6-1.8 2.6-1.8s2 .5 2.6 1.8c1.2 2.6 1.7 7.4 3.8 7.4 3 0 3.5-8.4 4.3-11.6.8-2.8 2.1-5.2 2.1-8.4 0-4.4-2.8-7.2-6.4-7.2-2.6 0-4 1.3-6.4 1.3S15.6 9 13 9z"/><path d="M4 26c3-1.6 5 .6 7.5-.4M28 25.6c2.6 1 4.6-1.2 7.6.4" stroke-width="2"/><path d="M40 6c1.8 2.6 3.4 4.4 3.4 6.2a3.4 3.4 0 0 1-6.8 0c0-1.8 1.6-3.6 3.4-6.2z" fill="currentColor" fill-opacity=".25"/>'),
  shield: ic('<path d="M24 5l15 6v11c0 10-7 17-15 21C16 39 9 32 9 22V11z"/><path d="M17 24l5 5 9-10"/>'),
  scan: ic('<path d="M8 16V10a2 2 0 0 1 2-2h6M32 8h6a2 2 0 0 1 2 2v6M40 32v6a2 2 0 0 1-2 2h-6M16 40h-6a2 2 0 0 1-2-2v-6"/><path d="M14 24h20"/><path d="M19 17c0-2 2-3 5-3s5 1 5 3c0 4-1 6-2 11-.5 2-1 3-2 3s-1-2-1-4-1-3-1-3-1 1-1 3-0 4-1 4-1.5-1-2-3c-1-5-2-7-2-11z" stroke-width="1.8"/>'),
  aligner: ic('<path d="M6 22c0-6 8-10 18-10s18 4 18 10c0 3-2 5-5 5-2 0-3-2-5-2s-3 2-5 2-3-2-3-2-1 2-3 2-3-2-5-2-3 2-5 2c-3 0-5-2-5-5z"/><path d="M10 31c4 3 9 5 14 5s10-2 14-5" stroke-dasharray="3 4"/>'),
  braces: ic('<path d="M6 20c0-5 8-9 18-9s18 4 18 9"/><rect x="9" y="19" width="6" height="7" rx="1.5"/><rect x="21" y="18" width="6" height="7" rx="1.5"/><rect x="33" y="19" width="6" height="7" rx="1.5"/><path d="M6 22.5h36"/><path d="M8 30c4 4 10 6 16 6s12-2 16-6"/>'),
  moon: ic('<path d="M32 8a17 17 0 1 0 8 26A14 14 0 0 1 32 8z"/>'),
  sleep: ic('<path d="M30 8a15 15 0 1 0 10 24 12 12 0 0 1-10-24z"/><path d="M30 18h7l-7 8h7" stroke-width="2"/>'),
  bite: ic('<path d="M8 18c4-5 10-7 16-7s12 2 16 7"/><path d="M8 30c4 5 10 7 16 7s12-2 16-7"/><path d="M14 21v6M20 20v8M28 20v8M34 21v6"/><path d="M4 24h6M38 24h6" stroke-width="2"/>'),
  implant: ic('<path d="M15 8c3-2 6-1 9-1s6-1 9 1c3 3 1 9-1 11H16c-2-2-4-8-1-11z"/><path d="M18 19h12M19 24h10M20 29h8M21 34h6M22 39h4M24 39v4"/>'),
  heart: ic('<path d="M24 41S7 31 7 18a9 9 0 0 1 17-4 9 9 0 0 1 17 4c0 13-17 23-17 23z"/>'),
  team: ic('<circle cx="17" cy="16" r="6"/><circle cx="33" cy="18" r="5"/><path d="M5 40c1-8 6-12 12-12s11 4 12 12"/><path d="M29 30c2-2 4-3 6-3 5 0 8 4 9 11"/>'),
  star: '<svg viewBox="0 0 48 48"><path fill="currentColor" d="M24 4l6 13 14 1.5-10.5 9.5 3 14L24 35l-12.5 7 3-14L4 18.5 18 17z"/></svg>',
  cherry: ic('<circle cx="15" cy="34" r="8"/><circle cx="33" cy="36" r="7"/><path d="M15 26c2-9 8-16 16-20M33 29c-1-9-2-16-2-23"/><path d="M31 6c4-2 9-1 11 3-4 2-8 1-11-3z"/>'),
  arrow: ic('<path d="M8 24h30M28 14l10 10-10 10"/>'),
  swipe: ic('<path d="M6 24h26M24 16l8 8-8 8"/><path d="M38 12v24"/>'),
  toothShield: ic('<path d="M24 39c-2 1.6-4 1-5.200-1.800-.8-1.900-1.600-3.200-3.200-3.200s-2.600 2.600-3.400 4.600C11 41.400 9.400 42 7.800 40.400 5.400 38 5.200 30 4.400 26.500 3.600 23 2.200 20.400 2.200 16.400 2.200 10.800 5.800 7.200 10.400 7.200c3 0 5 1.500 8 1.500s4.800-1.500 8-1.500c4.600 0 8 3.600 8 9.200v1"/><path d="M33.500 21.500l10 3.600v7c0 5.400-4.600 9.200-10 11.400-5.400-2.200-10-6-10-11.400v-7z"/><path d="M29 32.300l3.300 3.300 5.700-6.200"/>'),
  toothAligner: ic('<path d="M15 7c-4.500 0-8 3.500-8 9 0 4 1.600 7 2.600 10.500 1 4 1.600 14.500 5.400 14.500 2.600 0 3.200-6 4.800-9.200.8-1.600 2-2.300 3.200-2.300s2.400.7 3.200 2.300c1.600 3.200 2.200 9.200 4.800 9.200 3.800 0 4.400-10.500 5.400-14.500 1-3.500 2.600-6.500 2.600-10.500 0-5.500-3.500-9-8-9-3.200 0-5 1.600-8 1.600S18.200 7 15 7z"/><path d="M3.500 20.500c3.500 3.400 7 2.600 10 1.600 3.300-1 6.200-1 9.500.6 3.300-1.600 6.200-1.600 9.500-.6 3 1 6.500 1.800 10-1.600" stroke-width="2" stroke-dasharray="3 4"/>'),
  toothBrush: ic('<path d="M13.500 33.500c-1-3-1.300-5.200-1.900-7.200C10.600 22.800 9 20 9 16c0-5.500 3.500-9 8-9 3.200 0 5 1.600 8 1.600S29.800 7 33 7c2 0 3.600.7 4.900 1.800"/><path d="M33.500 24.500c-.8 3.500-1 16.500-4.800 16.500-2 0-2.700-3.600-3.700-6.800"/><path d="M6 41.500 34.500 13l4.200 4.200L10.200 45.700a3 3 0 0 1-4.200-4.200z"/><path d="M36.500 11l3.500-3.500M39 13.500l3.500-3.500M41.200 16l3.300-3.300" stroke-width="2"/>'),
  toothSparkle: ic('<path d="M36.500 15.500c0-5-3.300-8.500-7.700-8.500-3.200 0-5 1.600-8 1.600S16 7 12.800 7c-4.500 0-8 3.500-8 9 0 4 1.600 7 2.600 10.500 1 4 1.600 14.500 5.400 14.500 2.600 0 3.200-6 4.800-9.200.8-1.600 2-2.300 3.200-2.300s2.400.7 3.200 2.300c1.600 3.200 2.200 9.200 4.800 9.200 2.200 0 3.300-3.600 4-7.500"/><path d="M37.500 18c1 5 2.500 6.500 7.500 7.500-5 1-6.500 2.500-7.500 7.500-1-5-2.500-6.500-7.500-7.500 5-1 6.500-2.500 7.500-7.500z"/><path d="M13 15.500c-1.800.6-2.600 2-2.400 4" stroke-width="2"/>'),
  toothSurgery: ic('<path d="M16 37.5c-.8 1.700-1.800 2.500-3.300 2.500-3.800 0-4.400-10.500-5.400-14.500-1-3.500-2.600-6.500-2.600-10.500 0-5.500 3.500-9 8-9 3 0 4.900 1.600 7.800 1.600S25.300 6 28.500 6c4.200 0 7.300 3 7.800 7.500"/><path d="M44 20.500 31.500 33l-4.200-4.200L39.800 16.300a3 3 0 0 1 4.200 4.200z"/><path d="M27.300 28.800 18.500 43.500c5.500-.6 10-4 13-10.500z"/>'),
  bulb: ic('<path d="M17 30c-4-3-6-7-6-11a13 13 0 0 1 26 0c0 4-2 8-6 11v5H17z"/><path d="M19 41h10"/>'),
  /* Guides patients (templates/guides.js) */
  compress: ic('<rect x="8" y="12" width="32" height="24" rx="3"/><path d="M8 20h32M8 28h32M18.7 12v24M29.3 12v24"/>'),
  cold: ic('<path d="M24 5v38M7.5 14.5l33 19M7.5 33.5l33-19"/><path d="M19 8l5 4 5-4M19 40l5-4 5 4M7 21l6-1-2-6M41 27l-6 1 2 6M7 27l6 1-2 6M41 21l-6-1 2-6"/>'),
  pills: ic('<g transform="rotate(40 24 24)"><rect x="6" y="16" width="36" height="16" rx="8"/><path d="M24 16v16"/></g>'),
  bowl: ic('<path d="M7 25h34a17 15 0 0 1-34 0z"/><path d="M16 41h16"/><path d="M17 7c-2 3 2 6 0 10M24 7c-2 3 2 6 0 10M31 7c-2 3 2 6 0 10"/>'),
  bottle: ic('<path d="M19 5h10v7H19z"/><path d="M18 12h12l4 8v20a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V20z"/><path d="M14 26h20M14 35h20"/>'),
  cigarette: ic('<rect x="4" y="28" width="34" height="8" rx="1.5"/><path d="M29 28v8"/><path d="M34 9c0 4 4 5 4 9M41 9c0 4 4 5 4 9"/>'),
  alcohol: ic('<path d="M11 7h26L24 24z"/><path d="M24 24v15M15 41h18M15 11h18"/>'),
  effort: ic('<path d="M6 19v10M12 14v20M36 14v20M42 19v10M12 24h24"/>'),
  straw: ic('<path d="M12 18h24l-3 24H15z"/><path d="M27 18l3-12h8"/><path d="M13 26h22"/>'),
  rinse: ic('<path d="M15 8c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z"/><path d="M33 20c5 6 8 10 8 14a8 8 0 0 1-16 0c0-4 3-8 8-14z"/>'),
  chili: ic('<path d="M13 17c-6 9-3 21 8 25 9 3 17-1 20-6-9 1-15-3-19-10-2-4-4-8-9-9z"/><path d="M13 17c-1-5 2-9 6-10M9 12c3 2 6 3 9 2"/>'),
  touch: ic('<path d="M19 27V9a3 3 0 0 1 6 0v13"/><path d="M25 20a3 3 0 0 1 6 0v4"/><path d="M31 22a3 3 0 0 1 6 0v8c0 7-5 13-12 13h-2c-5 0-8-3-11-8l-5-8a3 3 0 0 1 5-3l3 4"/>'),
  coffee: ic('<path d="M8 19h26v10a12 12 0 0 1-12 12h-2A12 12 0 0 1 8 29z"/><path d="M34 22h3a5 5 0 0 1 0 10h-3"/><path d="M15 6c-2 3 2 5 0 8M21 6c-2 3 2 5 0 8M27 6c-2 3 2 5 0 8"/>'),
  tomato: ic('<circle cx="24" cy="28" r="15"/><path d="M24 13V7M24 13c-3-3-8-3-11-1M24 13c3-3 8-3 11-1"/>'),
  temp: ic('<path d="M20 29V9a4 4 0 0 1 8 0v20a8 8 0 1 1-8 0z"/><path d="M24 15v18M33 12h5M33 18h5M33 24h5"/>'),
  jar: ic('<rect x="10" y="17" width="28" height="25" rx="5"/><path d="M13 9h22v8H13zM16 29h16"/>'),
  tube: ic('<path d="M13 6h22v5l-4 21H17l-4-21z"/><path d="M13 11h22M19 18h10"/><path d="M19 32h10v5H19zM21 37v4h6v-4"/>'),
  interdental: ic('<path d="M6 42l35-35"/><path d="M24 18l6 6M28 14l6 6M32 10l6 6M36 6l6 6"/>'),
  case: ic('<path d="M6 21c0-6 8-11 18-11s18 5 18 11v8c0 5-4 8-8 8H14c-4 0-8-3-8-8z"/><path d="M6 24h15v4h6v-4h15"/>'),
  napkin: ic('<rect x="8" y="14" width="26" height="26" rx="2"/><path d="M14 14V8h26v26h-6M8 22l26 0"/>'),
  chewing: ic('<rect x="6" y="11" width="30" height="11" rx="2.5"/><rect x="12" y="26" width="30" height="11" rx="2.5"/><path d="M14 11v11M20 26v11"/>'),
  milk: ic('<path d="M16 15l4-8h8l4 8v27H16z"/><path d="M16 15h16M16 26h16"/>'),
  medical: ic('<rect x="8" y="8" width="32" height="32" rx="6"/><path d="M24 16v16M16 24h16"/>'),
  info: ic('<circle cx="24" cy="24" r="18"/><path d="M24 22v11"/><circle cx="24" cy="15.5" r="1.2" fill="currentColor"/>'),
  crown: ic('<path d="M10 21c0-7 4-12 9-12 2 0 3 1 5 1s3-1 5-1c5 0 9 5 9 12 0 3-1 6-2 8H12c-1-2-2-5-2-8z"/><path d="M12 34h24M16 39h16"/>'),
};

/* Variantes de la dent : sensible, expulsée, cassée (même tracé que « tooth ») */
const toothPath = icons.tooth.match(/<path[^>]*\/>/)[0];
Object.assign(icons, {
  toothSensitive: ic(`<g transform="translate(9 10) scale(.62)">${toothPath}</g><path d="M7 10l4 4M41 10l-4 4M5 25h5M43 25h-5"/>`),
  toothOut: ic(`<g transform="translate(15 4) scale(.62) rotate(18 24 24)">${toothPath}</g><path d="M6 42c4-2 9-2 13 0M7 33l5 2M11 25l4 3"/>`),
  toothBroken: ic(`${toothPath}<path d="M28 9l-5 7 5 4-4 6"/>`),
});

/** Interdit : barre diagonale par-dessus une icône (fond = couleur du disque). */
export const forbid = (color, bg = '#ffffff') =>
  `<svg class="no" viewBox="0 0 48 48" fill="none" stroke-linecap="round" style="color:${color}"><path d="M10 38 38 10" stroke="${bg}" stroke-width="7"/><path d="M10 38 38 10" stroke="currentColor" stroke-width="2.8"/></svg>`;

/** Drapeau du Maroc : fond rouge, pentagramme vert entrelacé. */
export function flag(w = 300) {
  const h = Math.round(w * 2 / 3);
  // Pentagramme : 5 sommets, tracé en une seule ligne (étoile de Salomon à 5 branches)
  const cx = w / 2, cy = h / 2, r = h * 0.3;
  const p = [0, 2, 4, 1, 3, 0].map((k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
    return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#c1272d"/><polyline points="${p.join(' ')}" fill="none" stroke="#006233" stroke-width="${(h * 0.045).toFixed(1)}" stroke-linejoin="miter"/></svg>`;
}

/** Yaz (ⵣ), symbole amazigh, dessiné au trait. */
export const yaz = `<svg viewBox="0 0 48 64" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M24 4v56"/><path d="M10 6c0 12 6 18 14 18s14-6 14-18"/><path d="M10 58c0-12 6-18 14-18s14 6 14 18"/></svg>`;

/** Croissant + étoile, et lanterne, au trait (Ramadan, Aïd). */
export const crescent = `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M74 14a46 46 0 1 0 30 70A38 38 0 0 1 74 14z"/><path d="M88 34l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/></svg>`;
export const lantern = `<svg viewBox="0 0 80 160" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M40 2v16"/><path d="M30 18h20l6 12H24z"/><path d="M24 30c-8 10-10 26-10 40s4 30 12 40h28c8-10 12-26 12-40s-2-30-10-40"/><path d="M40 30v80M27 40c-4 9-5 20-5 30s2 22 6 32M53 40c4 9 5 20 5 30s-2 22-6 32"/><path d="M26 110h28l-4 12H30z"/><path d="M40 122v10"/><circle cx="40" cy="70" r="7" fill="currentColor" opacity=".35"/></svg>`;

/** Rangée d'étoiles (avis). */
export const stars = (n = 5) => `<span class="stars">${Array.from({ length: n }, () => icons.star).join('')}</span>`;
