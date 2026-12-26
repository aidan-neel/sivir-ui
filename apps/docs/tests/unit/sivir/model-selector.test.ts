import { fireEvent, render, screen, waitFor, within } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ModelSelectorFixture from '../../fixtures/ModelSelectorFixture.svelte';

function search() {
    return screen.getByRole('combobox', { name: 'Search models' });
}

function optionNames() {
    return screen.getAllByRole('option').map((option) => {
        return option.dataset.value;
    });
}

async function openSelector(props: Record<string, unknown> = {}) {
    const user = userEvent.setup();

    render(ModelSelectorFixture, props);
    await user.click(screen.getByRole('button', { name: /^Model:/ }));
    await waitFor(() => {
        expect(search()).toHaveFocus();
    });

    return user;
}

describe('Model Selector', () => {
    it('names the trigger with the model and effort, and opens on the chosen model', async () => {
        await openSelector();

        expect(screen.getByRole('button', { name: 'Model: Sivir 3.1 High' })).toBeInTheDocument();
        const option = screen.getByRole('option', { name: 'Sivir 3.1' });
        await waitFor(() => {
            expect(option).toHaveAttribute('aria-selected', 'true');
        });
        expect(option).toHaveAttribute('aria-checked', 'true');
        expect(search()).toHaveAttribute('aria-activedescendant', option.id);
    });

    it('searches names, providers, and keywords, and chooses with Enter', async () => {
        const onValueChange = vi.fn();
        const user = await openSelector({ onValueChange });

        await user.type(search(), 'halcyon');
        expect(optionNames()).toEqual(['halcyon-large', 'halcyon-swift']);

        await user.clear(search());
        await user.type(search(), 'fast');
        expect(optionNames()).toEqual(['sivir-mini']);

        await user.keyboard('{Enter}');
        expect(onValueChange).toHaveBeenCalledExactlyOnceWith('sivir-mini');
        await waitFor(() => {
            expect(screen.queryByRole('combobox')).toBeNull();
        });
    });

    it('says when nothing matches, and Enter does nothing', async () => {
        const onValueChange = vi.fn();
        const user = await openSelector({ onValueChange });

        await user.type(search(), 'zzz{Enter}');
        expect(screen.getByText('No matching models')).toBeInTheDocument();
        expect(screen.queryByRole('option')).toBeNull();
        expect(onValueChange).not.toHaveBeenCalled();
        expect(search()).toBeInTheDocument();
    });

    it('skips disabled models with the arrow keys and ignores clicks on them', async () => {
        const user = await openSelector();

        await user.keyboard('{ArrowDown}{ArrowDown}');
        expect(screen.getByRole('option', { name: 'Halcyon Swift' })).toHaveAttribute(
            'aria-selected',
            'true'
        );
        await user.keyboard('{ArrowDown}');
        expect(screen.getByRole('option', { name: 'Sivir 3.1' })).toHaveAttribute(
            'aria-selected',
            'true'
        );

        await user.click(screen.getByRole('option', { name: 'Halcyon Large' }));
        expect(screen.getByTestId('value')).toHaveTextContent('sivir-3.1');
        expect(search()).toBeInTheDocument();
    });

    it('filters by provider and keeps focus in the search field', async () => {
        const user = await openSelector();
        const filters = screen.getByRole('group', { name: 'Filter by provider' });

        await user.click(within(filters).getByRole('button', { name: 'Halcyon' }));
        expect(optionNames()).toEqual(['halcyon-large', 'halcyon-swift']);
        expect(search()).toHaveFocus();

        await user.click(within(filters).getByRole('button', { name: 'All' }));
        expect(optionNames()).toHaveLength(4);
    });

    it('lists favorites first without headings when filtered to one provider', async () => {
        const user = await openSelector();
        const filters = screen.getByRole('group', { name: 'Filter by provider' });

        await user.keyboard('{ArrowDown}');
        await user.click(screen.getByRole('button', { name: 'Favorite' }));
        await user.click(within(filters).getByRole('button', { name: 'Sivir' }));
        expect(optionNames()).toEqual(['sivir-mini', 'sivir-3.1']);
        expect(screen.queryByRole('group', { name: 'Favorites' })).toBeNull();
    });

    it('moves a favorite to the top of the list and back', async () => {
        const user = await openSelector();

        await user.keyboard('{ArrowDown}');
        await user.click(screen.getByRole('button', { name: 'Favorite' }));
        expect(screen.getByTestId('favorites')).toHaveTextContent('sivir-mini');
        expect(optionNames()[0]).toBe('sivir-mini');
        expect(screen.getByRole('group', { name: 'Favorites' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Favorite' }));
        expect(screen.getByTestId('favorites')).toHaveTextContent(/^$/);
        expect(screen.queryByRole('group', { name: 'Favorites' })).toBeNull();
    });

    it('changes effort without closing', async () => {
        const onEffortChange = vi.fn();
        await openSelector({ onEffortChange });

        await fireEvent.input(screen.getByRole('slider', { name: 'Effort' }), {
            target: { value: '1' }
        });
        expect(onEffortChange).toHaveBeenCalledExactlyOnceWith('medium');
        expect(screen.getByTestId('value')).toHaveTextContent('sivir-3.1');
        expect(search()).toBeInTheDocument();
    });

    it('uses the middle level when the chosen model lacks the current effort', async () => {
        const user = await openSelector();

        await user.click(screen.getByRole('option', { name: 'Sivir Mini' }));
        expect(screen.getByTestId('value')).toHaveTextContent('sivir-mini');
        expect(screen.getByTestId('effort')).toHaveTextContent('low');
    });

    it('renders only the parts that are composed', async () => {
        await openSelector({ listOnly: true });

        expect(screen.getAllByRole('option')).toHaveLength(4);
        expect(screen.queryByRole('slider')).toBeNull();
        expect(screen.queryByRole('group', { name: 'Filter by provider' })).toBeNull();
    });
});
