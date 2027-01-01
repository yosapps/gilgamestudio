import { expect, it } from 'vitest';
import {
  studioWebGame,
  satoyamaWebGame,
  horrorWebGame,
  HORROR_SLUG,
  HORROR_PLAY_URL,
  HORROR_LEGACY_PLAY_URL,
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

it('adds all playable studio games to both locales without a DB migration', () => {
  const ja = withStudioWebGames([], 'ja');
  const en = withStudioWebGames([], 'en');
  expect(ja.map((g) => g.slug)).toEqual(['gilgame-survivors', SATOYAMA_SLUG, HORROR_SLUG]);
  expect(en.map((g) => g.content_locale)).toEqual(['en', 'en', 'en']);
  expect(ja[1].title).toBe('里山町');
  expect(en[1].title).toBe('Satoyama Village');
  expect(ja[2].title).toBe('宵闇怪談');
  expect(en[2].title).toBe('Yoiyami Kaidan');
  expect(primaryAction(ja[2])?.url).toBe(HORROR_PLAY_URL);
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
  expect(withStudioWebGames([cms], 'ja')).toEqual([satoyamaWebGame('ja'), horrorWebGame('ja'), cms]);
  expect(withStudioWebGames([sat], 'ja')).toEqual([studioWebGame('ja'), horrorWebGame('ja'), sat]);
  expect(withStudioWebGames([cms, sat], 'ja')).toEqual([horrorWebGame('ja'), cms, sat]);
  const horror = {...horrorWebGame('ja'), description: 'CMS controlled Horror'};
  expect(withStudioWebGames([cms, sat, horror], 'ja')).toEqual([cms, sat, horror]);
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
    expect(game.card_summary).toBeTruthy();
    for (const url of [game.card_art!, game.cover_url, ...game.screenshots]) {
      expect(isStudioWebArt(url)).toBe(true);
      const file = path.join(process.cwd(), 'public', url);
      expect(fs.statSync(file).size).toBeGreaterThan(0);
      expect(fs.statSync(file).size).toBeLessThan(1_000_000);
    }
  }
  expect(isStudioWebArt('https://example.org/art/satoyama-village/day.jpg')).toBe(false);
});

it('keeps the old horror URL compatible and advertises all six nights', () => {
  const game = horrorWebGame('ja');
  expect(primaryAction({...game, primary_url: HORROR_LEGACY_PLAY_URL})?.url).toBe(HORROR_PLAY_URL);
  expect(game.body).toContain('全96経路・24結末');
  expect(game.body).toContain('零時の水族館');
});
