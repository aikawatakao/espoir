import { test, expect } from '@playwright/test';

test('should display reviews', async ({ page }) => {
    // Login first
    await page.goto('/login');
    await page.click('text=開発用ログイン (Dev)');
    await expect(page).toHaveURL('/dashboard');

    // Go to reviews page
    await page.goto('/reviews');

    // Check if reviews are present (assuming at least one review exists from seed)
    // Look for the "口コミ一覧" header
    await expect(page.locator('h1')).toContainText('口コミ一覧');

    // Wait for loading to finish
    await expect(page.getByText('読み込み中...')).not.toBeVisible();

    // Check for "すべて" button
    await expect(page.getByRole('button', { name: 'すべて' })).toBeVisible();
});
