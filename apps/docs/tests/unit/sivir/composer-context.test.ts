import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    formatTokens,
    toSpans
} from '../../../../../packages/sivir/src/components/composer/tokens';
import ComposerVoiceContextFixture from '../../fixtures/ComposerVoiceContextFixture.svelte';

function edge() {
    return screen.getByRole('button', { name: /^Context,/ });
}

function pointer(node: EventTarget, type: string, clientX: number, clientY: number) {
    const event = new MouseEvent(type, { bubbles: true, clientX, clientY });

    Object.defineProperty(event, 'pointerType', { value: 'mouse' });

    return fireEvent(node as Element, event);
}

afterEach(() => {
    vi.useRealTimers();
});

describe('Composer.Context', () => {
    it('opens the breakdown from the ring and compacts', async () => {
        const user = userEvent.setup();
        const onCompact = vi.fn();

        render(ComposerVoiceContextFixture, { onCompact });
        await user.click(screen.getByRole('button', { name: 'Context, 40k of 100k used' }));

        expect(await screen.findByText('60k left')).toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Compact now' }));
        expect(onCompact).toHaveBeenCalledOnce();
    });

    it('opens the edge when the pointer rests, not when it passes over', async () => {
        vi.useFakeTimers();
        render(ComposerVoiceContextFixture, { variant: 'edge' });

        await pointer(edge(), 'pointermove', 100, 0);
        await vi.advanceTimersByTimeAsync(40);
        await fireEvent.pointerLeave(edge());
        await vi.advanceTimersByTimeAsync(400);
        expect(edge()).toHaveAttribute('aria-expanded', 'false');

        await pointer(edge(), 'pointermove', 100, 0);
        await vi.advanceTimersByTimeAsync(120);
        expect(edge()).toHaveAttribute('aria-expanded', 'true');
    });

    it('keeps the edge open near the row and closes it a moment after leaving', async () => {
        vi.useFakeTimers();
        render(ComposerVoiceContextFixture, { variant: 'edge' });
        await pointer(edge(), 'pointermove', 0, 0);
        await vi.advanceTimersByTimeAsync(120);

        await pointer(document, 'pointermove', 40, 40);
        await vi.advanceTimersByTimeAsync(2000);
        expect(edge()).toHaveAttribute('aria-expanded', 'true');

        await pointer(document, 'pointermove', 400, 400);
        await vi.advanceTimersByTimeAsync(300);
        await pointer(document, 'pointermove', 10, 10);
        await vi.advanceTimersByTimeAsync(2000);
        expect(edge()).toHaveAttribute('aria-expanded', 'true');

        await pointer(document, 'pointermove', 400, 400);
        await vi.advanceTimersByTimeAsync(600);
        expect(edge()).toHaveAttribute('aria-expanded', 'false');
    });

    it('stays open after a click until a press outside or Escape', async () => {
        const user = userEvent.setup();

        render(ComposerVoiceContextFixture, { variant: 'edge' });
        await user.click(edge());
        expect(edge()).toHaveAttribute('aria-expanded', 'true');
        await user.keyboard('{Escape}');
        expect(edge()).toHaveAttribute('aria-expanded', 'false');

        await user.click(edge());
        await user.pointer({ keys: '[MouseLeft]', target: document.body });
        expect(edge()).toHaveAttribute('aria-expanded', 'false');
    });

    it('keeps Compact focused but inactive while compacting', async () => {
        const user = userEvent.setup();
        const onCompact = vi.fn();
        const { rerender } = render(ComposerVoiceContextFixture, { variant: 'edge', onCompact });

        await user.click(edge());
        const compact = screen.getByRole('button', { name: 'Compact' });
        await user.click(compact);
        expect(onCompact).toHaveBeenCalledOnce();

        await rerender({ compacting: true });
        expect(compact).toHaveAttribute('aria-disabled', 'true');
        expect(compact).toHaveFocus();
        await fireEvent.click(compact);
        expect(onCompact).toHaveBeenCalledOnce();
    });

    it('shows what is left beside the settings when nearly full', async () => {
        render(ComposerVoiceContextFixture, {
            variant: 'edge',
            conversation: 74_000,
            onCompact: vi.fn()
        });

        await waitFor(() => {
            expect(screen.getByText('16k left')).toBeInTheDocument();
        });
        expect(screen.getByRole('button', { name: 'Branch' })).toBeInTheDocument();
    });

    it('formats token counts and lays segments along the limit', () => {
        expect([850, 76_400, 999_600, 1_050_000].map(formatTokens)).toEqual([
            '850',
            '76k',
            '1M',
            '1.1M'
        ]);
        expect(
            toSpans(
                [
                    { label: 'A', tokens: 50 },
                    { label: 'B', tokens: 80 }
                ],
                100
            ).map(({ start, end }) => {
                return [start, end];
            })
        ).toEqual([
            [0, 50],
            [50, 100]
        ]);
    });
});
