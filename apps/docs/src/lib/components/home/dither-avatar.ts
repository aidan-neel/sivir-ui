type Stops = [string, string, string];

const GRID = 14;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Three color stops blended with an ordered dither, as an inline SVG image. */
export function ditherAvatar(stops: Stops) {
    const paths = ['', '', ''];

    for (let y = 0; y < GRID; y += 1) {
        for (let x = 0; x < GRID; x += 1) {
            const gradient = ((x * 0.8 + y * 0.35) / (GRID * 1.15)) * 2;
            const threshold = (BAYER[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.9;
            const stop = Math.max(0, Math.min(2, Math.round(gradient + threshold)));
            paths[stop] += `M${x} ${y}h1v1h-1z`;
        }
    }

    const shapes = paths.map((path, index) => `<path fill="${stops[index]}" d="${path}"/>`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GRID} ${GRID}" shape-rendering="crispEdges">${shapes.join('')}</svg>`;

    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
