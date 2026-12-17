const origin = -Math.PI / 2;
const turn = 2 * Math.PI;

type PieOptions = {
    inner?: number;
    padAngle?: number;
    maxHoverScale?: number;
};

function polar(angle: number, radius: number) {
    return {
        x: 500 + radius * Math.cos(angle),
        y: 500 + radius * Math.sin(angle)
    };
}

function coordinates(angle: number, radius: number) {
    const { x, y } = polar(angle, radius);

    return `${x} ${y}`;
}

function arc(start: number, end: number, radius: number) {
    const sweep = end > start ? 1 : 0;
    const span = Math.abs(end - start);
    const target = coordinates(end, radius);

    if (span >= turn) {
        const half = coordinates(start + Math.PI, radius);
        const command = `A${radius} ${radius} 0 0 ${sweep} `;

        return command + half + command + target;
    }

    return `A${radius} ${radius} 0 ${span > Math.PI ? 1 : 0} ${sweep} ${target}`;
}

function slicePath(start: number, end: number, inner: number, outer: number) {
    if (end <= start || inner >= outer) {
        return '';
    }

    const outside = `M${coordinates(start, outer)}${arc(start, end, outer)}`;

    if (!inner) {
        return outside + (end - start >= turn ? 'Z' : 'L500 500Z');
    }

    const join = end - start >= turn ? 'ZM' : 'L';
    const inside = coordinates(end, inner) + arc(end, start, inner);

    return `${outside}${join}${inside}Z`;
}

export function computePieSlices(
    values: readonly (number | null)[],
    { inner = 0, padAngle = 0.018, maxHoverScale = 1.04 }: PieOptions = {}
) {
    const outerRadius = 500 / Math.max(1, maxHoverScale);
    const innerRadius = outerRadius * Math.min(1, Math.max(0, inner));
    const positive = values.map((value) => {
        return value != null && Number.isFinite(value) && value > 0 ? value : 0;
    });
    const largest = positive.reduce((max, value) => {
        return Math.max(max, value);
    }, 0);
    const total = positive.reduce((sum, value) => {
        return sum + value / (largest || 1);
    }, 0);
    let angle = origin;

    return values.map((value, index) => {
        const share = total ? positive[index] / largest / total : 0;
        const sweep = share * turn;
        const pad = total > 1 ? Math.min(Math.max(0, padAngle), sweep / 2) : 0;
        const startAngle = angle + pad / 2;
        const endAngle = angle + sweep - pad / 2;
        const midAngle = angle + sweep / 2;
        angle += sweep;

        return {
            index,
            value,
            share,
            startAngle,
            endAngle,
            midAngle,
            path: slicePath(startAngle, endAngle, innerRadius, outerRadius),
            hoverPath: slicePath(startAngle, endAngle, innerRadius, 500),
            centroid: polar(midAngle, (innerRadius + outerRadius) / 2)
        };
    });
}

type Slice = ReturnType<typeof computePieSlices>[number];

export function hitTestPie(
    dx: number,
    dy: number,
    radius: number,
    slices: readonly Slice[],
    innerRatio: number
): { kind: 'hole' | 'outside' } | { kind: 'slice'; index: number } {
    const distance = Math.hypot(dx, dy);

    if (distance < radius * innerRatio) {
        return { kind: 'hole' };
    }

    if (distance > radius * 1.08) {
        return { kind: 'outside' };
    }

    const angle = Math.atan2(dy, dx);
    let nearest = -1;
    let gap = Infinity;

    for (const slice of slices) {
        if (!slice.share) {
            continue;
        }

        const delta = Math.abs(angle - slice.midAngle) % turn;
        const halfSweep = (slice.endAngle - slice.startAngle) / 2;
        const separation = Math.min(delta, turn - delta) - halfSweep;

        if (separation < gap) {
            nearest = slice.index;
            gap = separation;
        }
    }

    return nearest < 0 ? { kind: 'outside' } : { kind: 'slice', index: nearest };
}
