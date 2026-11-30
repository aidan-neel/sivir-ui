import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import MenuIndicatorFixture from '../../fixtures/MenuIndicatorFixture.svelte';
import { queryRequired, required } from '../../test-utils';

const kinds = [
    'dropdown-checkbox',
    'dropdown-radio',
    'context-checkbox',
    'context-checkbox-inset',
    'select',
    'combobox'
] as const;

type Kind = (typeof kinds)[number] | 'select-dynamic';

async function settle() {
    await tick();
    await new Promise((resolve) => setTimeout(resolve, 300));
}

async function openMenu(kind: Kind, firstLabel?: string) {
    render(MenuIndicatorFixture, { kind, firstLabel });
    await tick();
    if (kind.startsWith('context')) {
        queryRequired(document, '[data-testid="indicator-trigger"]').dispatchEvent(
            new MouseEvent('contextmenu', {
                bubbles: true,
                cancelable: true,
                clientX: 40,
                clientY: 40
            })
        );
    } else {
        await page.getByTestId('indicator-trigger').click();
    }
    await settle();
}

function rowWith(text: string) {
    const rows = Array.from(document.querySelectorAll<HTMLElement>('.sivir-menu-item'));
    return required(rows.find((row) => row.textContent?.includes(text)));
}

function labelRect(row: HTMLElement, text: string) {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node && !node.textContent?.includes(text)) {
        node = walker.nextNode();
    }
    const label = required(node);
    const content = label.textContent ?? '';
    const start = content.indexOf(text);
    const range = document.createRange();
    range.setStart(label, start);
    range.setEnd(label, start + text.length);
    return range.getBoundingClientRect();
}

describe('menu indicators -- trailing check', () => {
    it.each(kinds)('%s puts the check to the right of the label with a gap', async (kind) => {
        await openMenu(kind);
        const row = rowWith('Second');
        const label = labelRect(row, 'Second');
        const check = queryRequired<SVGElement>(row, 'svg').getBoundingClientRect();

        expect(check.left - label.right).toBeGreaterThan(8);
        const rowRect = row.getBoundingClientRect();
        expect(rowRect.right - check.right).toBeGreaterThanOrEqual(0);
        expect(rowRect.right - check.right).toBeLessThan(16);
    });

    it.each(kinds)('%s keeps checked and unchecked labels on one left edge', async (kind) => {
        await openMenu(kind);
        const unchecked = rowWith('First option');
        const checked = rowWith('Second');
        const uncheckedLabel = labelRect(unchecked, 'First option');
        const checkedLabel = labelRect(checked, 'Second');

        expect(unchecked.querySelector('svg')).toBeNull();
        expect(checkedLabel.left).toBeCloseTo(uncheckedLabel.left, 0);

        const inset = uncheckedLabel.left - unchecked.getBoundingClientRect().left;
        expect(inset).toBeLessThan(kind === 'context-checkbox-inset' ? 40 : 12);
    });

    it.each(kinds)('%s hides the decorative check from assistive technology', async (kind) => {
        await openMenu(kind);
        const check = queryRequired<SVGElement>(rowWith('Second'), 'svg');
        expect(check.closest('[aria-hidden="true"]')).not.toBeNull();
        expect(check.parentElement?.getAttribute('aria-hidden')).toBe('true');
    });

    it.each(kinds)('%s keeps a label wider than the panel on one line in its row', async (kind) => {
        const longLabel = 'Recently updated repositories across every organization you follow';
        await openMenu(kind, longLabel);
        const row = rowWith(longLabel);
        const rowRect = row.getBoundingClientRect();
        const label = labelRect(row, longLabel);
        const nextRow = rowWith('Second').getBoundingClientRect();

        expect(label.top).toBeGreaterThanOrEqual(rowRect.top);
        expect(label.bottom).toBeLessThanOrEqual(rowRect.bottom);
        expect(label.bottom).toBeLessThanOrEqual(nextRow.top);
        expect(label.width).toBeGreaterThan(rowRect.width);
        expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
    });

    it('keeps a shortcut between the label and the check', async () => {
        await openMenu('dropdown-checkbox');
        const row = rowWith('With shortcut');
        const label = queryRequired(row, '[data-testid="shortcut-label"]').getBoundingClientRect();
        const hint = queryRequired(row, '[data-testid="shortcut-hint"]').getBoundingClientRect();
        const check = queryRequired<SVGElement>(row, 'svg').getBoundingClientRect();

        expect(hint.left - label.right).toBeGreaterThan(8);
        expect(check.left - hint.right).toBeGreaterThan(8);
        expect(check.left - hint.right).toBeLessThan(24);
    });

    it('keeps a dynamic select the same width when the selection moves', async () => {
        await openMenu('select-dynamic');
        const panel = () => queryRequired(document, '[data-ui="popover-content"]');
        const before = panel().offsetWidth;
        await userEvent.click(rowWith('First option'));
        await settle();
        await page.getByTestId('indicator-trigger').click();
        await settle();

        expect(rowWith('First option').getAttribute('aria-selected')).toBe('true');
        expect(panel().offsetWidth).toBe(before);
    });
});
