import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ComposerPartsFixture from '../../fixtures/ComposerPartsFixture.svelte';

function prompt() {
    return screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Prompt' });
}

describe('Composer menu', () => {
    it('opens on the trigger, filters, and inserts the chosen item with Enter', async () => {
        render(ComposerPartsFixture);
        const user = userEvent.setup();

        expect(screen.queryByRole('listbox')).toBeNull();
        await user.type(prompt(), 'Fix @');
        expect(screen.getAllByRole('option')).toHaveLength(2);

        await user.type(prompt(), 'disc');
        const option = await screen.findByRole('option', { name: 'discounts.ts' });
        expect(screen.getAllByRole('option')).toHaveLength(1);
        await waitFor(() => {
            expect(option).toHaveAttribute('aria-selected', 'true');
        });
        expect(prompt()).toHaveAttribute('aria-activedescendant', option.id);

        await user.keyboard('{Enter}');
        expect(prompt()).toHaveValue('Fix @discounts.ts ');
        expect(screen.getByTestId('submit-count')).toHaveTextContent('0');
    });

    it('matches keywords and moves with the arrow keys', async () => {
        render(ComposerPartsFixture);
        const user = userEvent.setup();

        await user.type(prompt(), '@');
        await waitFor(() => {
            expect(screen.getByRole('option', { name: 'cart.ts' })).toHaveAttribute(
                'aria-selected',
                'true'
            );
        });
        await user.keyboard('{ArrowDown}');
        expect(screen.getByRole('option', { name: 'discounts.ts' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        await user.keyboard('{ArrowDown}');
        expect(screen.getByRole('option', { name: 'cart.ts' })).toHaveAttribute(
            'aria-selected',
            'true'
        );

        await user.type(prompt(), 'pric');
        expect(screen.getByRole('option', { name: 'discounts.ts' })).toBeInTheDocument();
        expect(screen.queryByRole('option', { name: 'cart.ts' })).toBeNull();
    });

    it('closes with Escape, and then Enter submits', async () => {
        render(ComposerPartsFixture);
        const user = userEvent.setup();

        await user.type(prompt(), '@ca');
        await user.keyboard('{Escape}');
        await waitFor(() => {
            expect(prompt()).not.toHaveAttribute('aria-activedescendant');
        });
        await user.keyboard('{Enter}');

        expect(prompt()).toHaveValue('@ca');
        expect(screen.getByTestId('submit-count')).toHaveTextContent('1');
    });

    it('removes the typed text and runs onSelect when insert is off', async () => {
        const onSelect = vi.fn();
        render(ComposerPartsFixture, { props: { insert: false, onSelect } });
        const user = userEvent.setup();

        await user.type(prompt(), 'Fix @cart');
        await user.click(await screen.findByRole('option', { name: 'cart.ts' }));

        expect(prompt()).toHaveValue('Fix ');
        expect(onSelect).toHaveBeenCalledExactlyOnceWith('cart.ts');
    });

    it('leaves filtering to the caller when filter is off', async () => {
        const onQueryChange = vi.fn();
        render(ComposerPartsFixture, { props: { filter: false, onQueryChange } });

        await userEvent.setup().type(prompt(), '@zz');

        expect(screen.getAllByRole('option')).toHaveLength(2);
        expect(onQueryChange).toHaveBeenLastCalledWith('zz');
    });

    it('does not open inside a word', async () => {
        render(ComposerPartsFixture);

        await userEvent.setup().type(prompt(), 'ada@example');

        expect(screen.queryByRole('listbox')).toBeNull();
    });
});

describe('Composer mentions', () => {
    it('highlights whole-word mentions and keeps the value plain', () => {
        const { container } = render(ComposerPartsFixture, {
            props: { value: 'Compare @cart.ts with @cart.tsx' }
        });
        const chips = container.querySelectorAll('[data-ui="composer-mention"]');
        const mirror = container.querySelector('[data-ui="composer-mentions"]');

        expect(chips).toHaveLength(1);
        expect(chips[0]).toHaveTextContent('@cart.ts');
        expect(mirror?.textContent).toBe('Compare @cart.ts with @cart.tsx');
        expect(prompt()).toHaveValue('Compare @cart.ts with @cart.tsx');
    });

    it('removes a whole mention with one Backspace', async () => {
        render(ComposerPartsFixture, { props: { value: 'Fix @cart.ts' } });
        const user = userEvent.setup();

        prompt().focus();
        prompt().setSelectionRange(12, 12);
        await user.keyboard('{Backspace}');

        expect(prompt()).toHaveValue('Fix ');
    });
});

describe('Composer shelf', () => {
    it('labels its rows and exposes their actions', () => {
        render(ComposerPartsFixture);

        expect(screen.getByRole('group', { name: 'Queued messages' })).toHaveTextContent(
            'Update the changelog'
        );
        expect(screen.getByRole('button', { name: 'Remove' })).toBeInTheDocument();
    });
});
