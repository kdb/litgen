import { test, expect } from '@playwright/test';
import { argosScreenshot } from '@argos-ci/playwright';

// Unlike the other tests, this one calls the FBI service, so the site needs
// the LITGEN_FBI_* credentials.
test('ISBN import fills in the book form', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Afvis cookies' }).click();

    await page.getByRole('button', { name: 'tekst og node' }).click();
    await page.getByRole('navigation', { name: 'Kildemenu' })
        .getByRole('button', { name: 'Bog', exact: true })
        .click();

    await page.getByLabel('ISBN på materialet').fill('9788741263779');
    await page.getByRole('button', { name: 'Hent oplysninger' }).click();

    await expect(page.getByText('Succes. Vi fandt oplysninger på materialet.')).toBeVisible();
    await expect(page.getByTestId('section-SECTION_TITLE')
        .getByLabel('Titel', { exact: true })).not.toBeEmpty();

    await argosScreenshot(page, 'form-bog-isbn-import');
});
