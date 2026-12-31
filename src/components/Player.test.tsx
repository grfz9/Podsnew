import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, expect, it, vi } from 'vitest';
import { PlayerBar } from './Player';

const state = vi.hoisted(() => ({ current: null as unknown }));
vi.mock('../store/player', () => ({
  SKIP_BACK: 15,
  SKIP_FORWARD: 30,
  usePlayer: () => ({ current: state.current, queue: [], isPlaying: true, volume: 1, rate: 1 }),
  usePlayerTime: () => ({ time: 0, duration: 0 }),
}));
vi.mock('./common', () => ({ Artwork: () => null, NowPlaying: () => null }));
vi.mock('./EpisodeRow', () => ({ episodePath: () => '/' }));

afterEach(cleanup);

it('affiche la barre au lancement de la toute première écoute', () => {
  const bar = () => (
    <MemoryRouter>
      <PlayerBar onExpand={() => undefined} />
    </MemoryRouter>
  );
  const { rerender } = render(bar());
  state.current = { id: 'q-30-1', title: 'Al-Fatiha', podcastId: 'quran-30', podcastTitle: 'Saad El Ghamidi' };
  rerender(bar());
  expect(screen.getByText('Al-Fatiha')).toBeTruthy();
});
