import { fireEvent, render } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import ToolFixture from '../../fixtures/ToolFixture.svelte';

function label(call: HTMLElement) {
    return call.querySelector('[data-ui="tool-call-label"]');
}

describe('Tool', () => {
    it('lists the calls as named steps', () => {
        const { getByRole, getAllByRole } = render(ToolFixture);

        expect(getByRole('list', { name: 'Steps' })).toBeInTheDocument();
        expect(getAllByRole('button').map((call) => call.textContent)).toEqual([
            expect.stringMatching(/Ran\s*vercel inspect/),
            expect.stringMatching(/Read\s*vercel\.json/)
        ]);
    });

    it('keeps a finished call as an icon until it is selected', async () => {
        const onValueChange = vi.fn();
        const { getByRole } = render(ToolFixture, { props: { onValueChange } });
        const call = getByRole('button', { name: /vercel inspect/ });

        expect(label(call)).toHaveAttribute('data-open', 'false');
        expect(call).toHaveAttribute('aria-expanded', 'false');

        await fireEvent.click(call);
        expect(label(call)).toHaveAttribute('data-open', 'true');
        expect(call).toHaveAttribute('aria-expanded', 'true');
        expect(onValueChange).toHaveBeenLastCalledWith('inspect');

        await fireEvent.click(call);
        expect(label(call)).toHaveAttribute('data-open', 'false');
        expect(onValueChange).toHaveBeenLastCalledWith(undefined);
    });

    it('selects one call at a time', async () => {
        const { getByRole } = render(ToolFixture, { props: { value: 'inspect' } });
        const first = getByRole('button', { name: /vercel inspect/ });
        const second = getByRole('button', { name: /vercel\.json/ });

        expect(first).toHaveAttribute('aria-expanded', 'true');

        await fireEvent.click(second);
        expect(first).toHaveAttribute('aria-expanded', 'false');
        expect(second).toHaveAttribute('aria-expanded', 'true');
    });

    it.each([
        ['running', /vercel inspect/],
        ['approval', /vercel inspect\s*, needs approval/],
        ['error', /vercel inspect\s*, failed/]
    ] as const)('spells out a call that is in the %s state', (callState, name) => {
        const { getByRole } = render(ToolFixture, { props: { callState } });
        const call = getByRole('button', { name });

        expect(label(call)).toHaveAttribute('data-open', 'true');
        expect(call).toHaveAttribute('aria-disabled', 'true');
        expect(call).not.toHaveAttribute('aria-expanded');
    });

    it('opens the detail of the selected call and keeps it mounted', async () => {
        const { container, getByRole } = render(ToolFixture, {
            props: { withDetail: true, callState: 'error' }
        });
        const call = getByRole('button', { name: /vercel inspect/ });
        const detail = container.querySelector('[data-ui="tool-detail"]');

        expect(call).toHaveAttribute('aria-controls', detail?.id);
        expect(detail).toHaveAttribute('inert');
        expect(container.querySelector('[data-ui="tool-output"]')).not.toBeInTheDocument();

        await fireEvent.click(call);
        expect(detail).not.toHaveAttribute('inert');
        expect(container.querySelector('[data-ui="tool-output"]')).toHaveTextContent('Ready');

        await fireEvent.click(call);
        expect(detail).toHaveAttribute('inert');
        expect(container.querySelector('[data-ui="tool-output"]')).toBeInTheDocument();
    });

    it('shows a count only for repeated calls', async () => {
        const { container, rerender } = render(ToolFixture, { props: { count: 1 } });

        expect(container.querySelector('[data-ui="tool-call-count"]')).not.toBeInTheDocument();

        await rerender({ count: 3 });
        expect(container.querySelector('[data-ui="tool-call-count"]')).toHaveTextContent('3');
    });

    it('shows how long the run took, once it reaches a second', async () => {
        const { container, rerender } = render(ToolFixture, { props: { duration: 72 } });

        expect(container.querySelector('[data-ui="tool-time"]')).toHaveTextContent(
            'Worked for 1m 12s'
        );

        await rerender({ duration: 0 });
        expect(container.querySelector('[data-ui="tool-time"]')).not.toBeInTheDocument();
    });
});
