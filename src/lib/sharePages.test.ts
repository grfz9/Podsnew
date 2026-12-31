import { describe, expect, it } from 'vitest';
import { surahShareUrl } from './paths';
import { surahSharePage } from './sharePages';

/** Exécute le script de la page et renvoie l'adresse ouverte dans l'appli. */
function openedFrom(link: string): string {
  const url = new URL(link);
  const script = surahSharePage(Number(url.pathname.split('/')[2])).match(/<script>([\s\S]*?)<\/script>/)![1];
  let target = '';
  new Function('location', script)({ search: url.search, replace: (t: string) => (target = new URL(t, url).href) });
  return target;
}

describe('pages de partage des sourates', () => {
  it('ouvre la récitation partagée', () => {
    expect(openedFrom(surahShareUrl(57, 92, 92))).toBe('https://podsal.com/#/coran/92/57?m=92');
  });
  it('ouvre la lecture sans récitateur valable', () => {
    expect(openedFrom('https://podsal.com/sourate/57/')).toBe('https://podsal.com/#/lire/57');
    expect(openedFrom('https://podsal.com/sourate/57/?r=../x')).toBe('https://podsal.com/#/lire/57');
  });
  it('porte le nom de la sourate dans l’aperçu', () => {
    expect(surahSharePage(57)).toContain('<meta property="og:title" content="Sourate Al-Hadid (Le Fer) — Podsal" />');
  });
});
