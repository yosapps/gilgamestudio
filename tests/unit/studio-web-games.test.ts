import { expect, it } from 'vitest';
import {
  studioWebGame,
  satoyamaWebGame,
  withStudioWebGames,
  isStudioWebArt,
  SURVIVORS_PLAY_URL,
  SURVIVORS_LEGACY_PLAY_URL,
  SATOYAMA_PLAY_URL,
  SATOYAMA_SLUG,
} from '@/lib/studio-web-games';
import { primaryAction } from '@/lib/features';
import fs from 'node:fs';
import path from 'node:path';

it('adds both playable studio games to both locales without a DB migration', () => {
  const ja = withStudioWebGames([], 'ja');
  const en = withStudioWebGames([], 'en');
  expect(ja.map((g) => g.slug)).toEqual(['gilgame-survivors', SATOYAMA_SLUG]);
  expect(en.map((g) => g.content_locale)).toEqual(['en', 'en']);
  expect(ja[1].title).toBe('里山町');
  expect(en[1].title).toBe('Satoyama Village');
  expect(primaryAction(ja[0])).toEqual({
    label: 'ブラウザで遊ぶ',
    url: SURVIVORS_PLAY_URL,
  });
  expect(primaryAction(ja[1])).toEqual({
    label: 'ブラウザで遊ぶ',
    url: SATOYAMA_PLAY_URL,
  });
});
it('independently preserves published CMS records without duplicating games', () => {
  const cms = { ...studioWebGame('ja'), description: 'CMS controlled' };
  const sat = { ...satoyamaWebGame('ja'), description: 'CMS controlled Satoyama' };
  expect(withStudioWebGames([cms], 'ja')).toEqual([satoyamaWebGame('ja'), cms]);
  expect(withStudioWebGames([sat], 'ja')).toEqual([studioWebGame('ja'), sat]);
  expect(withStudioWebGames([cms, sat], 'ja')).toEqual([cms, sat]);
});
it('does not allow arbitrary relative URLs from other records', () => {
  const game = { ...studioWebGame('ja'), slug: 'other' };
  expect(primaryAction(game)).toBeNull();
});
it('keeps old Survivors URLs compatible and opens the current release', () => {
  expect(primaryAction({...studioWebGame('ja'), primary_url:SURVIVORS_LEGACY_PLAY_URL})?.url).toBe(SURVIVORS_PLAY_URL);
});
it('Satoyama opens its existing external origin, preserving local browser save scope', () => {
  const game = satoyamaWebGame('en');
  expect(new URL(game.primary_url!).origin).toBe('https://satoyama-village-preview.vercel.app');
  expect(primaryAction(game)?.url).toBe(SATOYAMA_PLAY_URL);
  expect(primaryAction({...game, primary_action:'none'})).toBeNull();
  expect(game.external_links).toEqual([]);
});
it('every studio cover and screenshot is available as a static optimized-size file', () => {
  for (const game of withStudioWebGames([], 'ja')) {
    for (const url of [game.cover_url, ...game.screenshots]) {
      expect(isStudioWebArt(url)).toBe(true);
      const file = path.join(process.cwd(), 'public', url);
      expect(fs.statSync(file).size).toBeGreaterThan(0);
      expect(fs.statSync(file).size).toBeLessThan(1_000_000);
    }
  }
  expect(isStudioWebArt('https://example.org/art/satoyama-village/day.jpg')).toBe(false);
});
