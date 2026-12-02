/**
 * Formes à angles arrondis qui ne se font pas avec border-radius : losange et écusson (pointe vers le bas).
 * Utilisées par les modèles de flyer (HTML) et par l'éditeur (ElementView) : même tracé des deux côtés.
 */

/** Polygone à angles arrondis. points = [x, y, rayon] */
function roundPoly(points) {
  const n = points.length;
  return points.map(([x, y, r], i) => {
    const toward = ([ax, ay]) => {
      const len = Math.hypot(ax - x, ay - y) || 1;
      const k = Math.min(r, len / 2) / len;
      return `${(x + (ax - x) * k).toFixed(1)} ${(y + (ay - y) * k).toFixed(1)}`;
    };
    return `${i ? 'L' : 'M'}${toward(points[(i + n - 1) % n])}Q${x.toFixed(1)} ${y.toFixed(1)} ${toward(points[(i + 1) % n])}`;
  }).join('') + 'Z';
}

const diamond = (w, h, r) => roundPoly([[w / 2, 0, r], [w, h / 2, r], [w / 2, h, r], [0, h / 2, r]]);

/** Écusson : bord haut droit, large pointe en bas au centre. */
const chevron = (w, h, r) => {
  const s = h * 0.76;
  return roundPoly([[0, 0, 0], [w, 0, 0], [w, s, r], [w / 2, h, r * 1.6], [0, s, r]]);
};

const SHAPES = { diamond, chevron };

/** Arrondi des angles quand aucun n'est choisi. */
export const defaultRadius = (w, h) => Math.round(Math.min(w, h) * 0.13);

/** Valeur CSS de clip-path, ou undefined si la forme n'en a pas besoin. */
export function clipPath(shape, w, h, radius = defaultRadius(w, h)) {
  return SHAPES[shape] ? `path('${SHAPES[shape](w, h, radius)}')` : undefined;
}
