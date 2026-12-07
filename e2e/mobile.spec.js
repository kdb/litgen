import { test, expect } from '@playwright/test';
import { argosScreenshot } from '@argos-ci/playwright';

test('mobile shows the use-a-desktop message', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('Læg mobiltelefonen')).toBeVisible();
    await argosScreenshot(page, 'mobile-fallback');
});
