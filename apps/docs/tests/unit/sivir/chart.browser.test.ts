import { tick } from 'svelte';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-svelte';
import ChartBrowser from '../../fixtures/chart-browser.svelte';

function frame() {
    return new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
            resolve();
        });
    });
}

async function settle(frames = 3, ms = 120) {
    for (let index = 0; index < frames; index++) {
        await frame();
    }

    await new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
    await tick();
}

function hover(selector: string) {
    return document.querySelector<HTMLElement>(selector) as HTMLElement;
}

function canvasOf(testId: string) {
    return hover(`[data-testid="${testId}"]`);
}

function plotRect(canvas: HTMLElement) {
    return (canvas.firstElementChild as HTMLElement).getBoundingClientRect();
}

function pointAt(rect: DOMRect, index: number, count: number) {
    return {
        x: rect.left + (index / (count - 1)) * rect.width,
        y: rect.top + rect.height / 2
    };
}

function sendPointer(
    target: Element,
    type: string,
    x: number,
    y: number,
    options: { button?: number; bubbles?: boolean } = {}
) {
    target.dispatchEvent(
        new PointerEvent(type, {
            bubbles: options.bubbles ?? true,
            cancelable: true,
            pointerId: 1,
            pointerType: 'mouse',
            isPrimary: true,
            button: options.button ?? 0,
            buttons: type === 'pointerup' || type === 'pointerleave' ? 0 : 1,
            clientX: x,
            clientY: y
        })
    );
}

describe('Chart pointer inspection', () => {
    it('sweeps the crosshair, markers, tooltip, and readout across a line and area chart', async () => {
        render(ChartBrowser, { scenario: 'line' });
        await settle(2, 40);

        const canvas = canvasOf('line-canvas');
        const rect = plotRect(canvas);
        const readout = hover('[data-testid="line-readout"]');
        const firstPoint = pointAt(rect, 1, 6);

        sendPointer(canvas, 'pointermove', firstPoint.x, firstPoint.y);
        await settle(3, 160);

        const crosshair = hover('[data-testid="line-canvas"] [data-ui="chart-crosshair"]');
        const markers = [...canvas.querySelectorAll<HTMLElement>('[data-ui="chart-marker"]')];
        const tooltip = hover('[data-testid="line-canvas"] [data-ui="chart-tooltip"]');

        expect(crosshair.dataset.visible).toBe('true');
        expect(markers.length).toBeGreaterThan(0);

        for (const marker of markers) {
            expect(marker.dataset.visible).toBe('true');
        }

        expect(tooltip.dataset.visible).toBe('true');
        expect(tooltip.getAttribute('popover')).toBe('manual');
        expect(tooltip.className).toContain('pointer-events-none');
        expect(getComputedStyle(tooltip).pointerEvents).toBe('none');
        expect(tooltip.textContent).toContain('Feb');

        const firstReadout = readout.textContent;
        const nextPoint = pointAt(rect, 4, 6);

        sendPointer(canvas, 'pointermove', nextPoint.x, nextPoint.y);
        await settle(3, 160);

        expect(tooltip.textContent).toContain('May');
        expect(readout.textContent).not.toBe(firstReadout);
        expect(crosshair.dataset.visible).toBe('true');

        for (const marker of markers) {
            expect(marker.dataset.visible).toBe('true');
        }
    });

    it('flips the tooltip side near the right edge without overflowing the viewport', async () => {
        render(ChartBrowser, { scenario: 'line' });
        await settle(2, 40);

        const canvas = canvasOf('line-canvas');
        const rect = plotRect(canvas);
        const tooltip = hover('[data-testid="line-canvas"] [data-ui="chart-tooltip"]');

        const leftPoint = pointAt(rect, 0, 6);

        sendPointer(canvas, 'pointermove', leftPoint.x + 1, leftPoint.y);
        await settle(3, 180);

        const leftTip = tooltip.getBoundingClientRect();

        expect(leftTip.left).toBeGreaterThanOrEqual(0);
        expect(leftTip.left).toBeGreaterThan(leftPoint.x);
        expect(leftTip.right).toBeLessThanOrEqual(window.innerWidth);

        const rightX = rect.right - 1;
        const rightY = rect.top + rect.height / 2;

        sendPointer(canvas, 'pointermove', rightX, rightY);
        await settle(4, 220);

        const rightTip = tooltip.getBoundingClientRect();

        expect(rightTip.left).toBeGreaterThanOrEqual(0);
        expect(rightTip.right).toBeLessThanOrEqual(window.innerWidth);
        expect(rightTip.right).toBeLessThan(rightX);
    });

    it('fades the tooltip out and hides marks when the pointer leaves', async () => {
        render(ChartBrowser, { scenario: 'line' });
        await settle(2, 40);

        const canvas = canvasOf('line-canvas');
        const rect = plotRect(canvas);
        const point = pointAt(rect, 2, 6);

        sendPointer(canvas, 'pointermove', point.x, point.y);
        await settle(3, 140);

        const tooltip = hover('[data-testid="line-canvas"] [data-ui="chart-tooltip"]');
        const crosshair = hover('[data-testid="line-canvas"] [data-ui="chart-crosshair"]');

        expect(tooltip.dataset.visible).toBe('true');
        expect(crosshair.dataset.visible).toBe('true');

        sendPointer(canvas, 'pointerleave', point.x, point.y, { bubbles: false });
        await settle(4, 220);

        expect(tooltip.dataset.visible).not.toBe('true');
        expect(crosshair.dataset.visible).not.toBe('true');

        for (const marker of canvas.querySelectorAll<HTMLElement>('[data-ui="chart-marker"]')) {
            expect(marker.dataset.visible).not.toBe('true');
        }
    });
});

