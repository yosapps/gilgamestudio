import { expect, it } from 'vitest';
import {
  studioWebGame,
  withStudioWebGames,
  SURVIVORS_PLAY_URL,
} from '@/lib/studio-web-games';
import { primaryAction } from '@/lib/features';

it('adds the playable studio game to both locales without a DB migration', () => {
  const ja = withStudioWebGames([], 'ja');
  const en = withStudioWebGames([], 'en');
  expect(ja).toHaveLength(1);
  expect(ja[0].slug).toBe('gilgame-survivors');
  expect(en[0].content_locale).toBe('en');
  expect(primaryAction(ja[0])).toEqual({
    label: 'ブラウザで遊ぶ',
    url: SURVIVORS_PLAY_URL,
  });
});
it('does not duplicate a published CMS game with the same slug', () => {
  const cms = { ...studioWebGame('ja'), description: 'CMS controlled' };
  expect(withStudioWebGames([cms], 'ja')).toEqual([cms]);
});
it('does not allow arbitrary relative URLs from other records', () => {
  const game = { ...studioWebGame('ja'), slug: 'other' };
  expect(primaryAction(game)).toBeNull();
});
