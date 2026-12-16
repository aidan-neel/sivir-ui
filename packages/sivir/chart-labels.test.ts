/// <reference types="bun-types/test" />

import { expect, test } from 'bun:test';

import { formatNumber, formatXValue } from './src/components/chart/engine/format';
import {
    buildNestedTickSets,
    CHART_BREAKPOINTS,
    estimateLabelWidth,
    planXLabels
} from './src/components/chart/engine/labels';
import { computeXPositions } from './src/components/chart/engine/scale';

function seriesLabels(n: number, label: (i: number) => string) {
    return Array.from({ length: n }, (_, i) => {
        return label(i);
    });
}

function checkLabels(labels: string[], kind: 'date' | 'number' | 'category') {
    const { positions } = computeXPositions(labels.length, kind === 'category' ? 'band' : 'point');
    const { classes, ends, truncateAll, fallbackClass } = planXLabels({ labels, positions, kind });
    const from = classes.map((name) => {
        if (name === '') {
            return 0;
        }

        return (
            CHART_BREAKPOINTS.find(([key]) => {
                return name === `hidden @${key}:inline-flex`;
            })?.[1] ?? Infinity
        );
    });
    expect(ends).toEqual([0, labels.length - 1]);

    const cap = truncateAll ? 48 : Infinity;
    const sizes = labels.map((label) => {
        return Math.min(estimateLabelWidth(label), cap);
    });

    const breakpoint = CHART_BREAKPOINTS.find(([, px]) => {
        return px === from[0];
    });
    const fallback = breakpoint ? `@${breakpoint[0]}:hidden` : 'hidden';
    expect(fallbackClass).toBe(fallback);

    for (let width = 90; width <= 1400; width++) {
        let last = -Infinity;
        let visible = 0;

        for (const [i, min] of from.entries()) {
            if (width < min) {
                continue;
            }

            const size = sizes[i];
            const start = positions[i] * width - size / 2;
            const x = Math.max(0, Math.min(width - size, start));
            expect(x).toBeGreaterThanOrEqual(last + 10);
            last = x + size;
            visible++;
        }

        expect(visible === 0).toBe(width < from[0]);

        if (truncateAll && visible) {
            expect(kind).toBe('category');
            expect(visible).toBe(labels.length);
        }

        if (width >= 1280) {
            expect(visible).toBeGreaterThanOrEqual(2);
        }
    }
}

test('nested labels avoid collisions in twelve datasets at every width from 90 to 1400', () => {
    for (const count of [7, 30, 66, 365]) {
        checkLabels(
            seriesLabels(count, (i) => {
                return formatXValue(new Date(Date.UTC(2026, 0, i + 1)), i);
            }),
            'date'
        );
    }

    for (const count of [5, 12, 30, 100]) {
        checkLabels(
            seriesLabels(count, (i) => {
                return formatNumber(1000 * i);
            }),
            'number'
        );
    }

    checkLabels('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), 'date');
    checkLabels(['Warehouse North', 'Warehouse East', 'Warehouse South'], 'category');
    checkLabels(
        seriesLabels(24, (i) => {
            return `${i}:00`;
        }),
        'date'
    );
    checkLabels(
        seriesLabels(32, (i) => {
            return `Warehouse ${i}`;
        }),
        'category'
    );
});

test('requested tick counts preserve nested real indices and endpoint anchors', () => {
    const dates = seriesLabels(25, String);
    const sets = buildNestedTickSets(25, dates, 7);
    expect(buildNestedTickSets(0, [])).toEqual([]);
    expect(buildNestedTickSets(1, [0])).toEqual([[0]]);
    expect(sets[0]).toEqual([0, 24]);
    expect(sets.at(-1)).toEqual([0, 4, 8, 12, 16, 20, 24]);

    for (let i = 1; i < sets.length; i++) {
        expect(sets[i]).toEqual(expect.arrayContaining(sets[i - 1]));
    }
});
