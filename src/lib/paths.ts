import type { Episode } from '../types';
import { LOCAL_PODCAST_ID } from './localFiles';
import { isQuranId, QURAN_PREFIX } from './policy';

/** Page des fichiers importés par l'utilisateur. */
export const LOCAL_FILES_PATH = '/fichiers';
/** Fichiers publiés par un ami : « shared:<pseudo> » renvoie vers son profil. */
const SHARED_PREFIX = 'shared:';

function sharedProfilePath(podcastId: string): string | null {
  return podcastId.startsWith(SHARED_PREFIX) ? `/u/${podcastId.slice(SHARED_PREFIX.length)}` : null;
}

/** Page d'un podcast (ou d'un récitateur pour le Coran). */
export function podcastPath(podcastId: string): string {
  if (podcastId === LOCAL_PODCAST_ID) return LOCAL_FILES_PATH;
  const shared = sharedProfilePath(podcastId);
  if (shared) return shared;
  return isQuranId(podcastId) ? `/coran/${podcastId.slice(QURAN_PREFIX.length)}` : `/podcast/${podcastId}`;
}

/** Page d'un épisode (ou d'une sourate récitée). */
export function episodePath(e: Pick<Episode, 'podcastId' | 'id'>): string {
  if (e.podcastId === LOCAL_PODCAST_ID) return LOCAL_FILES_PATH;
  const shared = sharedProfilePath(e.podcastId);
  if (shared) return shared;
  if (isQuranId(e.podcastId)) {
    const m = e.id.match(/^q-(\d+)-(\d+)$/);
    const reciter = e.podcastId.slice(QURAN_PREFIX.length);
    return m ? `/coran/${reciter}/${m[2]}?m=${m[1]}` : `/coran/${reciter}`;
  }
  return `/podcast/${e.podcastId}/episode/${e.id}`;
}

/**
 * Lien à partager vers une sourate : une petite page (voir sharePages.ts) porte son titre dans l'aperçu
 * WhatsApp, TikTok…, puis ouvre la récitation dans l'appli.
 */
export function surahShareUrl(surah: number, reciterId: number | string, moshafId?: number | string): string {
  return `https://podsal.com/sourate/${surah}/?r=${reciterId}${moshafId ? `&m=${moshafId}` : ''}`;
}

export function absoluteUrl(path: string): string {
  return `${location.origin}${location.pathname}#${path}`;
}
