/// <reference types="bun-types/test" />

import { expect, test } from 'bun:test';

import { computePieSlices, hitTestPie } from './src/components/chart/engine/arc';
import {
    buildAreaPath,
    buildLinePath,
    evalCurveAtX,
    splitRuns,
    steffenSlopes
} from './src/components/chart/engine/curve';
import {
    CROSSHAIR_TAU,
    SIDE_FLIP_TAU,
    snapToDevicePixel,
    stepFollow,
    TOOLTIP_TAU
} from './src/components/chart/engine/follow';
import {
    formatCompactTick,
    formatNumber,
    formatXValue,
    isLocalMidnightSeries,
    resolveSeriesColor
} from './src/components/chart/engine/format';
import { findNearestSeries, hitTestCartesian } from './src/components/chart/engine/hit-test';
import {
    computeTooltipPlacement,
    updateSessionWidth
} from './src/components/chart/engine/placement';
import {
    computeXPositions,
    niceDomain,
    resolveDomain,
    valueToFraction
} from './src/components/chart/engine/scale';
import { computeStacks } from './src/components/chart/engine/stack';
import { createTouchGestureState } from './src/components/chart/engine/touch';
import {
    easeCubicOut,
    lerp,
    lerpNullable,
    planDataTransition
} from './src/components/chart/engine/tween';

function generator(seed: number) {
    return () => {
        seed = (seed * 16807) % 2147483647;

        return seed / 2147483647;
    };
}

function checkSegment(xs: number[], ys: number[], slopes: number[], i: number) {
    const x = xs[i];
    const h = xs[i + 1] - x;
    const a = ys[i];
    const b = ys[i + 1];
    const midpoint = (a + b) / 2 + (h * (slopes[i] - slopes[i + 1])) / 8;

    for (let j = 1; j < 16; j++) {
        const y = evalCurveAtX(xs, ys, 'smooth', x + (h * j) / 16);
        expect(y).toBeGreaterThanOrEqual(Math.min(a, b));
        expect(y).toBeLessThanOrEqual(Math.max(a, b));
    }

    expect(evalCurveAtX(xs, ys, 'smooth', x + h / 2)).toBeCloseTo(midpoint, 6);
    expect(evalCurveAtX(xs, ys, 'smooth', x + h * 1e-9)).toBeCloseTo(a, 6);
    expect(evalCurveAtX(xs, ys, 'smooth', x + h * (1 - 1e-9))).toBeCloseTo(b, 6);
}

test('4,000 irregular series interpolate every node and stay within local extrema', () => {
    const random = generator(11);

    for (let trial = 0; trial < 4000; trial++) {
        const n = 2 + Math.floor(random() * 12);
        const xs = Array.from({ length: n }, (_, i) => {
            return (i + random()) / n;
        });
        const ys = xs.map(() => {
            return Math.round(random() * 10) / 10;
        });
        const slopes = steffenSlopes(xs, ys);

        for (let i = 0; i < n - 1; i++) {
            expect(evalCurveAtX(xs, ys, 'smooth', xs[i])).toBe(ys[i]);
            checkSegment(xs, ys, slopes, i);
        }

        expect(evalCurveAtX(xs, ys, 'smooth', xs[n - 1])).toBe(ys[n - 1]);
    }
});

test('slopes stay finite for short runs and repeated positions', () => {
    expect(steffenSlopes([], [])).toEqual([]);
    expect(steffenSlopes([0], [1])).toEqual([0]);
    expect(steffenSlopes([0, 1], [1, 0])).toEqual([-1, -1]);
    expect(steffenSlopes([0, 0], [1, 0])).toEqual([0, 0]);
    expect(steffenSlopes([0, 0, 1], [1, 0, 1]).every(Number.isFinite)).toBe(true);
});

