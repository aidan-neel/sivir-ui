import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
    createSampler,
    waveformCapacity
} from '../../../../../packages/sivir/src/components/composer/waveform';
import ComposerVoiceContextFixture from '../../fixtures/ComposerVoiceContextFixture.svelte';

function prompt() {
    return screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Prompt' });
}

describe('Composer.Voice', () => {
    it('renders no dictation controls while idle', () => {
        render(ComposerVoiceContextFixture);

        expect(screen.queryByRole('group', { name: 'Dictation' })).toBeNull();
        expect(prompt()).not.toHaveAttribute('readonly');
    });

    it('shows unsettled words after the value without changing the value', async () => {
        const { container, rerender } = render(ComposerVoiceContextFixture, {
            value: 'Add a',
            status: 'listening',
            interim: 'test'
        });

        expect(prompt()).toHaveAttribute('readonly');
        expect(prompt()).toHaveValue('Add a test');
        expect(container.querySelector('[data-ui=composer-interim]')).toHaveTextContent('test');
        expect(container.querySelector('[data-ui=composer-mentions]')?.textContent).toBe(
            'Add a test'
        );

        await rerender({ status: 'idle' });
        expect(prompt()).toHaveValue('Add a');
        expect(prompt()).not.toHaveAttribute('readonly');
    });

    it('finishes with Enter instead of submitting, and cancels with Escape', async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();
        const onFinish = vi.fn();
        const onCancel = vi.fn();

        render(ComposerVoiceContextFixture, {
            value: 'Add a test',
            status: 'listening',
            onSubmit,
            onFinish,
            onCancel
        });
        prompt().focus();

        await user.keyboard('{Enter}');
        expect(onFinish).toHaveBeenCalledOnce();
        expect(onSubmit).not.toHaveBeenCalled();

        await user.keyboard('{Escape}');
        expect(onCancel).toHaveBeenCalledOnce();
    });

    it('cannot finish before it listens', async () => {
        const user = userEvent.setup();
        const onFinish = vi.fn();

        render(ComposerVoiceContextFixture, { status: 'starting', onFinish });
        prompt().focus();
        await user.keyboard('{Enter}');

        expect(screen.getByRole('button', { name: 'Finish dictation' })).toBeDisabled();
        expect(onFinish).not.toHaveBeenCalled();
    });

    it('announces an error and offers to try again', async () => {
        const user = userEvent.setup();
        const onRetry = vi.fn();

        render(ComposerVoiceContextFixture, { status: 'error', onRetry });

        expect(prompt()).toHaveAttribute('placeholder', 'Microphone is blocked.');
        expect(screen.getAllByRole('status').map((node) => node.textContent)).toContain(
            'Microphone is blocked.'
        );
        await user.click(screen.getByRole('button', { name: 'Try again' }));
        expect(onRetry).toHaveBeenCalledOnce();
    });

    it('keeps only as many samples as fit', () => {
        const sampler = createSampler();
        const capacity = waveformCapacity(80);

        sampler.hear(0.5);
        for (let index = 0; index < 400; index += 1) {
            sampler.advance(100, 0.5, capacity);
        }

        expect(sampler.samples.length).toBeGreaterThan(0);
        expect(sampler.samples.length).toBeLessThanOrEqual(capacity + 1);
        sampler.reset();
        expect(sampler.samples).toHaveLength(0);
    });
});
