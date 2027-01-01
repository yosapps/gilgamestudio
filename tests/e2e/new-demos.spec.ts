import { expect, test } from '@playwright/test';
import { YGGDRASIL_PLAY_URL, AZURE_PLAY_URL } from '../../src/lib/studio-web-games';
for (const [slug, play] of [['yggdrasil-online', YGGDRASIL_PLAY_URL], ['azure-thunder-oath', AZURE_PLAY_URL]]) {
  test(`published demo ${slug} is listed and boots`, async ({page, request}) => {
    test.setTimeout(90000);
    await page.goto('/games');
    const card = page.locator(`a[href="/games/${slug}"]`).first();
    await expect(card).toBeVisible();
    await card.click();
    await expect(page.locator('a.game-primary-action')).toHaveAttribute('href', play);
    const dir = play.split('index.html')[0];
    const wasm = await request.head(dir + 'index.wasm');
    expect(wasm.ok()).toBeTruthy();
    expect(wasm.headers()['content-type']).toContain('application/wasm');
    await page.goto(play);
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.locator('#status')).toHaveCount(0, {timeout: 60000});
  });
}
