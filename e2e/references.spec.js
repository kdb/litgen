import { test, expect } from '@playwright/test';
import { argosScreenshot } from '@argos-ci/playwright';

// One reference of each material type, added in non-alphabetical order so
// we also check that the copied list is sorted. `fields` maps a section's
// keyName to the labels and values of its inputs.
const references = [
    {
        menu: 'tekst og node',
        type: 'Avisartikel',
        slug: 'avisartikel',
        title: 'Avisens artikel',
        fields: {
            SECTION_TITLE: { 'Titel': 'Avisens artikel' },
            SECTION_AUTHOR__unknown_anonymous: { 'Efternavn': 'Hansen', 'Fornavnsinitial': 'H' },
            SECTION_NAME_OF_NEWSPAPER: { 'Navn på avis': 'Dagbladet' },
            SECTION_RELEASE_DATE__true: { 'Dag': '5', 'Måned': 'marts', 'År': '2020' },
        },
        expected: 'Hansen, H. (2020, 5. marts). Avisens artikel. <i>Dagbladet</i>.',
    },
    {
        menu: 'tekst og node',
        type: 'Bog',
        slug: 'bog',
        title: 'Første bog',
        fields: {
            SECTION_TITLE: { 'Titel': 'Første bog' },
            SECTION_AUTHOR__all_true: { 'Efternavn': 'Andersen', 'Fornavnsinitial': 'A' },
            SECTION_VERSION__edition_release: { 'Udgave': '2', 'Udgivelsesår': '2001' },
            SECTION_PUBLISHER__name: { 'Navn': 'Forlaget A' },
        },
        expected: 'Andersen, A. (2001). <i>Første bog</i> (2. udg.). Forlaget A.',
    },
    {
        menu: 'levende billeder',
        type: 'Film',
        slug: 'film',
        title: 'En film',
        fields: {
            SECTION_TITLE__movie: { 'Titel': 'En film' },
            SECTION_INSTRUCTOR__unknown: { 'Efternavn': 'Christensen', 'Fornavnsinitial': 'C' },
            SECTION_VERSION__release_year: { 'Udgivelsesår': '2010' },
            SECTION_MATERIAL_ID__url_false: { 'URL eller databasenavn': 'https://example.com/film' },
        },
        expected: 'Christensen, C. (Instruktør). (2010). <i>En film</i> [Film]. https://example.com/film',
    },
];

// Sorted by author's last name.
const sorted = [references[1], references[2], references[0]];

async function addReference(page, reference) {
    const typeButton = page.getByRole('navigation', { name: 'Kildemenu' })
        .getByRole('button', { name: reference.type, exact: true });
    // Menu sections stay open between references.
    if (!await typeButton.isVisible()) {
        await page.getByRole('button', { name: reference.menu }).click();
    }
    await typeButton.click();

    for (const [section, inputs] of Object.entries(reference.fields)) {
        for (const [label, value] of Object.entries(inputs)) {
            await page.getByTestId(`section-${section}`)
                .getByLabel(label, { exact: true })
                .fill(value);
        }
    }

    await argosScreenshot(page, `form-${reference.slug}`);
    await page.getByRole('button', { name: 'Gem', exact: true }).click();
    await expect(page).toHaveURL('/');
}

test('created references are copied to the clipboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Afvis cookies' }).click();

    for (const reference of references) {
        await addReference(page, reference);
    }

    await expect(page.locator('.main-list-item')).toHaveCount(references.length);
    await argosScreenshot(page, 'reference-list');

    await page.getByRole('button', { name: 'Kopier din litteraturliste' }).click();
    await expect(page.getByRole('heading', { name: 'Kopieret' })).toBeVisible();
    await argosScreenshot(page, 'reference-list-copied');

    const { text, html } = await page.evaluate(async () => {
        const [item] = await navigator.clipboard.read();
        return {
            text: await (await item.getType('text/plain')).text(),
            html: await (await item.getType('text/html')).text(),
        };
    });

    // The references are separated by <br /><br />, which turns into blank
    // lines in the plain text version.
    const lines = text.split('\n').map(line => line.trim()).filter(Boolean);
    expect(lines).toEqual(sorted.map(reference => reference.expected.replace(/<\/?i>/g, '')));

    // Chrome adds inline styles when copying, so allow attributes on <i>.
    for (const reference of references) {
        const italic = reference.expected.match(/<i>(.*?)<\/i>/)[1];
        expect(html).toMatch(new RegExp(`<i[^>]*>${italic}</i>`));
    }
    const positions = sorted.map(reference => html.indexOf(reference.title));
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
});
