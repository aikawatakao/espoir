import { test, expect } from '@playwright/test';

test('should create and answer a survey', async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.click('text=開発用ログイン (Dev)');
    await expect(page).toHaveURL('/dashboard');

    // Go to survey create page
    await page.goto('/surveys/create');

    // Fill form
    const surveyTitle = `Survey ${Date.now()}`;
    await page.getByPlaceholder('例：来店後の簡単アンケート').fill(surveyTitle);

    // Save
    await page.click('button:has-text("作成して保存")');
    await expect(page.getByText('アンケートを作成しました')).toBeVisible();

    // Get survey ID from URL (redirected to /surveys/[id])
    // Wait for URL to change to something other than create
    await page.waitForURL(url => url.pathname.startsWith('/surveys/') && !url.pathname.endsWith('/create'));
    const url = page.url();
    const surveyId = url.split('/').pop();

    // Go to public survey page
    console.log(`Navigating to /s/${surveyId}`);
    await page.goto(`/s/${surveyId}`);

    // Debug: check if error message is shown
    if (await page.getByText('アンケートが見つかりません').isVisible()) {
        throw new Error('Survey not found on public page');
    }
    if (await page.getByText('読み込み中...').isVisible()) {
        await page.waitForSelector('text=読み込み中...', { state: 'hidden', timeout: 10000 });
    }

    await expect(page.getByText(surveyTitle)).toBeVisible();

    // Answer questions
    // Q1: Single select
    await page.check('input[name="q1"][value="とても良い"]');

    // Q2: Multi select
    await page.check('input[value="味"]');
    await page.check('input[value="接客"]');

    // Q3: Text
    await page.fill('textarea', '美味しかった！');

    // Submit
    await page.click('button:has-text("回答を送信する")');

    // Check success message
    await expect(page.getByText('ありがとうございます')).toBeVisible();
});