test('line paths leave gaps and expose isolated samples in viewBox coordinates', () => {
    const xs = [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1];
    const ys = [1, 0, null, 0.3, null, 0.5, 1];
    expect(splitRuns(ys)).toEqual([[0, 1], [3], [5, 6]]);
    expect(buildLinePath(xs, ys, 'linear')).toEqual({
        path: 'M0 1000L200 0M800 500L1000 1000',
        lonePoints: [{ index: 3, x: 500, y: 300 }]
    });

    for (const curve of ['smooth', 'step', 'linear'] as const) {
        expect(evalCurveAtX(xs, ys, curve, 0.3)).toBeNull();
        expect(evalCurveAtX(xs, ys, curve, 0.5)).toBe(0.3);
        expect(evalCurveAtX(xs, ys, curve, 0.6)).toBeNull();
    }

    expect(evalCurveAtX(xs, ys, 'linear', 0.1)).toBe(0.5);
    expect(evalCurveAtX(xs, ys, 'step', 0.099)).toBe(1);
    expect(evalCurveAtX(xs, ys, 'step', 0.1)).toBe(0);
    expect(buildLinePath(xs, ys, 'step').path).toContain('H100V0H200');
});

test('areas close each run at either edge gap and reverse the curved baseline', () => {
    const xs = [0, 0.15, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 1];
    const tops = [0, 0.2, 0, null, 0, 0, 0, 0, 0];
    const bases = [1, 0.6, 1, 1, 1, 1, null, 1, 1];
    const path = buildAreaPath(xs, tops, bases, 'smooth');
    expect(path.match(/Z/g)).toHaveLength(3);
    expect(path).toContain('L300 1000C250 800 200 600 150 600C100 600 50 800 0 1000Z');
    expect(path).toContain('ZM500 0');
    expect(path).toContain('ZM800 0');
    expect(buildAreaPath([0, 1], [1, null], [0, 0], 'linear')).toBe('');
});

test('nice ticks enclose constants, negative, zero, and extreme finite bounds', () => {
    const huge = Number.MAX_VALUE;

    for (const [a, b] of [
        [0, 0],
        [5, 5],
        [-4, -4],
        [-11, -2],
        [-huge, huge],
        [1e-310, 2e-310],
        [1e300, 1.1e300],
        [Number.MIN_VALUE, Number.MIN_VALUE]
    ]) {
        const { min, max, ticks, step } = niceDomain(a, b);
        expect(min).toBeLessThanOrEqual(a);
        expect(max).toBeGreaterThanOrEqual(b);
        expect(max).toBeGreaterThan(min);
        expect(step).toBeGreaterThan(0);
        expect(ticks.every(Number.isFinite)).toBe(true);
        expect(ticks).toEqual(
            [...new Set(ticks)].sort((a, b) => {
                return a - b;
            })
        );
    }

    expect(niceDomain(Infinity, -Infinity)).toEqual(niceDomain(0, 1));
    expect(niceDomain(NaN, 1)).toEqual(niceDomain(0, 1));
    expect(niceDomain(0, 12)).toMatchObject({ step: 2.5, max: 12.5 });
    expect(niceDomain(2.3, 2.8).min).toBe(2.3);
});

test('explicit bounds survive rounding while bars and stacks always include zero', () => {
    expect(resolveDomain([4, 13], 'fit', false).min).toBeGreaterThan(0);
    expect(resolveDomain([4, 13], 'zero').min).toBe(0);
    expect(resolveDomain([-12, -2], 'fit', true).max).toBe(0);
    expect(resolveDomain([4, 13], [4.3, null]).min).toBe(4.3);
    expect(resolveDomain([4, 13], [null, 13.1]).max).toBe(13.1);
    expect(resolveDomain([4, 13], [4, 12], true).min).toBe(0);
    expect(
        resolveDomain(
            [4, 13],
            ([low, high]) => {
                return [low - 1, high + 1];
            },
            true
        )
    ).toMatchObject({ min: 0, max: 14 });
});

test('axis positions center singletons and clamp fractions to the domain', () => {
    expect(computeXPositions(0, 'band')).toEqual({ positions: [], bandWidth: 0 });
    expect(computeXPositions(1, 'point').positions).toEqual([0.5]);
    expect(computeXPositions(3, 'point').positions).toEqual([0, 0.5, 1]);
    expect(computeXPositions(2, 'band')).toEqual({ positions: [0.25, 0.75], bandWidth: 0.5 });
    expect(valueToFraction(5, 5, 5)).toBe(0.5);
    expect(valueToFraction(-1, 0, 4)).toBe(0);
    expect(valueToFraction(10, 0, 4)).toBe(1);
    expect(valueToFraction(0, -Number.MAX_VALUE, Number.MAX_VALUE)).toBe(0.5);
});