describe('Chart selection', () => {
    it('pins on click, previews other indices, returns to the pin, and clears on Escape', async () => {
        render(ChartBrowser, { scenario: 'selectable' });
        await settle(2, 40);

        const canvas = canvasOf('select-canvas');
        const rect = plotRect(canvas);
        const status = hover('[data-testid="selection-status"]');
        const readout = hover('[data-testid="select-readout"]');
        const firstPin = pointAt(rect, 1, 5);

        sendPointer(canvas, 'pointerdown', firstPin.x, firstPin.y);
        sendPointer(canvas, 'pointerup', firstPin.x, firstPin.y);
        await settle(3, 120);

        expect(status.dataset.selected).toBe('Feb');
        expect(readout.textContent).toContain('24');

        const preview = pointAt(rect, 3, 5);

        sendPointer(canvas, 'pointermove', preview.x, preview.y);
        await settle(3, 140);

        expect(status.dataset.selected).toBe('Feb');
        expect(status.dataset.active).toBe('Apr');
        expect(readout.textContent).toContain('30');

        sendPointer(canvas, 'pointerleave', preview.x, preview.y, { bubbles: false });
        await settle(4, 240);

        const crosshair = hover('[data-testid="select-canvas"] [data-ui="chart-crosshair"]');

        expect(status.dataset.selected).toBe('Feb');
        expect(status.dataset.active).toBe('');
        expect(readout.textContent).toContain('24');
        expect(crosshair.dataset.visible).toBe('true');

        await userEvent.keyboard('{Escape}');
        await settle(3, 140);

        expect(status.dataset.selected).toBe('');
        expect(crosshair.dataset.visible).not.toBe('true');
    });
});

