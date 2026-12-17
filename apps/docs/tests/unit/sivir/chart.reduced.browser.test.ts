import { tick } from 'svelte';
import { expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import ChartBrowser from '../../fixtures/chart-browser.svelte';

function frame() {
    return new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
            resolve();
        });
    });
}

async function frames(count: number) {
    for (let index = 0; index < count; index++) {
        await frame();
    }

    await tick();
}

it('snaps chart inspection and data updates without lingering animation frames', async () => {
    render(ChartBrowser, { scenario: 'reduced' });
    await document.fonts.ready;
    await frames(2);

    const canvas = document.querySelector<HTMLElement>('[data-testid="reduced-canvas"]');

    expect(canvas).not.toBeNull();

    if (!canvas) {
        return;
    }

    expect(canvas.getAttribute('data-reduced')).toBe('true');
    expect(window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);

    const plot = canvas.firstElementChild as HTMLElement;
    const rect = plot.getBoundingClientRect();
    const x = rect.left + (2 / 5) * rect.width;
    const y = rect.top + rect.height / 2;

    canvas.dispatchEvent(
        new PointerEvent('pointermove', {
            bubbles: true,
            cancelable: true,
            pointerId: 1,
            pointerType: 'mouse',
            isPrimary: true,
            button: 0,
            buttons: 1,
            clientX: x,
            clientY: y
        })
    );
    await frames(2);

    const crosshair = canvas.querySelector<HTMLElement>('[data-ui="chart-crosshair"]');
    const tooltip = canvas.querySelector<HTMLElement>('[data-ui="chart-tooltip"]');
    const linePath = () =>
        canvas.querySelector<SVGPathElement>('[data-ui="chart-line"] path[data-series="revenue"]');

    expect(crosshair?.dataset.visible).toBe('true');
    expect(tooltip?.dataset.visible).toBe('true');

    const transform = crosshair?.style.transform ?? '';
    const beforePath = linePath()?.getAttribute('d');

    expect(transform).toContain('translate3d');
    expect(crosshair?.getAnimations()).toHaveLength(0);
    expect(tooltip?.getAnimations()).toHaveLength(0);

    const update = document.querySelector<HTMLButtonElement>('[data-testid="reduced-update"]');

    update?.click();
    await tick();
    await frames(2);

    const afterPath = linePath()?.getAttribute('d');

    expect(afterPath).not.toBe(beforePath);

    const settledTransform = crosshair?.style.transform;

    await frames(3);

    expect(crosshair?.style.transform).toBe(settledTransform);
    expect(canvas.getAttribute('data-reduced')).toBe('true');

    const running = [...canvas.querySelectorAll('*')]
        .flatMap((element) => {
            return element.getAnimations();
        })
        .filter((animation) => {
            return animation.playState === 'running';
        });

    expect(running).toHaveLength(0);
});
