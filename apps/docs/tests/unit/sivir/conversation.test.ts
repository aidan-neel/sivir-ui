import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import ConversationFixture from '../../fixtures/ConversationFixture.svelte';

describe('Conversation', () => {
    it('exposes the transcript as a labelled polite log', () => {
        const { container } = render(ConversationFixture, {
            props: { label: 'Checkout incident conversation' }
        });
        const log = screen.getByRole('log', { name: 'Checkout incident conversation' });

        expect(log).toHaveAttribute('aria-live', 'polite');
        expect(log).toHaveAttribute('aria-relevant', 'additions text');
        expect(container.querySelector('[data-ui="conversation-transcript"]')).toContainElement(
            screen.getByText('Most recent response')
        );
    });

    it('renders the default empty-state title', () => {
        render(ConversationFixture, { props: { empty: true } });

        expect(screen.getByText('What are we working on?')).toBeInTheDocument();
    });

    it('makes the latest-message control reachable after following is paused', async () => {
        const { container } = render(ConversationFixture, { props: { follow: false } });
        const viewport = screen.getByRole('log');

        Object.defineProperties(viewport, {
            scrollHeight: { configurable: true, value: 1000 },
            clientHeight: { configurable: true, value: 200 }
        });
        viewport.scrollTop = 100;
        await fireEvent.wheel(viewport);
        await fireEvent.scroll(viewport);

        await waitFor(() => {
            const button = screen.getByRole('button', { name: 'Scroll to end' });
            expect(button).toBeEnabled();
            expect(button).not.toHaveAttribute('aria-hidden', 'true');
            expect(button).not.toHaveAttribute('tabindex', '-1');
        });
        expect(container.querySelector('[data-ui="conversation"]')).toHaveAttribute(
            'data-state',
            'paused'
        );
    });

    it('marks every prompt and previews the start of its reply', async () => {
        const { container } = render(ConversationFixture, {
            props: { prompts: ['Find the bug', 'Fix it'] }
        });
        const tick = await screen.findByRole('button', { name: 'Find the bug' });

        expect(screen.getByRole('button', { name: 'Fix it' })).toBeInTheDocument();
        await fireEvent.pointerEnter(tick);
        const preview = container.querySelector('[data-ui="conversation-rail-preview"]');
        expect(preview).toHaveTextContent('Find the bug');
        expect(preview).toHaveTextContent('Reply to Find the bug');
        expect(preview).not.toHaveTextContent('Hidden thought');
    });

    it('moves between prompts with the arrow keys and pauses following on a jump', async () => {
        const { container } = render(ConversationFixture, {
            props: { prompts: ['Find the bug', 'Fix it'] }
        });
        const first = await screen.findByRole('button', { name: 'Find the bug' });
        const second = screen.getByRole('button', { name: 'Fix it' });
        const scrollTo = vi.fn();

        screen.getByRole('log').scrollTo = scrollTo;
        first.focus();
        await fireEvent.keyDown(first, { key: 'ArrowDown' });
        expect(second).toHaveFocus();
        await fireEvent.click(first);
        expect(scrollTo).toHaveBeenCalledOnce();
        expect(first).toHaveAttribute('aria-current', 'true');
        expect(container.querySelector('[data-ui="conversation"]')).toHaveAttribute(
            'data-state',
            'paused'
        );
    });

    it('hides the rail until there are two prompts', async () => {
        const { container } = render(ConversationFixture, { props: { prompts: ['Find the bug'] } });

        await waitFor(() => {
            expect(container.querySelector('[data-ui="conversation-rail"]')).toHaveAttribute(
                'data-state',
                'hidden'
            );
        });
    });

    it('announces a reply that finishes while the reader is scrolled up', async () => {
        const prompts = ['Find the bug', 'Fix it'];
        const { rerender } = render(ConversationFixture, {
            props: { follow: false, prompts, replying: true }
        });
        const viewport = screen.getByRole('log');

        Object.defineProperties(viewport, {
            scrollHeight: { configurable: true, value: 1000 },
            clientHeight: { configurable: true, value: 200 }
        });
        viewport.scrollTop = 100;
        await fireEvent.wheel(viewport);
        await fireEvent.scroll(viewport);
        expect(await screen.findByRole('button', { name: 'Scroll to end' })).toBeEnabled();

        await rerender({ replying: false });
        expect(await screen.findByRole('button', { name: 'Sivir replied' })).toBeEnabled();
    });
});
