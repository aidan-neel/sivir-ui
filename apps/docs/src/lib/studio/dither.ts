const BAYER = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
];
const GRID = 14;
const PALETTES = [
    ['#1d4ed8', '#93c5fd'],
    ['#ea3a1f', '#fdba74'],
    ['#0f766e', '#99f6e4'],
    ['#7e22ce', '#f0abfc'],
    ['#b45309', '#fde68a'],
    ['#be185d', '#fbcfe8']
] as const;

function hash(seed: string): number {
    let value = 2166136261;

    for (const character of seed) {
        value = Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0;
    }

    return value;
}

/** Draws a two-color dithered gradient that is always the same for the same name. */
export function ditherImage(name: string): string {
    const seed = hash(name);
    const [ink, paper] = PALETTES[seed % PALETTES.length];
    const angle = ((seed >>> 8) % 360) * (Math.PI / 180);
    const cells: string[] = [];

    for (let y = 0; y < GRID; y += 1) {
        for (let x = 0; x < GRID; x += 1) {
            const across = (x + 0.5) / GRID - 0.5;
            const down = (y + 0.5) / GRID - 0.5;
            const shade = 0.5 + across * Math.cos(angle) + down * Math.sin(angle);

            if (shade > (BAYER[y % 4][x % 4] + 0.5) / 16) {
                cells.push(`M${x} ${y}h1v1h-1z`);
            }
        }
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GRID} ${GRID}" shape-rendering="crispEdges"><path fill="${paper}" d="M0 0h${GRID}v${GRID}H0z"/><path fill="${ink}" d="${cells.join('')}"/></svg>`;

    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
