/** QR code en SVG, à partir d'un lien. */
import QRCode from 'qrcode';

let qrCache = { url: '', svg: '' };
export function qr(url) {
  if (qrCache.url === url) return qrCache.svg;
  // Construit le SVG à partir de la matrice (synchrone, net à toute taille)
  const { size, data } = QRCode.create(url, { errorCorrectionLevel: 'M' }).modules;
  let path = '';
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (data[y * size + x]) path += `M${x} ${y}h1v1h-1z`;
  const svg = `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><path fill="currentColor" d="${path}"/></svg>`;
  qrCache = { url, svg };
  return svg;
}
