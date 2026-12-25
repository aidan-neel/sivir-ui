import {
    Agent,
    type AgentCall,
    type AgentProps,
    type AgentStatus
} from '@sivir-ui/svelte/blocks/agent';
import { liveStatus, runSummary } from '@sivir-ui/svelte/blocks/agent/labels';
import {
    Thread,
    type ThreadProps,
    type ThreadSource,
    type ThreadStep
} from '@sivir-ui/svelte/blocks/thread';
import { fireEvent, render, waitFor } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';

const source: ThreadSource = {
    href: 'https://web.dev/articles/optimize-inp',
    domain: 'web.dev',
    title: 'Optimize Interaction to Next Paint'
};

function search(sources: ThreadSource[], status: ThreadStep['status']): ThreadStep {
    return {
        id: 'search',
        kind: 'search',
        query: 'inp',
        sources,
        status
    };
}

function renderThread(props: Partial<ThreadProps>) {
    return render(Thread, {
        props: {
            question: 'What is INP?',
            status: 'complete',
            ...props
        }
    });
}

function trigger(container: HTMLElement, name: 'reasoning' | 'tool') {
    return container.querySelector(`[data-ui="${name}-trigger"]`);
}

describe('Thread block', () => {
    it('names what the model is doing from its steps', async () => {
        const { container, rerender } = renderThread({
            status: 'thinking'
        });

        expect(trigger(container, 'reasoning')).toHaveTextContent('Thinking');

        await rerender({
            steps: [search([], 'active')]
        });
        expect(trigger(container, 'reasoning')).toHaveTextContent('Searching the web');
        expect(container).toHaveTextContent('Searching for “inp”');

        await rerender({
            steps: [search([source], 'active')]
        });
        expect(trigger(container, 'reasoning')).toHaveTextContent('Reading 1 source');
        expect(container).toHaveTextContent('Reading web.dev');

        await rerender({
            steps: [search([], 'complete')]
        });
        await waitFor(() => {
            expect(container).toHaveTextContent('No results for “inp”');
        });
    });

    it('shows a restored answer straight away with its citations and thinking time', () => {
        const { container } = renderThread({
            steps: [search([source], 'complete')],
            answer: [[{ text: 'It measures responsiveness.', sources: [source] }]],
            duration: 9
        });

        expect(container).toHaveTextContent('It measures responsiveness.');
        expect(container.querySelector('[data-ui="response-stream"]')).toBeNull();
        expect(container.querySelector(`a[href="${source.href}"]`)).toHaveTextContent('web.dev');
        expect(trigger(container, 'reasoning')).toHaveTextContent('Worked for 9s');
    });

    it('holds each part back until the text before it has appeared', async () => {
        const { container, rerender } = renderThread({
            status: 'answering',
            answer: [[{ text: 'First' }]]
        });
        const answer = [[{ text: 'First.', sources: [source] }], [{ text: 'Second.' }]];

        expect(container.querySelector(`a[href="${source.href}"]`)).toBeNull();

        await rerender({ answer });
        expect(container).not.toHaveTextContent('Second.');

        await rerender({ status: 'complete' });
        await waitFor(() => {
            expect(container).toHaveTextContent(/First\. .*web\.dev.* Second\./);
        });
    });

    it('keeps partial work after an error and offers a retry', async () => {
        const onRetry = vi.fn();
        const { container, getByRole, queryByRole, rerender } = renderThread({
            status: 'error',
            steps: [search([], 'active')],
            answer: [[{ text: 'It measures' }]]
        });

        expect(getByRole('alert')).toHaveTextContent("Couldn't finish this answer.");
        expect(container).toHaveTextContent('It measures');
        expect(queryByRole('button', { name: 'Try again' })).toBeNull();

        await rerender({ onRetry });
        await fireEvent.click(getByRole('button', { name: 'Try again' }));
        expect(onRetry).toHaveBeenCalledOnce();
    });
});

function call(overrides: Partial<AgentCall>): AgentCall {
    return {
        id: 'call',
        kind: 'read',
        target: 'src/lib/rate-limit.ts',
        status: 'complete',
        ...overrides
    };
}

function renderAgent(props: Partial<AgentProps>) {
    return render(Agent, {
        props: {
            request: 'Fix the limiter',
            status: 'complete',
            ...props
        }
    });
}

describe('Agent block', () => {
    it('derives its live label and summary from the calls', () => {
        expect(liveStatus([call({ status: 'running' })])).toBe('Reading rate-limit.ts');
        expect(liveStatus([call({})])).toBe('Working');
        expect(runSummary([call({ kind: 'search' })])).toBe('Searched the code');
        expect(
            runSummary([
                call({}),
                call({ target: 'src/lib/rate-limit.test.ts' }),
                call({ kind: 'edit' }),
                call({ kind: 'edit' }),
                call({ kind: 'run', target: 'bun test' })
            ])
        ).toBe('Read 2 files, edited 1 file, ran 1 command');
    });

    it('opens a failed call when it returns and leaves a passing one closed', async () => {
        const { container, rerender } = renderAgent({
            status: 'working',
            calls: [call({ kind: 'run', target: 'bun test', status: 'running' })]
        });

        expect(container.querySelector('[data-ui="tool-call"] button')).toBeNull();

        await rerender({
            calls: [
                call({ kind: 'run', target: 'bun test', status: 'error', output: '1 fail' }),
                call({ id: 'again', kind: 'run', target: 'bun test', output: '3 pass' })
            ]
        });

        const rows = [...container.querySelectorAll('[data-ui="tool-call"] button')];
        expect(rows.map((row) => row.getAttribute('aria-expanded'))).toEqual(['true', 'false']);
    });

    it('folds the plan once and leaves it alone after that', async () => {
        const { container, rerender } = renderAgent({
            status: 'thinking',
            thought: 'Check the window.'
        });
        const plan = trigger(container, 'reasoning') as HTMLButtonElement;
        const move = async (status: AgentStatus) => {
            await rerender({ status });
        };

        expect(plan).toHaveAttribute('aria-expanded', 'true');
        await move('working');
        expect(plan).toHaveAttribute('aria-expanded', 'false');

        await fireEvent.click(plan);
        await move('answering');
        expect(plan).toHaveAttribute('aria-expanded', 'true');
    });

    it('lists changed files only when the run completes', async () => {
        const changedFiles = [{ file: 'src/lib/rate-limit.ts', additions: 2, deletions: 2 }];
        const { container, queryByRole, rerender } = renderAgent({
            status: 'error',
            answer: ['Fixed.'],
            changedFiles
        });

        expect(queryByRole('region', { name: '1 file changed' })).toBeNull();
        expect(queryByRole('alert')).toHaveTextContent('The run stopped before it finished.');

        await rerender({ status: 'complete' });
        expect(queryByRole('region', { name: '1 file changed' })).toBeInTheDocument();
        expect(container).toHaveTextContent('Fixed.');
    });
});
