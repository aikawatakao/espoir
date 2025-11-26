import { test, expect } from '@playwright/test';

test('should login with development credentials', async ({ page }) => {
    await page.goto('/login');
    await page.click('text=開発用ログイン (Dev)');
    await expect(page).toHaveURL('/dashboard');
});
