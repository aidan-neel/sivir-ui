import {
    Agent,
    type AgentCall,
    type AgentProps,
    type AgentStatus
} from '@sivir-ui/svelte/blocks/agent';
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
    title: 'Optimize Interaction to Next Paint',
    quotes: ['Do as little work as possible in them.']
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
            name: 'Ada',
            status: 'complete',
            ...props
        }
    });
}

function reasoningTrigger(container: HTMLElement) {
    return container.querySelector('[data-ui="reasoning-trigger"]');
}

function signature(container: HTMLElement) {
    return container.querySelector('[data-ui="message-signature"]');
}

describe('Thread block', () => {
    it('names what the model is doing from its steps', async () => {
        const { container, rerender } = renderThread({
            status: 'thinking'
        });

        expect(reasoningTrigger(container)).toHaveTextContent('Thinking');

        await rerender({
            steps: [search([], 'active')]
        });
        expect(reasoningTrigger(container)).toHaveTextContent('Searching the web');
        expect(container).toHaveTextContent('Searching for “inp”');

        await rerender({
            steps: [search([source], 'active')]
        });
        expect(reasoningTrigger(container)).toHaveTextContent('Reading 1 source');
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
        expect(container.querySelector('[data-ui="source-claim"]')?.textContent).toBe(
            'It measures responsiveness'
        );
        expect(reasoningTrigger(container)).toHaveTextContent('Thought for 9s');
        expect(signature(container)).toHaveTextContent('Ada');
    });

    it('holds each part back until the text before it has appeared', async () => {
        const { container, rerender } = renderThread({
            status: 'answering',
            answer: [[{ text: 'First' }]]
        });
        const answer = [[{ text: 'First.', sources: [source] }], [{ text: 'Second.' }]];

        await rerender({ answer });
        expect(container).not.toHaveTextContent('Second.');
        expect(container.querySelector('[data-ui="source-icon"]')).toBeNull();

        await rerender({ status: 'complete' });
        await waitFor(() => {
            expect(container).toHaveTextContent(/First\. Second\./);
        });
        expect(container.querySelector('[data-ui="source-icon"]')).toBeInTheDocument();
    });

    it('signs the reply once the answer starts', async () => {
        const { container, rerender } = renderThread({
            status: 'thinking'
        });

        expect(signature(container)).toBeNull();

        await rerender({
            status: 'answering',
            answer: [[{ text: 'It' }]]
        });
        expect(signature(container)).toHaveTextContent('Writing');
    });

    it('keeps partial work after an error and offers a retry', async () => {
        const onRetry = vi.fn();
        const { container, getByRole, queryByRole, rerender } = renderThread({
            status: 'error',
            steps: [search([], 'active')],
            answer: [[{ text: 'It measures' }]]
        });

        expect(getByRole('alert')).toHaveTextContent('The answer stopped early.');
        expect(signature(container)).toHaveTextContent('Stopped early');
        expect(reasoningTrigger(container)).toHaveTextContent('Thought for a moment');
        expect(container).toHaveTextContent('It measures');
        expect(queryByRole('button', { name: 'Try again' })).toBeNull();

        await rerender({ onRetry, errorMessage: 'The search tool timed out.' });
        expect(getByRole('alert')).toHaveTextContent('The search tool timed out.');
        await fireEvent.click(getByRole('button', { name: 'Try again' }));
        expect(onRetry).toHaveBeenCalledOnce();

        await rerender({ answer: [] });
        await waitFor(() => {
            expect(reasoningTrigger(container)).toHaveTextContent('Stopped');
        });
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
            name: 'Ada',
            status: 'complete',
            ...props
        }
    });
}

describe('Agent block', () => {
    it('names each call in the tense of its state', async () => {
        const { getByRole, rerender } = renderAgent({
            status: 'working',
            calls: [call({ status: 'running' })]
        });

        expect(getByRole('button', { name: /^Reading src/ })).toBeInTheDocument();

        await rerender({ status: 'error' });
        expect(getByRole('button', { name: /^Read src.*failed$/ })).toBeInTheDocument();
    });

    it('follows the newest failure or diff until the reader selects a call', async () => {
        const failed = call({ id: 'test', kind: 'run', status: 'error', output: '1 fail' });
        const edited = call({
            id: 'edit',
            kind: 'edit',
            diff: [{ type: 'add', newLineNumber: 1, content: 'const limit = 5;' }]
        });
        const passed = call({ id: 'again', kind: 'run', target: 'bun test', output: '3 pass' });
        const { container, getByRole, rerender } = renderAgent({
            status: 'working',
            calls: [failed]
        });
        const openDetail = () => {
            return container.querySelector('[data-ui="tool-detail"][data-state="open"]');
        };

        expect(openDetail()).toHaveTextContent('1 fail');

        await rerender({ calls: [failed, edited, passed] });
        expect(openDetail()).toHaveTextContent('const limit = 5;');

        await fireEvent.click(getByRole('button', { name: 'Ran bun test' }));
        expect(openDetail()).toHaveTextContent('3 pass');

        await rerender({
            status: 'complete',
            calls: [failed, edited, passed, call({ ...edited, id: 'edit-again' })]
        });
        expect(openDetail()).toHaveTextContent('3 pass');
    });

    it('closes the last detail when the report starts', async () => {
        const { container, rerender } = renderAgent({
            status: 'working',
            calls: [call({ kind: 'run', status: 'error', output: '1 fail' })]
        });

        await rerender({ status: 'answering' });
        expect(container.querySelector('[data-ui="tool-detail"][data-state="open"]')).toBeNull();
    });

    it('folds the plan once and leaves it alone after that', async () => {
        const { container, rerender } = renderAgent({
            status: 'thinking',
            thought: 'Check the window.'
        });
        const plan = reasoningTrigger(container) as HTMLButtonElement;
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
        expect(queryByRole('alert')).toHaveTextContent('The run stopped early.');

        await rerender({ status: 'complete' });
        expect(queryByRole('region', { name: '1 file changed' })).toBeInTheDocument();
        expect(container).toHaveTextContent('Fixed.');
    });
});
