import type { ChartCurve } from '../types';

type Values = readonly (number | null)[];

function secant(xs: readonly number[], ys: Values, i: number) {
    const h = xs[i + 1] - xs[i];
    const a = ys[i];
    const b = ys[i + 1];

    return h > 0 && a != null && b != null ? (b - a) / h : 0;
}

function interiorSlope(xs: readonly number[], ys: Values, i: number) {
    const left = secant(xs, ys, i - 1);
    const right = secant(xs, ys, i);

    if (left === 0 || Math.sign(left) !== Math.sign(right)) {
        return 0;
    }

    const h0 = xs[i] - xs[i - 1];
    const h1 = xs[i + 1] - xs[i];
    const weighted = (left * h1 + right * h0) / (h0 + h1);

    return Math.sign(left) * Math.min(2 * Math.abs(left), 2 * Math.abs(right), Math.abs(weighted));
}

function slope(xs: readonly number[], ys: Values, i: number): number {
    if (ys[i - 1] != null && ys[i + 1] != null) {
        return interiorSlope(xs, ys, i);
    }

    const direction = ys[i - 1] == null ? 1 : -1;
    const edge = secant(xs, ys, direction === 1 ? i : i - 1);

    if (ys[i + 2 * direction] == null || ys[i + direction] == null) {
        return edge;
    }

    return (3 * edge - interiorSlope(xs, ys, i + direction)) / 2;
}

export function steffenSlopes(xs: readonly number[], ys: readonly number[]) {
    return xs.map((_, i) => {
        return slope(xs, ys, i);
    });
}

export function splitRuns(ys: Values) {
    const runs: number[][] = [];
    let run: number[] = [];

    for (const [i, y] of ys.entries()) {
        if (y == null) {
            run = [];
            continue;
        }

        if (!run.length) {
            runs.push(run);
        }

        run.push(i);
    }

    return runs;
}

function coordinate(fraction: number) {
    return Math.round(fraction * 1e8) / 1e5;
}

function point(x: number, y: number) {
    return `${coordinate(x)} ${coordinate(y)}`;
}

function edgePath(
    xs: readonly number[],
    ys: Values,
    run: number[],
    curve: ChartCurve,
    reverse = false
) {
    const first = run[0];
    let path = (reverse ? 'L' : 'M') + point(xs[first], Number(ys[first]));

    for (let k = 1; k < run.length; k++) {
        const a = run[k - 1];
        const b = run[k];
        const y0 = Number(ys[a]);
        const y1 = Number(ys[b]);
        const end = point(xs[b], y1);

        if (curve === 'step') {
            const mid = coordinate((xs[a] + xs[b]) / 2);
            path += `H${mid}V${coordinate(y1)}H${coordinate(xs[b])}`;
        } else if (curve === 'smooth') {
            const h = (xs[b] - xs[a]) / 3;
            const startControl = point(xs[a] + h, y0 + slope(xs, ys, a) * h);
            const endControl = point(xs[b] - h, y1 - slope(xs, ys, b) * h);
            path += `C${startControl} ${endControl} ${end}`;
        } else {
            path += `L${end}`;
        }
    }

    return path;
}

export function buildLinePath(xs: readonly number[], ys: Values, curve: ChartCurve) {
    const lonePoints: { index: number; x: number; y: number }[] = [];
    let path = '';

    for (const run of splitRuns(ys)) {
        if (run.length === 1) {
            const index = run[0];
            lonePoints.push({
                index,
                x: coordinate(xs[index]),
                y: coordinate(Number(ys[index]))
            });
            continue;
        }

        path += edgePath(xs, ys, run, curve);
    }

    return { path, lonePoints };
}

export function buildAreaPath(
    xs: readonly number[],
    yTops: Values,
    yBases: Values,
    curve: ChartCurve
) {
    const tops = yTops.map((y, i) => {
        return yBases[i] == null ? null : y;
    });
    const bases = yBases.map((y, i) => {
        return yTops[i] == null ? null : y;
    });
    let path = '';

    for (const run of splitRuns(tops)) {
        if (run.length < 2) {
            continue;
        }

        path += edgePath(xs, tops, run, curve);
        path += `${edgePath(xs, bases, run.reverse(), curve, true)}Z`;
    }

    return path;
}

export function evalCurveAtX(
    xs: readonly number[],
    ys: Values,
    curve: ChartCurve,
    x: number
): number | null {
    let lo = 0;
    let hi = xs.length;

    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);

        if (xs[mid] < x) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }

    if (xs[lo] === x) {
        return ys[lo] ?? null;
    }

    const i = lo - 1;
    const a = ys[i];
    const b = ys[lo];

    if (a == null || b == null) {
        return null;
    }

    if (curve === 'step') {
        return x < (xs[i] + xs[lo]) / 2 ? a : b;
    }

    const h = xs[lo] - xs[i];
    const t = (x - xs[i]) / h;

    if (curve === 'linear') {
        return a + (b - a) * t;
    }

    const u = 1 - t;
    const tangent = u * slope(xs, ys, i) - t * slope(xs, ys, lo);

    return a + (b - a) * t * t * (3 - 2 * t) + h * u * t * tangent;
}
