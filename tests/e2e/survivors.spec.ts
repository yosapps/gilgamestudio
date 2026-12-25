import { expect, test } from '@playwright/test';
const gamePath = '/web-games/gilgame-survivors/v0.1.0/';

test('studio game is listed, has a working static Web export, and its cover loads', async ({
  page,
  request,
}) => {
  await page.goto('/games');
  await page.locator('a[href="/games/gilgame-survivors"]').first().click();
  await expect(
    page.getByRole('heading', { name: 'GILGAME SURVIVORS' }),
  ).toBeVisible();
  await expect(page.locator('a.game-primary-action')).toHaveAttribute(
    'href',
    gamePath + 'index.html',
  );
  await expect(page.locator('.detail-cover img')).toBeVisible();
  const wasm = await request.head(gamePath + 'index.wasm');
  expect(wasm.ok()).toBeTruthy();
  expect(wasm.headers()['content-type']).toContain('application/wasm');
  expect((await request.head(gamePath + 'index.pck')).ok()).toBeTruthy();
  await page.goto(gamePath + 'index.html');
  await expect(page.locator('canvas')).toBeVisible();
});
