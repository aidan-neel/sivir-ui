import type { ChartDomain } from '../types';

type Extent = readonly [number, number];

function finiteExtent(min: number, max: number): Extent {
    if (!Number.isFinite(min) || !Number.isFinite(max)) {
        return [0, 1];
    }

    if (min !== max) {
        return min < max ? [min, max] : [max, min];
    }

    if (!min) {
        return [0, 1];
    }

    const padding = Math.max(Number.MIN_VALUE, Math.abs(min) * 0.1);

    return [Math.max(-Number.MAX_VALUE, min - padding), Math.min(Number.MAX_VALUE, max + padding)];
}

function niceStep(min: number, max: number, targetTicks: number) {
    const count = Number.isFinite(targetTicks) ? Math.min(1000, Math.max(1, targetTicks)) : 5;
    const span = max - min;
    const raw = Number.isFinite(span) ? span / count : max / count - min / count;
    const power = Math.floor(Math.log10(Math.min(Number.MAX_VALUE, raw)));
    const unit = Math.max(Number.MIN_VALUE, 10 ** power);
    const ratio = raw / unit;
    const factors = [1, 2, 2.5, 5, 10];
    const thresholds = [1.5, 2.25, 3.5, 7.5];
    const index = thresholds.filter((limit) => {
        return ratio >= limit;
    }).length;
    const step = factors[index] * unit;

    return Number.isFinite(step) ? step : unit;
}

function tickValue(index: number, step: number) {
    const value = index * step;
    const clean = Number(value.toPrecision(14));

    if (!Number.isFinite(value)) {
        return Math.sign(index) * Number.MAX_VALUE;
    }

    return Math.abs(clean - value) < step * 1e-9 ? clean : value;
}

export function niceDomain(min: number, max: number, targetTicks = 5) {
    const [lo, hi] = finiteExtent(min, max);
    const step = niceStep(lo, hi, targetTicks);
    const start = Math.floor(lo / step + 1e-9);
    const end = Math.ceil(hi / step - 1e-9);
    const ticks: number[] = [];

    for (let offset = 0; offset <= end - start; offset++) {
        const tick = tickValue(start + offset, step);

        if (tick !== ticks.at(-1)) {
            ticks.push(tick);
        }
    }

    if (ticks[0] > lo) {
        ticks.unshift(lo);
    }

    if (ticks[ticks.length - 1] < hi) {
        ticks.push(hi);
    }

    return { min: ticks[0], max: ticks[ticks.length - 1], step, ticks };
}

export function resolveDomain(
    extent: Extent,
    domain: ChartDomain = 'fit',
    includeZero = false,
    targetTicks = 5
) {
    const bounds = typeof domain === 'function' ? domain(extent) : domain;
    const [lower, upper] = typeof bounds === 'string' ? [null, null] : bounds;
    let min = lower ?? extent[0];
    let max = upper ?? extent[1];

    if (includeZero || domain === 'zero') {
        min = Math.min(min, 0);
        max = Math.max(max, 0);
    }

    const nice = niceDomain(min, max, targetTicks);

    if (typeof bounds === 'string' || min >= max) {
        return nice;
    }

    const lo = lower == null || !Number.isFinite(min) ? nice.min : min;
    const hi = upper == null || !Number.isFinite(max) ? nice.max : max;
    const ticks = nice.ticks.filter((tick) => {
        return tick >= lo && tick <= hi;
    });

    return { min: lo, max: hi, step: nice.step, ticks };
}

export function valueToFraction(value: number, min: number, max: number) {
    if (max === min || !Number.isFinite(min) || !Number.isFinite(max)) {
        return 0.5;
    }

    const span = max - min;

    if (!Number.isFinite(span)) {
        return valueToFraction(value / 2, min / 2, max / 2);
    }

    return Math.max(0, Math.min(1, (value - min) / span));
}

export function computeXPositions(count: number, mode: 'point' | 'band') {
    const bandWidth = mode === 'band' && count > 0 ? 1 / count : 0;
    const positions = Array.from({ length: count }, (_, i) => {
        if (mode === 'band') {
            return (i + 0.5) / count;
        }

        return count === 1 ? 0.5 : i / (count - 1);
    });

    return { positions, bandWidth };
}
