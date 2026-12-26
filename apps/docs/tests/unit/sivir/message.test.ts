import { fireEvent, render, screen, within } from '@testing-library/svelte';
import { describe, expect, it, vi } from 'vitest';
import MessageEditorFixture from '../../fixtures/MessageEditorFixture.svelte';
import MessageFixture from '../../fixtures/MessageFixture.svelte';

describe('Message', () => {
    it.each(['assistant', 'user', 'system'] as const)(
        'identifies %s messages and their content',
        (from) => {
            const { container } = render(MessageFixture, { props: { from } });
            const message = container.querySelector('[data-ui="message"]');
            const content = container.querySelector('[data-ui="message-content"]');

            expect(message).toHaveAttribute('data-from', from);
            expect(content).toHaveAttribute('data-from', from);
            expect(content).toHaveTextContent('Deployment analysis complete.');
        }
    );

    it('signs a reply with its author, time and an accessible actions toolbar', () => {
        render(MessageFixture);

        expect(screen.getByText('Sivir')).toBeInTheDocument();
        expect(screen.getByText('14:32').tagName).toBe('TIME');
        const toolbar = screen.getByRole('toolbar', { name: 'Response actions' });
        expect(within(toolbar).getByRole('button', { name: 'Copy response' })).toBeInTheDocument();
    });

    it('marks streaming messages busy and exposes an error cue for failures', () => {
        const streaming = render(MessageFixture, { props: { status: 'streaming' } });
        expect(streaming.container.querySelector('[data-ui="message"]')).toHaveAttribute(
            'aria-busy',
            'true'
        );
        expect(screen.getByText('Writing')).toBeInTheDocument();
        expect(screen.queryByText('14:32')).not.toBeInTheDocument();
        streaming.unmount();

        const failed = render(MessageFixture, { props: { status: 'error' } });
        expect(failed.container.querySelector('[data-ui="message"]')).toHaveAttribute(
            'aria-busy',
            'false'
        );
        expect(screen.getByText('Stopped early')).toBeInTheDocument();
    });

    it('keeps only the actions on a reply that is not the latest', () => {
        const { container } = render(MessageFixture, { props: { latest: false } });

        expect(container.querySelector('[data-ui="message-byline"]')).toHaveClass('hidden');
        expect(screen.getByRole('toolbar', { name: 'Response actions' })).toBeInTheDocument();
    });

    it('sends an edited message with Enter and leaves with Escape', async () => {
        const onSubmit = vi.fn();
        const onCancel = vi.fn();
        render(MessageEditorFixture, { props: { value: 'Run the tests', onSubmit, onCancel } });
        const field = screen.getByRole('textbox', { name: 'Edit message' });

        expect(field).toHaveFocus();
        await fireEvent.keyDown(field, { key: 'Enter', shiftKey: true });
        expect(onSubmit).not.toHaveBeenCalled();
        await fireEvent.input(field, { target: { value: '  Run every test  ' } });
        await fireEvent.keyDown(field, { key: 'Enter' });
        expect(onSubmit).toHaveBeenCalledWith('Run every test');
        await fireEvent.keyDown(field, { key: 'Escape' });
        expect(onCancel).toHaveBeenCalledOnce();
    });

    it('does not send an empty edit', async () => {
        const onSubmit = vi.fn();
        render(MessageEditorFixture, { props: { value: '  ', onSubmit } });

        expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
        await fireEvent.keyDown(screen.getByRole('textbox'), { key: 'Enter' });
        expect(onSubmit).not.toHaveBeenCalled();
    });
});