test('independent signed stacks ignore gaps and only round the last visible segment', () => {
    const random = generator(902);
    const series = Array.from({ length: 18 }, (_, i) => {
        const values = Array.from({ length: 120 }, () => {
            return random() < 0.25 ? null : Math.round(random() * 10) - 5;
        });

        return {
            key: String(i),
            type: 'bar' as const,
            stack: [true, 'rev', 'cost'][i % 3],
            values
        };
    });
    const { byKey, extent, totals } = computeStacks(series, 120);
    const extremes = [0];

    for (const [row, total] of totals.entries()) {
        let sum = 0;

        for (const [i, item] of series.entries()) {
            const value = item.values[row];
            const negative = (value ?? 0) < 0;
            sum += value ?? 0;
            const sameSign = series.map((other) => {
                const v = other.values[row] ?? 0;

                const sameSide = negative ? v < 0 : v >= 0;

                return other.stack === item.stack && sameSide ? v : 0;
            });
            const base = sameSign.slice(0, i).reduce((a, b) => {
                return a + b;
            }, 0);
            const top = base + (value ?? 0);
            const outer = !sameSign.slice(i + 1).some(Boolean);
            extremes.push(top);
            expect(byKey.get(item.key)?.[row]).toEqual({
                base,
                top,
                value,
                isOuterTop: outer && (value ?? 0) > 0,
                isOuterBottom: outer && (value ?? 0) < 0
            });
        }

        expect(total).toBe(sum);
    }

    expect(extent).toEqual([Math.min(...extremes), Math.max(...extremes)]);
});

test('line and pie values stay independent of bar and area stacks', () => {
    const types = ['bar', 'line', 'pie', 'area'] as const;
    const series = types.map((type) => {
        return { key: type, type, stack: true, values: [5] };
    });
    const { byKey } = computeStacks(series, 1);
    expect(byKey.get('line')?.[0].base).toBe(0);
    expect(byKey.get('pie')?.[0].base).toBe(0);
    expect(byKey.get('area')?.[0].base).toBe(5);
    expect(computeStacks([], 0).extent).toEqual([0, 0]);
});

test('a complete donut draws two arcs per ring with growth space and stable indices', () => {
    const slices = computePieSlices([0, null, -1, 9], { inner: 0.5 });
    expect(
        slices.slice(0, 3).map((slice) => {
            return slice.path;
        })
    ).toEqual(['', '', '']);
    expect(slices[3].path.match(/A/g)).toHaveLength(4);
    expect(slices[3].path).toContain(String(500 / 1.04));
    expect(slices[3].hoverPath).toContain('A500 500');
    expect(computePieSlices([2])[0].path.match(/A/g)).toHaveLength(2);
    expect(hitTestPie(0, 0, 100, slices, 0.5)).toEqual({ kind: 'hole' });
    expect(hitTestPie(109, 0, 100, slices, 0.5)).toEqual({ kind: 'outside' });
    expect(hitTestPie(108, 0, 100, slices, 0.5)).toEqual({ kind: 'slice', index: 3 });
    expect(hitTestPie(1, 0, 100, computePieSlices([0]), 0)).toEqual({ kind: 'outside' });
});

test('pie padding preserves tiny slices and gaps select the nearest edge across the seam', () => {
    const slices = computePieSlices([1, 0, 1]);
    const gap = slices[2].startAngle - slices[0].endAngle;
    expect(gap).toBeCloseTo(0.018);
    expect(hitTestPie(0.1, -90, 100, slices, 0)).toEqual({ kind: 'slice', index: 0 });
    expect(hitTestPie(-0.1, -90, 100, slices, 0)).toEqual({ kind: 'slice', index: 2 });
    expect(hitTestPie(-0.1, 90, 100, slices, 0)).toEqual({ kind: 'slice', index: 2 });
    const [tiny] = computePieSlices([1, 1e6]);
    expect(tiny.endAngle).toBeGreaterThan(tiny.startAngle);

    const eight = computePieSlices([1, 1, 1, 1, 1, 1, 1, 1]);
    const angle = (-170 * Math.PI) / 180;
    expect(hitTestPie(Math.cos(angle) * 90, Math.sin(angle) * 90, 100, eight, 0)).toEqual({
        kind: 'slice',
        index: 6
    });
});

