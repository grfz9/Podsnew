import { getSurah } from '../data/surahs';

/**
 * Pages podsal.com/sourate/<numéro>/, créées à la construction du site (vite.config.ts).
 * L'adresse de l'appli est après un « # », que WhatsApp et les réseaux ignorent : ces pages donnent
 * à chaque sourate son propre aperçu, puis ouvrent l'appli.
 * « ?r= » : récitateur, « &m= » : récitation ; sans récitateur, on ouvre la lecture du texte.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function surahSharePage(number: number): string {
  const s = getSurah(number)!;
  const title = esc(`Sourate ${s.name} (${s.meaning}) — Podsal`);
  const description = esc(`Écoutez et lisez la sourate ${s.name}, ${s.ayahs} versets, en arabe avec la traduction française. Gratuit et sans publicité.`);
  const url = `https://podsal.com/sourate/${number}/`;
  return `<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#0d1111" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Podsal" />
    <meta property="og:locale" content="fr_FR" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="https://podsal.com/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="../../favicon.svg" type="image/svg+xml" />
    <link rel="canonical" href="${url}" />
    <script>
      var p = new URLSearchParams(location.search), r = p.get('r') || '', m = p.get('m') || '', n = /^\\d+$/;
      location.replace('../../#/' + (n.test(r) ? 'coran/' + r + '/${number}' + (n.test(m) ? '?m=' + m : '') : 'lire/${number}'));
    </script>
    <style>body { background: #0d1111; color: #f5f1ec; font-family: system-ui, sans-serif; display: grid; place-items: center; min-height: 100vh; margin: 0; } a { color: #6cc4b4; }</style>
  </head>
  <body>
    <p><a href="../../#/lire/${number}">Ouvrir la sourate ${esc(s.name)} dans Podsal</a></p>
  </body>
</html>
`;
}
