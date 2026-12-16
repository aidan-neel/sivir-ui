import type { ChartSeriesType } from '../types';

type StackSeries = {
    key: string;
    type: ChartSeriesType;
    stack?: boolean | string;
    values: readonly (number | null)[];
};

type Segment = {
    base: number;
    top: number;
    value: number | null;
    isOuterTop: boolean;
    isOuterBottom: boolean;
};

type Stack = {
    positive?: Segment;
    negative?: Segment;
};

function stackGroup(series: StackSeries) {
    if (series.type !== 'bar' && series.type !== 'area') {
        return null;
    }

    if (typeof series.stack === 'string') {
        return series.stack;
    }

    return series.stack ? '__default__' : null;
}

function appendSegment(stack: Stack, value: number | null): Segment {
    const side = value != null && value < 0 ? 'negative' : 'positive';
    const previous = stack[side];
    const base = previous?.top ?? 0;
    const segment = {
        base,
        top: base + (value ?? 0),
        value,
        isOuterTop: value != null && value > 0,
        isOuterBottom: value != null && value < 0
    };

    if (value) {
        if (previous) {
            previous.isOuterTop = false;
            previous.isOuterBottom = false;
        }

        stack[side] = segment;
    }

    return segment;
}

export function computeStacks(seriesList: readonly StackSeries[], rowCount: number) {
    const groups = new Map<string, Stack[]>();
    const byKey = new Map<string, Segment[]>();
    const totals = new Array<number>(rowCount).fill(0);
    let min = Infinity;
    let max = -Infinity;

    for (const series of seriesList) {
        const group = stackGroup(series);
        const rows = group == null ? undefined : (groups.get(group) ?? []);

        if (group != null && rows) {
            groups.set(group, rows);
        }

        const segments: Segment[] = [];
        byKey.set(series.key, segments);

        for (let i = 0; i < rowCount; i++) {
            const stack = rows?.[i] ?? {};

            if (rows) {
                rows[i] = stack;
            }

            const value = series.values[i] ?? null;
            const segment = appendSegment(stack, value);
            segments.push(segment);

            if (value == null) {
                continue;
            }

            totals[i] += value;
            min = Math.min(min, segment.top);
            max = Math.max(max, segment.top);
        }

        if (rows || series.type === 'bar') {
            min = Math.min(min, 0);
            max = Math.max(max, 0);
        }
    }

    const extent: readonly [number, number] = min === Infinity ? [0, 0] : [min, max];

    return { byKey, extent, totals };
}