test('cartesian gutters clamp and nonuniform or reversed centers resist boundary jitter', () => {
    const input = {
        plotSize: 100,
        positions: [0, 0.2, 1],
        currentIndex: 1,
        mode: 'point' as const
    };
    expect(hitTestCartesian({ ...input, pointerPos: -40 })).toBe(0);
    expect(hitTestCartesian({ ...input, pointerPos: 140 })).toBe(2);
    expect(hitTestCartesian({ ...input, pointerPos: 8 })).toBe(1);
    expect(hitTestCartesian({ ...input, pointerPos: 7 })).toBe(0);
    expect(hitTestCartesian({ ...input, pointerPos: 63 })).toBe(1);
    expect(hitTestCartesian({ ...input, pointerPos: 64 })).toBe(2);
    expect(
        hitTestCartesian({ ...input, positions: [0.8, 0.2], mode: 'band', pointerPos: 54 })
    ).toBe(0);
});

test('nearest series must be within 24px and win a takeover by at least 4px', () => {
    const seriesYFractions = new Map([
        ['a', 0.4],
        ['b', 0.6],
        ['gap', null]
    ]);

    function nearest(pointerY: number) {
        return findNearestSeries({
            seriesYFractions,
            pointerY,
            plotHeight: 100,
            currentSeriesKey: 'a'
        });
    }

    expect(nearest(51)).toBe('a');
    expect(nearest(52)).toBe('b');
    expect(nearest(84)).toBe('b');
    expect(nearest(85)).toBeNull();
});

test('following is frame-rate independent with limited lag and instant reduced motion', () => {
    function simulate(hz: number) {
        let x = 0;
        let sweep = 0;

        for (let i = 1; i <= hz / 10; i++) {
            const target = (2000 * i) / hz;
            x = stepFollow(x, 100, 1000 / hz, TOOLTIP_TAU);
            sweep = stepFollow(sweep, target, 1000 / hz, CROSSHAIR_TAU, 16);
            expect(target - sweep).toBeLessThanOrEqual(16);
        }

        return x;
    }

    expect(simulate(60)).toBeCloseTo(simulate(120), 9);
    expect(stepFollow(0, 100, 1, 0)).toBe(100);
    expect(stepFollow(0, 1, 100, SIDE_FLIP_TAU)).toBe(stepFollow(0, 1, 64, SIDE_FLIP_TAU));
    expect(stepFollow(0.99, 1, 0, 20)).toBe(1);
    expect(snapToDevicePixel(1.3, 2)).toBe(1.5);
});

test('tooltip stays on the fitting side during jitter and clamps to viewport margins', () => {
    const input = {
        anchorX: 1420,
        anchorY: 700,
        plotRect: { top: 120 },
        canvasRect: { top: 100, bottom: 500, width: 600 },
        viewportWidth: 1440,
        viewportHeight: 800,
        tooltipWidth: 150,
        tooltipHeight: 80,
        currentSide: 1 as const,
        hasBars: false,
        bandWidthPx: 60,
        isTouch: false,
        isNarrow: false
    };
    const first = computeTooltipPlacement(input);
    expect(first).toMatchObject({ side: -1, goalY: 420, offsetGoalX: -162, mode: 'side' });

    for (const anchorX of [1268, 1272, 1268, 1272]) {
        expect(computeTooltipPlacement({ ...input, anchorX, currentSide: first.side }).side).toBe(
            -1
        );
    }

    const touch = computeTooltipPlacement({
        ...input,
        viewportWidth: 390,
        anchorX: 385,
        isTouch: true
    });
    expect(touch.anchorGoalX + touch.offsetGoalX).toBe(232);
    expect(touch).toMatchObject({ mode: 'top', goalY: 30 });
    const narrow = computeTooltipPlacement({ ...input, isNarrow: true, plotRect: { top: 10 } });
    expect(narrow.goalY).toBe(18);
    expect(computeTooltipPlacement({ ...input, hasBars: true }).offsetGoalX).toBe(-188);
    expect(
        computeTooltipPlacement({
            ...input,
            anchorX: 760,
            canvasRect: { top: 100, bottom: 500, width: 600, left: 200, right: 800 },
            currentSide: 1
        }).side
    ).toBe(-1);
    expect(updateSessionWidth(150, 119)).toBe(150);
});

