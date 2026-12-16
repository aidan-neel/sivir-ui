import type { ChartX } from '../types';

export const CHART_BREAKPOINTS = [
    ['3xs', 256],
    ['2xs', 288],
    ['xs', 320],
    ['sm', 384],
    ['md', 448],
    ['lg', 512],
    ['xl', 576],
    ['2xl', 672],
    ['3xl', 768],
    ['4xl', 896],
    ['5xl', 1024],
    ['6xl', 1152],
    ['7xl', 1280]
] as const;

const visibility = {
    '3xs': ['hidden @3xs:inline-flex', '@3xs:hidden'],
    '2xs': ['hidden @2xs:inline-flex', '@2xs:hidden'],
    xs: ['hidden @xs:inline-flex', '@xs:hidden'],
    sm: ['hidden @sm:inline-flex', '@sm:hidden'],
    md: ['hidden @md:inline-flex', '@md:hidden'],
    lg: ['hidden @lg:inline-flex', '@lg:hidden'],
    xl: ['hidden @xl:inline-flex', '@xl:hidden'],
    '2xl': ['hidden @2xl:inline-flex', '@2xl:hidden'],
    '3xl': ['hidden @3xl:inline-flex', '@3xl:hidden'],
    '4xl': ['hidden @4xl:inline-flex', '@4xl:hidden'],
    '5xl': ['hidden @5xl:inline-flex', '@5xl:hidden'],
    '6xl': ['hidden @6xl:inline-flex', '@6xl:hidden'],
    '7xl': ['hidden @7xl:inline-flex', '@7xl:hidden']
} as const;

export function estimateLabelWidth(text: string) {
    let width = 0;

    for (const char of text) {
        if (/[A-Z0-9MW@%&mw$€£]/.test(char)) {
            width += 0.68;
        } else if (/[iljtfrI.,:;'|!\s-]/.test(char)) {
            width += 0.4;
        } else {
            width += /[\u3000-\u9fff]/.test(char) ? 1 : 0.6;
        }
    }

    return width * 12;
}

export function buildNestedTickSets(
    count: number,
    xValues: readonly ChartX[],
    requestedTicks = count
) {
    const n = Math.min(count, xValues.length);
    const limit = Math.min(n, Math.max(2, Math.floor(requestedTicks)));

    if (n < 2) {
        return n ? [[0]] : [];
    }

    const ticks = Array.from({ length: limit }, (_, i) => {
        return Math.round((i * (n - 1)) / (limit - 1));
    });

    const sets = [[0, n - 1]];
    let indices = [0, limit - 1];

    while (indices.length < limit) {
        const finer = [0];

        for (let i = 1; i < indices.length; i++) {
            const left = indices[i - 1];
            const right = indices[i];

            if (right - left > 1) {
                finer.push(Math.floor((left + right) / 2));
            }

            finer.push(right);
        }

        indices = finer;
        sets.push(
            indices.map((index) => {
                return ticks[index];
            })
        );
    }

    return sets;
}

type LabelPlan = {
    positions: readonly number[];
    labels: readonly string[];
    kind: 'category' | 'number' | 'date';
    requestedTicks?: number;
};

function fits(
    indices: readonly number[],
    positions: readonly number[],
    widths: readonly number[],
    plotWidth: number
) {
    let previousEnd = -Infinity;

    for (const i of indices) {
        const width = widths[i];
        const centered = positions[i] * plotWidth - width / 2;
        const start = Math.max(0, Math.min(plotWidth - width, centered));

        if (start < previousEnd + 10 || width > plotWidth) {
            return false;
        }

        previousEnd = start + width;
    }

    return true;
}

export function planXLabels({ positions, labels, kind, requestedTicks }: LabelPlan) {
    const n = positions.length;
    const ends = n > 1 ? [0, n - 1] : Array.from(positions.keys());
    const sets = buildNestedTickSets(n, labels, requestedTicks);
    const widths = labels.map(estimateLabelWidth);
    const classes = new Array<string | null>(n).fill(null);
    const capped = widths.map((width) => {
        return Math.min(width, 48);
    });
    const all = sets.at(-1) ?? [];
    const truncateAll =
        kind === 'category' &&
        all.length === n &&
        n > 0 &&
        fits(all, positions, capped, 256) &&
        !fits(all, positions, widths, 256);
    let fallbackClass = '';

    for (const indices of truncateAll ? [all] : sets) {
        const sizes = truncateAll ? capped : widths;
        const always = fits(indices, positions, sizes, 90);
        const breakpoint = CHART_BREAKPOINTS.find(([, width]) => {
            return fits(indices, positions, sizes, width);
        });

        if (!breakpoint) {
            break;
        }

        const [show, hide] = visibility[breakpoint[0]];

        if (classes[0] === null) {
            fallbackClass = always ? 'hidden' : hide;
        }

        for (const i of indices) {
            classes[i] ??= always ? '' : show;
        }
    }

    return { classes, ends, fallbackClass, truncateAll };
}