describe('Chart legend interaction', () => {
    it('dims other series on hover and hides or restores a series on click', async () => {
        render(ChartBrowser, { scenario: 'line' });
        await settle(2, 40);

        const revenueLegend = hover(
            '[data-testid="line-chart"] [data-ui="chart-legend-item"][data-series="revenue"]'
        );
        const costsLegend = hover(
            '[data-testid="line-chart"] [data-ui="chart-legend-item"][data-series="costs"]'
        );
        const costsPath = () =>
            document.querySelector<SVGPathElement>(
                '[data-testid="line-chart"] [data-ui="chart-line"] path[data-series="costs"]'
            );
        const revenuePath = () =>
            document.querySelector<SVGPathElement>(
                '[data-testid="line-chart"] [data-ui="chart-line"] path[data-series="revenue"]'
            );

        revenueLegend.dispatchEvent(
            new PointerEvent('pointerenter', { bubbles: false, pointerType: 'mouse' })
        );
        await tick();

        expect(costsPath()?.classList.contains('opacity-30')).toBe(true);
        expect(costsLegend.className).toContain('opacity-40');

        revenueLegend.dispatchEvent(
            new PointerEvent('pointerleave', { bubbles: false, pointerType: 'mouse' })
        );
        await tick();

        expect(costsPath()?.classList.contains('opacity-30')).toBe(false);

        revenueLegend.click();
        await tick();

        expect(revenueLegend.getAttribute('aria-pressed')).toBe('false');
        expect(revenueLegend.getAttribute('data-hidden')).toBe('true');
        expect(revenuePath()).toBeNull();

        revenueLegend.click();
        await tick();

        expect(revenueLegend.getAttribute('aria-pressed')).toBe('true');
        expect(revenueLegend.getAttribute('data-hidden')).toBeNull();
        expect(revenuePath()).not.toBeNull();
    });
});

describe('Chart donut', () => {
    it('updates the center value and emphasizes the hovered slice', async () => {
        render(ChartBrowser, { scenario: 'donut' });
        await settle(2, 40);

        const canvas = canvasOf('donut-canvas');
        const readout = hover('[data-testid="donut-readout"]');

        expect(readout.textContent).toContain('28,000');
        expect(readout.textContent).toContain('Total');

        const rect = plotRect(canvas);
        const values = [8_400, 7_600, 6_200, 5_800];
        const total = values.reduce((sum, value) => {
            return sum + value;
        }, 0);
        const share = values[0] / total;
        const angle = -Math.PI / 2 + share * Math.PI;
        const radius = Math.min(rect.width, rect.height) / 2.08;
        const x = rect.left + rect.width / 2 + Math.cos(angle) * radius * 0.86;
        const y = rect.top + rect.height / 2 + Math.sin(angle) * radius * 0.86;

        sendPointer(canvas, 'pointermove', x, y);
        await settle(3, 140);

        const slices = canvas.querySelectorAll<SVGPathElement>('[data-ui="chart-pie"] path');

        expect(slices[0].dataset.active).toBe('true');
        expect(readout.textContent).toContain('8,400');
        expect(readout.textContent).toContain('Direct');
    });
});

describe('Chart synced active index', () => {
    it('moves both crosshairs while only the hovered chart shows a tooltip', async () => {
        render(ChartBrowser, { scenario: 'synced' });
        await settle(2, 40);

        const canvasA = canvasOf('sync-canvas-a');
        const chartB = hover('[data-testid="sync-chart-b"]');
        const rect = plotRect(canvasA);
        const point = pointAt(rect, 2, 8);

        sendPointer(canvasA, 'pointermove', point.x, point.y);
        await settle(3, 160);

        const crosshairA = hover('[data-testid="sync-canvas-a"] [data-ui="chart-crosshair"]');
        const crosshairB = chartB.querySelector<HTMLElement>('[data-ui="chart-crosshair"]');
        const tooltipA = hover('[data-testid="sync-canvas-a"] [data-ui="chart-tooltip"]');
        const tooltipB = chartB.querySelector<HTMLElement>('[data-ui="chart-tooltip"]');
        const readoutA = hover('[data-testid="sync-readout-a"]');
        const readoutB = hover('[data-testid="sync-readout-b"]');

        expect(crosshairA.dataset.visible).toBe('true');
        expect(crosshairB?.dataset.visible).toBe('true');
        expect(tooltipA.dataset.visible).toBe('true');
        expect(tooltipB?.dataset.visible).not.toBe('true');
        expect(readoutA.textContent).toContain('18.8K');
        expect(readoutB.textContent).toContain('2.1%');
    });
});