test('touch distinguishes tap, scrub, vertical yield, hold, cancel and scroll dismissal', () => {
    const t = createTouchGestureState();
    t.onTouchDown(0, 0, 0, 100);
    expect(t.onTouchUp(10, 0, 499)).toBe('tap');
    expect(t.onWindowScroll(53)).toBe('tap');
    expect(t.onWindowScroll(52)).toBe('idle');
    t.onTouchDown(0, 0, 0);
    expect(t.onTouchUp(0, 0, 500)).toBe('idle');

    t.onTouchDown(0, 0, 0);
    expect(t.onTouchMove(6, 0)).toBe('scrub');
    expect(t.onTouchUp(6, 0, 50)).toBe('idle');
    t.onTouchDown(0, 0, 0);
    expect(t.onTouchMove(200, 93)).toBe('scrub');
    expect(t.onTouchCancel()).toBe('idle');

    t.onTouchDown(0, 0, 0);
    expect(t.onTouchMove(6, -6)).toBe('yield');
    expect(t.onTouchHoldTimeout()).toBe('yield');

    t.onTouchDown(0, 0, 0);
    expect(t.onTouchHoldTimeout(149)).toBe('pending');
    expect(t.onTouchHoldTimeout(150)).toBe('hold');
    expect(t.onTouchMove(4, -120)).toBe('yield');

    const pie = createTouchGestureState(true);
    pie.onTouchDown(0, 0, 0);
    expect(pie.onTouchHoldTimeout()).toBe('pending');
    expect(pie.onTouchMove(11, 0)).toBe('yield');
    expect(pie.onTouchUp(0, 0, 200)).toBe('idle');
});

test('formatters respect UTC, custom zones, gaps, callbacks and the palette limit', () => {
    const date = new Date('2026-03-01T00:00:00Z');
    expect(formatXValue(date, 0)).toBe('Mar 1');
    expect(formatXValue(date, 0, { timeZone: 'America/New_York', day: 'numeric' })).toBe('28');
    const local = [new Date(2026, 1, 1), new Date(2026, 1, 2)];
    expect(isLocalMidnightSeries(local)).toBe(local[0].getUTCHours() !== 0);
    expect(isLocalMidnightSeries([date, date])).toBe(false);
    expect(isLocalMidnightSeries([local[0]])).toBe(false);
    expect(formatCompactTick(12000)).toBe('12K');
    expect(formatNumber(null)).toBe('—');
    expect(formatNumber(undefined)).toBe('—');
    expect(formatNumber(0.4, { style: 'percent' })).toBe('40%');
    expect(formatNumber(0.4, undefined, 'de-DE')).toBe('0,4');
    expect(
        formatXValue('Store', 1, (x, i) => {
            return String(x) + i;
        })
    ).toBe('Store1');
    expect(formatNumber(Infinity)).toBe('—');
    expect(
        formatNumber(4, (value) => {
            return String(value * 2);
        })
    ).toBe('8');
    expect(resolveSeriesColor(undefined, 5, 0, 0)).toBe('var(--color-chart-6)');
    expect(resolveSeriesColor(undefined, 6, 0, 0)).toBe('var(--color-foreground-muted)');
    expect(
        resolveSeriesColor(
            () => {
                return 'success';
            },
            0,
            0,
            0
        )
    ).toBe('var(--color-success)');
});

test('transition planning respects motion, size limits and inclusive half overlap', () => {
    const keys = [1, 2, 3, 4];
    expect(planDataTransition([], keys, 4, false)).toBe('jump');
    expect(planDataTransition(keys, keys, 2001, false)).toBe('jump');
    expect(planDataTransition(keys, keys, 5, true)).toBe('jump');
    expect(planDataTransition(keys, [3, 4, 5, 6, 7], 2000, false)).toBe('morph');
    expect(planDataTransition(keys, [4, 5, 6, 7], 4, false)).toBe('crossfade');
    expect(easeCubicOut(0.5)).toBe(0.875);
    expect(lerp(4, 8, 0.25)).toBe(5);
    expect(lerpNullable(null, 8, 0.5)).toBeNull();
    expect(lerpNullable(null, 8, 1)).toBe(8);
});
