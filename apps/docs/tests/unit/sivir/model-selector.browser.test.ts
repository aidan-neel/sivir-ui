import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ModelSelectorFixture from '../../fixtures/ModelSelectorFixture.svelte';
import { queryRequired } from '../../test-utils';

async function settle() {
    await tick();
    await new Promise((resolve) => {
        setTimeout(resolve, 400);
    });
}

function expectHighlightOnActive() {
    const list = queryRequired(document, '[data-ui="model-selector-list"]');
    const highlight = queryRequired(list, '.sivir-item-highlight').getBoundingClientRect();
    const active = queryRequired(list, '[aria-selected="true"]').getBoundingClientRect();

    expect(Math.abs(highlight.top - active.top)).toBeLessThan(1);
    expect(Math.abs(highlight.height - active.height)).toBeLessThan(1);
}

describe('Model Selector highlight', () => {
    it('follows the active model when arrow keys and search scroll the list', async () => {
        render(ModelSelectorFixture, { extraModels: 20 });
        await page.getByRole('button', { name: /^Model:/ }).click();
        await settle();
        expectHighlightOnActive();

        await userEvent.keyboard('{ArrowUp}');
        await settle();
        const list = queryRequired(document, '[data-ui="model-selector-list"]');
        expect(list.scrollTop).toBeGreaterThan(0);
        expectHighlightOnActive();

        await userEvent.keyboard('local 1');
        await settle();
        expect(list.scrollTop).toBe(0);
        expectHighlightOnActive();
    });
});
