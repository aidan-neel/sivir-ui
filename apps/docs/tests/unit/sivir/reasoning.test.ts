import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import ReasoningFixture from '../../fixtures/ReasoningFixture.svelte';

describe('Reasoning', () => {
    it('shows the name and the current thought without opening the trace', () => {
        render(ReasoningFixture, {
            props: { streaming: true, name: 'Ada', status: 'Reading the cart', duration: 4 }
        });

        const trigger = screen.getByRole('button', { name: /Ada\s*Reading the cart/ });
        expect(trigger).toHaveAttribute('aria-expanded', 'false');
        expect(screen.getByText('4s')).toBeInTheDocument();
        expect(screen.queryByText('Codes cannot stack at checkout.')).not.toBeInTheDocument();
    });

    it('stays closed when thinking starts and ends', async () => {
        const onOpenChange = vi.fn();
        const { rerender } = render(ReasoningFixture, { props: { onOpenChange, duration: 12 } });

        await rerender({ streaming: true });
        await rerender({ streaming: false });

        expect(onOpenChange).not.toHaveBeenCalled();
        expect(screen.getByRole('button', { name: /Thought for 12s/ })).toHaveAttribute(
            'aria-expanded',
            'false'
        );
        expect(screen.queryByText('12s')).not.toBeInTheDocument();
    });

    it('opens the trace from the trigger', async () => {
        render(ReasoningFixture, { props: { duration: 75 } });

        await userEvent.setup().click(screen.getByRole('button', { name: /Thought for 1m 15s/ }));

        expect(screen.getByRole('button')).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByText('Codes cannot stack at checkout.')).toBeInTheDocument();
    });

    it('says when it was stopped and offers the action outside the trigger', async () => {
        const onRetry = vi.fn();
        const { rerender } = render(ReasoningFixture, {
            props: { stopped: true, duration: 6, onRetry }
        });

        expect(screen.getByRole('button', { name: /Stopped after 6s/ })).toBeInTheDocument();
        await userEvent.setup().click(screen.getByRole('button', { name: 'Try again' }));
        expect(onRetry).toHaveBeenCalledOnce();

        await rerender({ streaming: true });
        expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
    });
});
