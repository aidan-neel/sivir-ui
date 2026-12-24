import { tick } from 'svelte';
import { afterEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import OverlayContainmentFixture from '../../fixtures/OverlayContainmentFixture.svelte';
import { queryRequired, required } from '../../test-utils';

const menuKinds = [
    'select',
    'combobox',
    'dropdown-menu',
    'dropdown-submenu',
    'context-menu',
    'context-submenu'
] as const;
const panelKinds = ['popover', 'hover-card', 'color-picker', 'navigation-menu'] as const;
const dialogKinds = ['modal', 'alert-dialog', 'command', 'sheet'] as const;

type Kind = (typeof menuKinds)[number] | (typeof panelKinds)[number] | (typeof dialogKinds)[number];

const panelSelectors: Record<Kind, string> = {
    'alert-dialog': '[data-ui="alert-dialog-content"]',
    'color-picker': '[data-ui="popover-content"]',
    combobox: '[data-ui="combobox-content"], [data-ui="popover-content"]',
    command: '[data-ui="command-content"]',
    'context-menu': '[role="menu"]',
    'context-submenu': '[role="menu"] [role="menu"]',
    'dropdown-menu': '[role="menu"]',
    'dropdown-submenu': '[role="menu"]',
    'hover-card': '[data-ui="popover-content"]',
    modal: '[data-ui="modal-panel"]',
    'navigation-menu': '[data-ui="navigation-menu-viewport"]',
    popover: '[data-ui="popover-content"]',
    select: '[role="listbox"]',
    sheet: '[data-ui="sheet-content"]'
};

const desktop = {
    width: 1440,
    height: 900
};
const laptop = {
    width: 1280,
    height: 720
};
const phone = {
    width: 390,
    height: 844
};
const shortWide = {
    width: 900,
    height: 420
};
const viewports = [desktop, laptop, phone, shortWide];

async function settle() {
    await tick();
    await new Promise((resolve) => setTimeout(resolve, 450));
}

async function openOverlay(kind: Kind, contentClass?: string, rows?: number) {
    render(OverlayContainmentFixture, {
        kind,
        contentClass,
        rows
    });
    await tick();

    if (kind.startsWith('context')) {
        queryRequired(document, '[data-testid="overlay-trigger"]').dispatchEvent(
            new MouseEvent('contextmenu', {
                bubbles: true,
                cancelable: true,
                clientX: 40,
                clientY: 40
            })
        );
    } else if (kind === 'hover-card') {
        await userEvent.hover(page.getByTestId('overlay-trigger'));
    } else if (kind === 'color-picker') {
        await page.getByRole('button').first().click();
    } else if (dialogKinds.every((dialog) => dialog !== kind)) {
        await page.getByTestId('overlay-trigger').click();
    }
    await settle();

    if (kind.endsWith('submenu')) {
        await userEvent.hover(page.getByTestId('submenu-trigger'));
        await settle();
    }

    return required(
        Array.from(document.querySelectorAll<HTMLElement>(panelSelectors[kind])).at(-1),
        `Expected an open ${kind}`
    );
}

function scrollerIn(panel: HTMLElement) {
    return Array.from(panel.querySelectorAll<HTMLElement>('*')).find(
        (element) =>
            element.scrollHeight > element.clientHeight + 1 &&
            ['auto', 'scroll'].includes(getComputedStyle(element).overflowY)
    );
}

function expectInsideViewport(panel: HTMLElement) {
    const rect = panel.getBoundingClientRect();
    expect(rect.top).toBeGreaterThanOrEqual(0);
    expect(rect.left).toBeGreaterThanOrEqual(0);
    expect(rect.bottom).toBeLessThanOrEqual(window.innerHeight);
    expect(rect.right).toBeLessThanOrEqual(window.innerWidth);
}

function expectScrollsToEnd(panel: HTMLElement) {
    const scroller = required(scrollerIn(panel), 'Expected an overflowing scroll container');
    scroller.scrollTop = scroller.scrollHeight;
    expect(scroller.scrollTop).toBeGreaterThan(0);
    expect(scroller.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        panel.getBoundingClientRect().bottom + 1
    );
}

function spacing(units: number) {
    const unit = getComputedStyle(document.documentElement).getPropertyValue('--sivir-space-unit');
    return Number.parseFloat(unit) * units;
}

afterEach(async () => {
    await page.viewport(414, 896);
});

describe.each(viewports)('overlay containment at $width x $height', ({ width, height }) => {
    it.each([...menuKinds, ...panelKinds, ...dialogKinds])(
        'keeps a tall %s inside the viewport and scrolls it',
        async (kind) => {
            await page.viewport(width, height);
            const panel = await openOverlay(kind, undefined, kind === 'color-picker' ? 400 : 60);

            expectInsideViewport(panel);
            expectScrollsToEnd(panel);
        }
    );
});

describe('overlay containment -- default menu height', () => {
    it.each(menuKinds)('caps a tall %s at the default menu height', async (kind) => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay(kind);

        expect(panel.offsetHeight).toBeCloseTo(spacing(84), -1);
    });

    it.each(menuKinds)('lets max-h-56 override the default on %s', async (kind) => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay(kind, 'max-h-56');

        expect(panel.offsetHeight).toBeLessThanOrEqual(Math.ceil(spacing(56)));
        expectScrollsToEnd(panel);
    });

    it.each(menuKinds)('lets a taller max-h-120 override the default on %s', async (kind) => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay(kind, 'max-h-120');

        expect(panel.offsetHeight).toBeGreaterThan(spacing(100));
        expectInsideViewport(panel);
        expectScrollsToEnd(panel);
    });

    it.each(menuKinds)('keeps max-h-120 inside a short viewport on %s', async (kind) => {
        await page.viewport(shortWide.width, 320);
        const panel = await openOverlay(kind, 'max-h-120');

        expectInsideViewport(panel);
        expectScrollsToEnd(panel);
    });

    it.each(menuKinds)('does not stretch or scroll a short %s', async (kind) => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay(kind, undefined, 3);

        expect(panel.offsetHeight).toBeLessThan(spacing(60));
        expect(scrollerIn(panel)).toBeUndefined();
    });
});

