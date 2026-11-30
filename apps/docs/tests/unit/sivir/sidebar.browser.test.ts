import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import SidebarScrollLockFixture from '../../fixtures/SidebarScrollLockFixture.svelte';

let originalViewport = { width: 0, height: 0 };

async function renderScrolled() {
    render(SidebarScrollLockFixture, {});
    await expect.element(page.getByRole('complementary', { name: 'Sidebar' })).toBeInTheDocument();
    page.getByTestId('controls').element().scrollIntoView({ block: 'center' });
    await expect.poll(() => window.scrollY).toBeGreaterThan(1000);

    return window.scrollY;
}

function panelTop() {
    return page.getByTestId('panel').element().getBoundingClientRect().top;
}

async function expectPinnedAndLocked(scrollY: number) {
    expect(panelTop()).toBe(0);
    expect(window.scrollY).toBe(scrollY);

    await userEvent.wheel(document.body, { delta: { y: 300 } });
    await new Promise((resolve) => setTimeout(resolve, 150));

    expect(window.scrollY).toBe(scrollY);
    expect(panelTop()).toBe(0);
}

beforeEach(async () => {
    originalViewport = { width: window.innerWidth, height: window.innerHeight };
    await page.viewport(1440, 900);
});

afterEach(async () => {
    document.documentElement.style.overflowX = '';
    document.body.style.overflowX = '';
    window.scrollTo(0, 0);
    await page.viewport(originalViewport.width, originalViewport.height);
});

describe('Sidebar -- sticky panel on a scrolled page', () => {
    it('stays pinned while a standalone select list scrolls', async () => {
        const scrollY = await renderScrolled();
        await page.getByTestId('standalone-select').click();
        await expect
            .element(page.getByRole('option', { name: 'Option 0', exact: true }))
            .toBeVisible();
        await userEvent.keyboard('{End}');

        expect(panelTop()).toBe(0);
        expect(window.scrollY).toBe(scrollY);
    });

    it('stays pinned and blocks page scroll while a combobox list is open', async () => {
        const scrollY = await renderScrolled();
        await page.getByTestId('combobox').click();
        await expect
            .element(page.getByRole('option', { name: 'Option 0', exact: true }))
            .toBeVisible();

        await expectPinnedAndLocked(scrollY);
    });

    it('stays pinned and blocks page scroll while a select is open in a modal', async () => {
        const scrollY = await renderScrolled();
        await page.getByRole('button', { name: 'Open modal' }).click();
        await page.getByTestId('modal-select').click();
        await expect
            .element(page.getByRole('option', { name: 'Option 0', exact: true }))
            .toBeVisible();

        await expectPinnedAndLocked(scrollY);
    });

    it.each(['html', 'body'] as const)(
        'stays pinned when the page sets overflow-x on %s',
        async (owner) => {
            const element = owner === 'html' ? document.documentElement : document.body;
            element.style.overflowX = 'hidden';
            const scrollY = await renderScrolled();
            await page.getByTestId('combobox').click();
            await expect
                .element(page.getByRole('option', { name: 'Option 0', exact: true }))
                .toBeVisible();

            await expectPinnedAndLocked(scrollY);
        }
    );

    it('lets the page scroll again after the combobox closes', async () => {
        const scrollY = await renderScrolled();
        await page.getByTestId('combobox').click();
        await expect
            .element(page.getByRole('option', { name: 'Option 0', exact: true }))
            .toBeVisible();
        await userEvent.keyboard('{Escape}');
        await expect
            .element(page.getByRole('option', { name: 'Option 0', exact: true }))
            .not.toBeInTheDocument();

        window.scrollBy(0, 300);

        expect(window.scrollY).toBe(scrollY + 300);
        expect(panelTop()).toBe(0);
    });
});
