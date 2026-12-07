import { test, expect } from '@playwright/test';
import { argosScreenshot } from '@argos-ci/playwright';

// Added in non-alphabetical order, so we also check that the copied list is
// sorted.
const books = [
    { lastName: 'Christensen', initial: 'C', title: 'Tredje bog', year: '2003', edition: '1', publisher: 'Forlaget C' },
    { lastName: 'Andersen', initial: 'A', title: 'Første bog', year: '2001', edition: '2', publisher: 'Forlaget A' },
    { lastName: 'Bruun', initial: 'B', title: 'Anden bog', year: '2002', edition: '1', publisher: 'Forlaget B' },
];

const expected = [
    'Andersen, A. (2001). <i>Første bog</i> (2. udg.). Forlaget A.',
    'Bruun, B. (2002). <i>Anden bog</i>. Forlaget B.',
    'Christensen, C. (2003). <i>Tredje bog</i>. Forlaget C.',
];

async function addBook(page, book) {
    const bookButton = page.getByRole('navigation', { name: 'Kildemenu' })
        .getByRole('button', { name: 'Bog', exact: true });
    // The menu section stays open between references.
    if (!await bookButton.isVisible()) {
        await page.getByRole('button', { name: 'tekst og node' }).click();
    }
    await bookButton.click();

    const section = (key) => page.getByTestId(`section-${key}`);
    await section('SECTION_TITLE').getByLabel('Titel', { exact: true }).fill(book.title);
    await section('SECTION_AUTHOR__all_true').getByLabel('Efternavn', { exact: true }).fill(book.lastName);
    await section('SECTION_AUTHOR__all_true').getByLabel('Fornavnsinitial', { exact: true }).fill(book.initial);
    await section('SECTION_VERSION__edition_release').getByLabel('Udgave', { exact: true }).fill(book.edition);
    await section('SECTION_VERSION__edition_release').getByLabel('Udgivelsesår', { exact: true }).fill(book.year);
    await section('SECTION_PUBLISHER__name').getByLabel('Navn', { exact: true }).fill(book.publisher);

    await page.getByRole('button', { name: 'Gem', exact: true }).click();
    await expect(page).toHaveURL('/');
}

test('created references are copied to the clipboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Afvis cookies' }).click();

    for (const book of books) {
        await addBook(page, book);
    }

    await expect(page.locator('.main-list-item')).toHaveCount(books.length);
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
    expect(lines).toEqual(expected.map(line => line.replace(/<\/?i>/g, '')));

    // Chrome adds inline styles when copying, so allow attributes on <i>.
    for (const book of books) {
        expect(html).toMatch(new RegExp(`<i[^>]*>${book.title}</i>`));
    }
    const positions = books.map(book => html.indexOf(book.title));
    expect(positions[1]).toBeLessThan(positions[2]);
    expect(positions[2]).toBeLessThan(positions[0]);
});
