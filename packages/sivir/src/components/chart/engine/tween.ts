import type { ChartX } from '../types';

export function planDataTransition(
    prevXKeys: readonly ChartX[],
    nextXKeys: readonly ChartX[],
    pointCount: number,
    reducedMotion: boolean
): 'jump' | 'morph' | 'crossfade' {
    if (reducedMotion || pointCount > 2000 || prevXKeys.length === 0) {
        return 'jump';
    }

    const remaining = new Map<string | number, number>();

    for (const x of prevXKeys) {
        const key = x.valueOf();
        remaining.set(key, (remaining.get(key) ?? 0) + 1);
    }

    let matches = 0;

    for (const x of nextXKeys) {
        const key = x.valueOf();
        const count = remaining.get(key) ?? 0;

        if (count > 0) {
            matches++;
            remaining.set(key, count - 1);
        }
    }

    const smaller = Math.min(prevXKeys.length, nextXKeys.length);

    return smaller && matches * 2 >= smaller ? 'morph' : 'crossfade';
}

export function easeCubicOut(t: number) {
    return 1 - (1 - t) ** 3;
}

export function lerp(a: number, b: number, t: number) {
    return a + (b - a) * t;
}

export function lerpNullable(a: number | null, b: number | null, t: number) {
    if (a == null || b == null) {
        return t < 1 ? a : b;
    }

    return lerp(a, b, t);
}
