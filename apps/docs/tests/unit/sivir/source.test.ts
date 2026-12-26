import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import SourceFixture from '../../fixtures/SourceFixture.svelte';

function itemStates() {
    return Array.from(document.querySelectorAll('[data-ui="source-item"]')).map((item) => {
        return item.getAttribute('data-state');
    });
}

async function openCard() {
    const user = userEvent.setup();

    await user.tab();
    await waitFor(() => {
        expect(screen.getByText('Passage from one')).toBeTruthy();
    });

    return user;
}

describe('Source', () => {
    it('links the claim to its page and opens external links in a new tab', () => {
        render(SourceFixture);

        const link = screen.getByRole('link', { name: /A dialog interrupts/ });

        expect(link.getAttribute('href')).toBe('https://example.com/one');
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noreferrer noopener');
    });

    it('pages with the arrow keys and links the claim to the page on show', async () => {
        render(SourceFixture);
        const claim = screen.getByRole('link', { name: /A dialog interrupts/ });
        const user = await openCard();

        expect(itemStates()).toEqual(['visible', 'hidden']);

        await user.keyboard('{ArrowRight}');

        expect(itemStates()).toEqual(['hidden', 'visible']);
        expect(claim.getAttribute('href')).toBe('https://example.com/two');
        expect(screen.getByText('2 of 2')).toBeTruthy();

        await user.keyboard('{ArrowRight}');

        expect(itemStates()).toEqual(['visible', 'hidden']);
    });

    it('stays open when a pager button takes focus from the claim', async () => {
        render(SourceFixture);
        const user = await openCard();

        await user.click(screen.getByRole('button', { name: 'Next source' }));
        await new Promise((resolve) => {
            setTimeout(resolve, 60);
        });

        expect(itemStates()).toEqual(['hidden', 'visible']);
    });

    it('lists every page without a pager', async () => {
        render(SourceFixture, { props: { pager: false } });
        await openCard();

        expect(itemStates()).toEqual(['visible', 'visible']);
    });

    it('shows no pager for one page', async () => {
        render(SourceFixture, { props: { pages: ['one'] } });
        await openCard();

        expect(document.querySelector('[data-ui="source-pager"]')).toBeNull();
        expect(itemStates()).toEqual(['visible']);
    });
});
