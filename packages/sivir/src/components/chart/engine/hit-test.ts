type CartesianHit = {
    pointerPos: number;
    plotSize: number;
    positions: readonly number[];
    currentIndex: number | null;
    mode: 'point' | 'band';
};

export function hitTestCartesian({
    pointerPos,
    plotSize,
    positions,
    currentIndex
}: CartesianHit): number | null {
    if (!positions.length || plotSize <= 0) {
        return null;
    }

    const pointer = Math.max(0, Math.min(plotSize, pointerPos));
    const direction = positions[0] > positions[positions.length - 1] ? -1 : 1;
    let lo = 0;
    let hi = positions.length - 1;

    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        const boundary = ((positions[mid] + positions[mid + 1]) * plotSize) / 2;

        if ((pointer - boundary) * direction < 0) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    if (currentIndex == null || positions[currentIndex] == null || currentIndex === lo) {
        return lo;
    }

    const current = positions[currentIndex] * plotSize;
    const delta = positions[lo] * plotSize - current;
    const margin = Math.min(3, Math.abs(delta) * 0.1);
    const travel = (pointer - current) * Math.sign(delta);

    return travel > Math.abs(delta) / 2 + margin ? lo : currentIndex;
}

type SeriesHit = {
    pointerY: number;
    plotHeight: number;
    seriesYFractions: ReadonlyMap<string, number | null>;
    currentSeriesKey: string | null;
    thresholdPx?: number;
    takeoverMarginPx?: number;
};

export function findNearestSeries({
    pointerY,
    plotHeight,
    seriesYFractions,
    currentSeriesKey,
    thresholdPx = 24,
    takeoverMarginPx = 4
}: SeriesHit) {
    let best: string | null = null;
    let bestDistance = Infinity;
    let currentDistance = Infinity;

    for (const [key, fraction] of seriesYFractions) {
        if (fraction == null) {
            continue;
        }

        const distance = Math.abs(pointerY - fraction * plotHeight);

        if (key === currentSeriesKey) {
            currentDistance = distance;
        }

        if (distance < bestDistance) {
            best = key;
            bestDistance = distance;
        }
    }

    if (currentDistance <= thresholdPx && currentDistance - bestDistance < takeoverMarginPx) {
        return currentSeriesKey;
    }

    return bestDistance <= thresholdPx ? best : null;
}
