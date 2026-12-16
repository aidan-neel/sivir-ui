import type { ChartFormat, ChartSeries, ChartX, ChartXAxisProps } from '../types';

export const CHART_PALETTE_VARS = [
    'var(--color-chart-1)',
    'var(--color-chart-2)',
    'var(--color-chart-3)',
    'var(--color-chart-4)',
    'var(--color-chart-5)',
    'var(--color-chart-6)'
] as const;

const tones = new Map([
    ['primary', 'var(--color-primary)'],
    ['success', 'var(--color-success)'],
    ['warning', 'var(--color-warning)'],
    ['error', 'var(--color-error)'],
    ['muted', 'var(--color-foreground-muted)'],
    ['info', 'var(--color-info)']
]);

export function resolveSeriesColor<Datum>(
    color: ChartSeries<Datum>['color'],
    seriesIndex: number,
    datum: Datum,
    datumIndex: number
) {
    const resolved = typeof color === 'function' ? color(datum, datumIndex) : color;

    if (resolved != null) {
        return tones.get(resolved) ?? resolved;
    }

    return CHART_PALETTE_VARS[seriesIndex] ?? 'var(--color-foreground-muted)';
}

const numbers = new Map<string, Intl.NumberFormat>();
const dates = new Map<string, Intl.DateTimeFormat>();

function cached<T>(cache: Map<string, T>, key: string, create: () => T) {
    const existing = cache.get(key);

    if (existing) {
        return existing;
    }

    if (cache.size >= 64) {
        cache.clear();
    }

    const formatter = create();
    cache.set(key, formatter);

    return formatter;
}

export function formatNumber(
    value: number | null | undefined,
    format?: ChartFormat,
    locale = 'en-US'
) {
    if (value == null || !Number.isFinite(value)) {
        return '—';
    }

    if (typeof format === 'function') {
        return format(value);
    }

    const formatter = cached(numbers, JSON.stringify([locale, format]), () => {
        return new Intl.NumberFormat(locale, format);
    });

    return formatter.format(value);
}

export function formatCompactTick(
    value: number | null | undefined,
    format?: ChartFormat,
    locale = 'en-US'
) {
    return formatNumber(
        value,
        format ?? { notation: 'compact', maximumSignificantDigits: 3 },
        locale
    );
}

export function formatXValue(
    value: ChartX,
    index: number,
    formatX?: ChartXAxisProps['format'],
    locale = 'en-US'
) {
    if (typeof formatX === 'function') {
        return formatX(value, index);
    }

    if (typeof value === 'number') {
        return formatNumber(value, undefined, locale);
    }

    if (typeof value === 'string') {
        return value;
    }

    if (!Number.isFinite(value.getTime())) {
        return '—';
    }

    const options = formatX ?? { month: 'short', day: 'numeric' };
    const formatter = cached(dates, JSON.stringify([locale, options]), () => {
        return new Intl.DateTimeFormat(locale, {
            ...options,
            timeZone: options.timeZone ?? 'UTC'
        });
    });

    return formatter.format(value);
}

export function summarizeValues(
    values: readonly (number | null)[],
    summary?: 'last' | 'sum' | 'mean'
) {
    if (!summary || summary === 'last') {
        for (let i = values.length - 1; i >= 0; i--) {
            if (values[i] != null) {
                return values[i];
            }
        }

        return null;
    }

    let sum = 0;
    let count = 0;

    for (const value of values) {
        if (value != null) {
            sum += value;
            count++;
        }
    }

    if (!count) {
        return null;
    }

    return summary === 'sum' ? sum : sum / count;
}

export function isLocalMidnightSeries(values: readonly ChartX[]) {
    return (
        values.length >= 2 &&
        values.every((value) => {
            return (
                value instanceof Date &&
                value.getHours() === 0 &&
                value.getMinutes() === 0 &&
                value.getSeconds() === 0 &&
                value.getMilliseconds() === 0 &&
                value.getUTCHours() !== 0
            );
        })
    );
}
