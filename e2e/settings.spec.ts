import { test, expect } from '@playwright/test';

test('should update store settings', async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.click('text=開発用ログイン (Dev)');
    await expect(page).toHaveURL('/dashboard');

    // Go to settings
    await page.goto('/settings');

    // Change store name
    const newName = `Test Store ${Date.now()}`;
    // Use getByLabel to target the input associated with "店舗名"
    await page.getByLabel('店舗名').fill(newName);

    // Save
    await page.click('button:has-text("保存")');

    // Check toast
    await expect(page.getByText('設定を保存しました')).toBeVisible();

    // Reload and check persistence
    await page.reload();
    await expect(page.getByLabel('店舗名')).toHaveValue(newName);

    // Test Timezone
    await page.selectOption('select:has-text("Asia/Tokyo")', 'UTC'); // Assuming label is "タイムゾーン" or similar, but select might be easier to target by value if label is tricky
    // Actually, the Select component in UI might be a custom one or standard select.
    // Looking at page.tsx, it uses a custom Select component which likely renders a standard <select> or similar.
    // Let's assume standard select behavior or target by label.
    // The previous code used `getByLabel('店舗名')`. Let's try `getByLabel('タイムゾーン')`.
    await page.getByLabel('タイムゾーン').selectOption('UTC');
    await page.click('button:has-text("保存")');
    await expect(page.getByText('設定を保存しました')).toBeVisible();
    await page.reload();
    await expect(page.getByLabel('タイムゾーン')).toHaveValue('UTC');

    // Test Coupons
    const couponName = `Coupon ${Date.now()}`;
    await page.getByLabel('クーポン名').fill(couponName);
    await page.getByLabel('当選確率').fill('0.5');
    await page.click('button:has-text("+ クーポンを追加")');
    await expect(page.getByText('クーポンを追加しました')).toBeVisible();

    // Check if coupon is in the list
    await expect(page.getByText(couponName)).toBeVisible();

    // Delete Coupon
    page.on('dialog', dialog => dialog.accept()); // Handle confirm dialog
    await page.locator('div').filter({ hasText: couponName }).filter({ has: page.getByRole('button', { name: '削除' }) }).last().getByRole('button', { name: '削除' }).click();
    // Or better selector: find the row with couponName, then find delete button.
    // The UI structure: div > div > div(name) ... button(Delete)
    // await page.locator(`div:has-text("${couponName}")`).getByRole('button', { name: '削除' }).click(); 
    // Let's try a more robust locator if possible, or just text.
    // The "削除" button is in the same container.
    // await page.click(`div:has(div:has-text("${couponName}")) >> button:has-text("削除")`);

    // Wait for toast
    await expect(page.getByText('クーポンを削除しました')).toBeVisible();
    await expect(page.getByText(couponName)).not.toBeVisible();
});
