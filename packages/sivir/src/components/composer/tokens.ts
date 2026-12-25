import type { ComposerContextSegment } from '.';

export type TokenSpan = {
    label: string;
    tokens: number;
    color: string;
    /** Where the span begins and ends, as a percentage of the limit. */
    start: number;
    end: number;
};

const SPAN_COLORS = [
    'var(--color-primary)',
    'var(--color-chart-2)',
    'var(--color-chart-6)',
    'color-mix(in srgb, var(--color-foreground) 40%, transparent)',
    'var(--color-chart-4)',
    'var(--color-chart-3)'
];

/** Shortens a token count: 850, 76k, 1.2M. */
export function formatTokens(tokens: number) {
    const rounded = Math.max(0, Math.round(tokens));

    if (rounded < 1000) {
        return String(rounded);
    }

    const thousands = Math.round(rounded / 1000);

    if (thousands < 1000) {
        return `${thousands}k`;
    }

    return `${Number((rounded / 1_000_000).toFixed(1))}M`;
}

/** Lays segments end to end along the limit. */
export function toSpans(segments: readonly ComposerContextSegment[], limit: number): TokenSpan[] {
    const size = Math.max(limit, 1);
    let total = 0;

    return segments.map((segment, index) => {
        const start = Math.min((total / size) * 100, 100);

        total += Math.max(segment.tokens, 0);

        return {
            label: segment.label,
            tokens: segment.tokens,
            color: segment.color ?? SPAN_COLORS[index % SPAN_COLORS.length],
            start,
            end: Math.min((total / size) * 100, 100)
        };
    });
}