describe('overlay containment -- scroll affordance', () => {
    it.each(menuKinds)('scrolls a tall %s in a ScrollArea so its edge cues show', async (kind) => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay(kind);
        const scroller = required(scrollerIn(panel));

        expect(scroller.dataset.ui).toBe('scroll-area-viewport');
        expect(scroller.querySelectorAll(':scope > [aria-hidden="true"]')).toHaveLength(2);
    });

    it('keeps the command search row at full height when results overflow', async () => {
        await page.viewport(desktop.width, desktop.height);
        const tall = await openOverlay('command');
        const search = queryRequired(tall, '[data-ui="command-search"]');

        expect(search.offsetHeight).toBe(Math.round(spacing(13.5)));
    });
});

describe('overlay containment -- nested context submenu', () => {
    it('paints the submenu outside its scrolling parent instead of clipping it', async () => {
        await page.viewport(desktop.width, desktop.height);
        const submenu = await openOverlay('context-submenu', undefined, 4);
        const parent = required(submenu.parentElement?.closest<HTMLElement>('[role="menu"]'));
        const rect = submenu.getBoundingClientRect();

        expect(rect.right).toBeGreaterThan(parent.getBoundingClientRect().right);
        const hit = document.elementFromPoint(rect.right - 12, rect.top + rect.height / 2);
        expect(submenu.contains(hit)).toBe(true);
    });
});

describe('overlay containment -- Modal', () => {
    it('lets max-h-56 override the default', async () => {
        await page.viewport(desktop.width, desktop.height);
        const panel = await openOverlay('modal', 'max-h-56');

        expect(panel.offsetHeight).toBeLessThanOrEqual(Math.ceil(spacing(56)));
        expectScrollsToEnd(panel);
    });

    it('keeps the close button and footer in place while the body scrolls', async () => {
        await page.viewport(laptop.width, laptop.height);
        const panel = await openOverlay('modal');
        const close = queryRequired(panel, '[aria-label="Close"]');
        const before = close.getBoundingClientRect().top;

        expectScrollsToEnd(panel);
        expect(close.getBoundingClientRect().top).toBe(before);

        const box = close.getBoundingClientRect();
        const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
        expect(close.contains(hit)).toBe(true);
        expect(
            queryRequired(panel, '[data-ui="modal-footer"]').getBoundingClientRect().bottom
        ).toBeLessThanOrEqual(panel.getBoundingClientRect().bottom);
    });
});
