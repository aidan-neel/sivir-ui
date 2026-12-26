import { describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ComponentPreviewFixture from '../../fixtures/ComponentPreviewFixture.svelte';

const dialog = page.getByRole('dialog', { name: 'Full screen preview' });
const opener = page.getByRole('button', { name: 'Open preview full screen' });
const closer = page.getByRole('button', { name: 'Close full screen preview' });

function morphing() {
    return document.getAnimations().some((animation) => {
        const { effect } = animation;

        return (
            effect instanceof KeyframeEffect &&
            effect.pseudoElement?.startsWith('::view-transition') === true
        );
    });
}

async function settled() {
    await expect.poll(morphing).toBe(false);
}

describe('ComponentPreview full screen', () => {
    it('covers the screen, blocks the page behind, and returns focus on close', async () => {
        render(ComponentPreviewFixture);
        const outside = page.getByRole('button', { name: 'Outside' }).element();

        await opener.click();
        await settled();
        await expect.element(closer).toHaveFocus();
        await expect.poll(() => outside.closest('[inert]') !== null).toBe(true);
        expect(dialog.element().getBoundingClientRect().width).toBe(window.innerWidth);

        await closer.click();
        await expect.element(dialog).not.toBeInTheDocument();
        await expect.element(opener).toHaveFocus();
        await expect.poll(() => outside.closest('[inert]')).toBeNull();
    });

    it('closes when Escape is pressed while it is still opening', async () => {
        render(ComponentPreviewFixture, { fill: true });

        await opener.click();
        await expect.element(dialog).toBeInTheDocument();
        await userEvent.keyboard('{Escape}');

        await expect.element(dialog).not.toBeInTheDocument();
        await expect.element(opener).toHaveFocus();
    });

    it('leaves no transition names behind', async () => {
        const { container } = render(ComponentPreviewFixture);

        await opener.click();
        await settled();
        await closer.click();
        await expect.element(dialog).not.toBeInTheDocument();
        await expect
            .poll(() => container.querySelector('[style*="view-transition-name"]'))
            .toBeNull();
    });
});
