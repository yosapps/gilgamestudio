import { expect, test } from '@playwright/test';
import { YONAKI_PLAY_URL } from '../../src/lib/studio-web-games';
test('Yonaki Kosha game listing opens the Japanese title and settings', async ({page}) => {
  await page.goto('/games/yonaki-kosha');
  await expect(page.getByRole('heading', {name:'夜鳴校舎'})).toBeVisible();
  await expect(page.locator('a.game-primary-action')).toHaveAttribute('href', YONAKI_PLAY_URL);
  await page.goto(YONAKI_PLAY_URL);
  await expect(page.locator('#start')).toBeVisible();
  await page.locator('[data-open="settings"]').first().click();
  await expect(page.locator('#gentle')).toBeVisible();
});
