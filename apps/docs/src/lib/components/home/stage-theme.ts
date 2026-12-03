import {
    governmentTheme,
    profitableTheme,
    sivirTheme
} from '@sivir-ui/svelte/themes/builtin-presets';
import { type Theme, themeToCss } from '@sivir-ui/svelte/themes/theme';

export type StagePresetSlug = 'sivir' | 'profitable' | 'government';

export type StagePreset = {
    slug: StagePresetSlug;
    name: string;
    style: string;
    swatch: string;
};

type PresetSource = {
    slug: StagePresetSlug;
    theme: Theme;
    darkSurface: `${number}%`;
};

type Mode = 'light' | 'dark';
type TokenMap = Map<string, string>;

const colorTokens = [
    'background',
    'card',
    'secondary',
    'border',
    'foreground',
    'foreground-muted',
    'primary',
    'primary-hover',
    'primary-stroke',
    'on-primary',
    'button-foreground'
] as const;
const surfaceTokens = ['surface', 'rail'] as const;
const radiusTokens = ['sm', 'md', 'lg', 'xl'] as const;

const selectorModes: Record<string, readonly Mode[]> = {
    ':root,\n.dark': ['light', 'dark'],
    ':root': ['light', 'dark'],
    ':root:not(.dark)': ['light'],
    '.dark': ['dark']
};

const transitionStyle = `transition: ${[
    ...[...colorTokens, ...surfaceTokens].map((token) => `--stage-${token} 200ms ease`),
    ...radiusTokens.map((token) => `--stage-radius-${token} 480ms cubic-bezier(0.45, 0, 0.1, 1)`)
].join(', ')}`;

function readTokens(theme: Theme): Record<Mode, TokenMap> {
    const tokens: Record<Mode, TokenMap> = {
        light: new Map(),
        dark: new Map()
    };

    for (const [, selector, body] of themeToCss(theme).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        const modes = selectorModes[selector.trim()] ?? [];

        for (const [, name, value] of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
            for (const mode of modes) {
                tokens[mode].set(name, value.trim());
            }
        }
    }

    return tokens;
}

function createPreset({ slug, theme, darkSurface }: PresetSource): StagePreset {
    const { light, dark } = readTokens(theme);

    function value(map: TokenMap, name: string) {
        const token = map.get(name);

        if (token === undefined) {
            throw new Error(
                `The ${theme.name} preset has no ${name}. Set it in builtin-presets.ts, or remove it from the homepage stage tokens.`
            );
        }

        return token;
    }

    function color(name: string) {
        return `light-dark(${value(light, name)}, ${value(dark, name)})`;
    }

    const colors = colorTokens.flatMap((token) => [
        `--stage-${token}: ${color(`--color-${token}`)}`,
        `--color-${token}: var(--stage-${token})`
    ]);
    const lightCard = value(light, '--color-card');
    const darkCard = value(dark, '--color-card');
    const lightGround = value(light, '--color-background');
    const darkGround = value(dark, '--color-background');
    const lightStep = value(light, '--color-secondary');
    const surfaces = [
        `--stage-surface: light-dark(${lightCard}, color-mix(in srgb, ${darkCard} ${darkSurface}, ${darkGround}))`,
        `--stage-rail: light-dark(color-mix(in srgb, ${lightGround} 75%, ${lightStep}), color-mix(in srgb, ${darkCard} 25%, ${darkGround}))`
    ];
    const radii = radiusTokens.flatMap((token) => [
        `--stage-radius-${token}: ${value(light, `--radius-${token}`)}`,
        `--radius-${token}: var(--stage-radius-${token})`
    ]);

    return {
        slug,
        name: theme.name,
        style: [...colors, ...surfaces, ...radii, transitionStyle].join('; '),
        swatch: `background-color: ${color('--color-primary')}; border-radius: ${value(light, '--radius-sm')}`
    };
}

export const stagePresets: readonly StagePreset[] = [
    createPreset({
        slug: 'sivir',
        theme: sivirTheme,
        darkSurface: '60%'
    }),
    createPreset({
        slug: 'profitable',
        theme: profitableTheme,
        darkSurface: '100%'
    }),
    createPreset({
        slug: 'government',
        theme: governmentTheme,
        darkSurface: '100%'
    })
];

let registered = false;

/** Types the scoped tokens, so a preset change interpolates every token on one clock. */
export function registerStageTokens() {
    if (registered || !('registerProperty' in CSS)) {
        return;
    }

    registered = true;

    const properties = [
        ...[...colorTokens, ...surfaceTokens].map((token) => ({
            name: `--stage-${token}`,
            syntax: '<color>',
            initialValue: 'transparent'
        })),
        ...radiusTokens.map((token) => ({
            name: `--stage-radius-${token}`,
            syntax: '<length>',
            initialValue: '0px'
        }))
    ];

    for (const property of properties) {
        try {
            CSS.registerProperty({
                ...property,
                inherits: true
            });
        } catch (error) {
            if (!(error instanceof DOMException && error.name === 'InvalidModificationError')) {
                throw error;
            }
        }
    }
}
