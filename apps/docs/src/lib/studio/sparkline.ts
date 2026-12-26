/** Points for an SVG polyline that fits `values` into a box. */
export function sparkline(values: number[], width: number, height: number): string {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const span = max - min || 1;
    const step = width / (values.length - 1);

    return values
        .map((value, index) => {
            const x = index * step;
            const y = height - ((value - min) / span) * (height - 4) - 2;

            return `${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join(' ');
}
