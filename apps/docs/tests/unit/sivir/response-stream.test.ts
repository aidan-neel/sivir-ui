import ResponseStream from '@sivir-ui/svelte/components/response-stream/response-stream.svelte';
import { render, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';

async function* chunks() {
    yield 'First ';
    yield 'chunk';
}

describe('ResponseStream', () => {
    it('renders a complete string in full', async () => {
        const { container } = render(ResponseStream, {
            props: {
                textStream: 'First chunk',
                characterChunkSize: 20
            }
        });

        await waitFor(() => expect(container).toHaveTextContent('First chunk'));
    });

    it('renders live chunks as they arrive', async () => {
        const { container } = render(ResponseStream, {
            props: { textStream: chunks(), speed: 1 }
        });

        await waitFor(() => expect(container).toHaveTextContent('First chunk'));
    });

    it('renders text in the body weight', async () => {
        const { container } = render(ResponseStream, {
            props: {
                textStream: 'First chunk',
                characterChunkSize: 20
            }
        });

        await waitFor(() => expect(container).toHaveTextContent('First chunk'));
        expect(container.querySelector('[data-ui="response-stream"]')?.className).toContain(
            'font-[var(--font-weight-body)]'
        );
    });

    it('reveals whole words and fades the newest ones', async () => {
        const text = 'Codes cannot stack so the larger discount wins';
        const words = text.split(' ');
        const { container } = render(ResponseStream, {
            props: { textStream: text, speed: 10 }
        });
        const stream = container.querySelector<HTMLElement>('[data-ui="response-stream"]');

        await waitFor(() => expect(stream?.textContent).toContain('stack'));

        const shown = stream?.textContent?.trim().split(' ') ?? [];

        expect(shown).toEqual(words.slice(0, shown.length));
        expect(stream?.querySelectorAll('.sivir-response-stream-fresh').length).toBeGreaterThan(1);
    });

    it('completes once, as soon as the last word appears', async () => {
        const onComplete = vi.fn();
        const { container } = render(ResponseStream, {
            props: { textStream: 'All done', speed: 100, onComplete }
        });

        await waitFor(() => expect(onComplete).toHaveBeenCalledTimes(1));
        expect(container.querySelector('.sivir-response-stream-fresh')).not.toBeNull();

        await waitFor(() => {
            expect(container.querySelector('.sivir-response-stream-fresh')).toBeNull();
        });
        expect(container).toHaveTextContent('All done');
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('renders streamed text as plain text without animation support', async () => {
        const { container } = render(ResponseStream, {
            props: {
                textStream: 'First chunk',
                characterChunkSize: 20
            }
        });

        await waitFor(() => expect(container).toHaveTextContent('First chunk'));
        expect(container.querySelector('scritto-text')).not.toBeInTheDocument();
    });

    it('shows a waiting caret until the first live chunk arrives', async () => {
        let release!: () => void;
        const gate = new Promise<void>((resolve) => {
            release = resolve;
        });

        async function* delayed() {
            await gate;
            yield 'Hello';
        }

        const { container } = render(ResponseStream, {
            props: { textStream: delayed() }
        });

        await waitFor(() => {
            expect(container.querySelector('[data-ui="response-stream"]')).toHaveAttribute(
                'data-state',
                'waiting'
            );
        });
        expect(container.querySelector('[data-ui="response-stream-caret"]')).not.toBeNull();

        release();

        await waitFor(() => expect(container).toHaveTextContent('Hello'));
        expect(container.querySelector('[data-ui="response-stream-caret"]')).toBeNull();
        expect(container.querySelector('[data-ui="response-stream"]')).not.toHaveAttribute(
            'data-state',
            'waiting'
        );
    });
});
