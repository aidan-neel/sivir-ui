import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
import { type Theme, themeToCss } from '@sivir-ui/svelte/themes/theme';
import uiCss from '@sivir-ui/svelte/ui.css?raw';
import { tokenGroups } from '#lib/token-reference.js';

type Declarations = Map<string, string>;

type Mode = 'light' | 'dark';

export type TokenValue = Record<Mode, string>;

const STAGE = '[data-theme-stage]';
const SKIPPED_TOKENS = /^--(?:color-code|color-chart|code-block|file-diff)-/;
const NESTED_CALC = /calc\(([^()]+)\)/;

function parseDeclarations(body: string): Declarations {
    const declarations: Declarations = new Map();

    for (const match of body.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)) {
        if (!SKIPPED_TOKENS.test(match[1])) {
            declarations.set(match[1], match[2].replace(/\s+/g, ' ').trim());
        }
    }

    return declarations;
}

function blockBody(css: string, opening: string): string {
    const start = css.indexOf(opening);

    if (start === -1) {
        throw new Error(`ui.css has no "${opening}" block.`);
    }

    return css.slice(start + opening.length, css.indexOf('\n}', start));
}

const lightTokens = parseDeclarations(blockBody(uiCss, '\n@theme {'));
const darkTokens = parseDeclarations(blockBody(uiCss, '\n.dark {'));

/** Applies the generated `:root` and `.dark` rules in cascade order for one mode. */
function presetTokens(theme: Theme, mode: Mode): Declarations {
    const rules = [...themeToCss(theme).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => {
        return {
            selector: match[1].replace(/\s+/g, '').trim(),
            body: match[2]
        };
    });
    const selectors =
        mode === 'light'
            ? [[':root', ':root,.dark'], [':root:not(.dark)']]
            : [[':root', ':root,.dark', '.dark']];
    const tokens: Declarations = new Map();

    for (const matching of selectors) {
        for (const rule of rules) {
            if (matching.includes(rule.selector)) {
                for (const [name, value] of parseDeclarations(rule.body)) {
                    tokens.set(name, value);
                }
            }
        }
    }

    return tokens;
}

function rule(selector: string, declarations: Declarations): string {
    const body = [...declarations].map(([name, value]) => `${name}:${value}`).join(';');

    return `${selector}{${body}}`;
}

function changedFrom(tokens: Declarations, ...inherited: Declarations[]): Declarations {
    return new Map(
        [...tokens].filter(([name, value]) => {
            const current = inherited.find((declarations) => declarations.has(name));

            return current?.get(name) !== value;
        })
    );
}

/**
 * Every built-in preset scoped to `[data-theme-stage="<slug>"]`, so several can
 * render on one page whatever theme the page itself uses.
 */
export function themeStageCss(): string {
    const presets = builtInThemePresets.map((theme) => {
        return {
            slug: theme.slug,
            light: presetTokens(theme, 'light'),
            dark: presetTokens(theme, 'dark')
        };
    });
    const base = new Map(lightTokens);

    for (const preset of presets) {
        for (const name of [...preset.light.keys(), ...preset.dark.keys()]) {
            if (!base.has(name)) {
                base.set(name, 'initial');
            }
        }
    }

    const rules = [rule(STAGE, base), rule(`.dark ${STAGE}`, darkTokens)];

    for (const preset of presets) {
        const selector = `[data-theme-stage="${preset.slug}"]`;
        const light = changedFrom(preset.light, base);

        rules.push(
            rule(selector, light),
            rule(`.dark ${selector}`, changedFrom(preset.dark, darkTokens, light, base))
        );
    }

    return rules.join('\n');
}

function evaluate(expression: string): string {
    const [left, operator, right] = expression.trim().split(/\s+/);
    const a = Number.parseFloat(left);
    const b = Number.parseFloat(right);
    const result = operator === '*' ? a * b : a + b;

    return `${Math.round(result * 100) / 100}px`;
}

function hslToHex(value: string): string {
    return value.replace(
        /hsl\(([\d.]+) ([\d.]+)% ([\d.]+)%\)/g,
        (_, hue: string, saturation: string, lightness: string) => {
            const l = Number(lightness) / 100;
            const chroma = (Number(saturation) / 100) * Math.min(l, 1 - l);
            const channels = [0, 8, 4].map((offset) => {
                const k = (offset + Number(hue) / 30) % 12;
                const channel = l - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1));

                return Math.round(channel * 255)
                    .toString(16)
                    .padStart(2, '0');
            });

            return `#${channels.join('')}`;
        }
    );
}

function resolveToken(name: string, mode: Mode): string {
    const declared = (mode === 'dark' ? darkTokens.get(name) : undefined) ?? lightTokens.get(name);

    if (declared === undefined) {
        return '';
    }

    let value = declared.replace(/var\((--[a-z0-9-]+)\)/g, (_, reference: string) => {
        return resolveToken(reference, mode);
    });

    while (NESTED_CALC.test(value)) {
        value = value.replace(NESTED_CALC, (_, expression: string) => evaluate(expression));
    }

    return hslToHex(value)
        .replace(/^color-mix\(in srgb, (#[0-9a-f]+) (\d+)%, transparent\)$/, '$1 at $2%')
        .replace(/^'([^']+)', .+$/, '$1');
}

/** Default values from `ui.css` for the tokens in the reference, resolved for reading. */
export function defaultTokenValues(): Record<string, TokenValue> {
    const names = tokenGroups
        .filter((group) => group.sample !== 'shadow')
        .flatMap((group) => group.tokens.map((token) => token.name));

    return Object.fromEntries(
        names.map((name) => {
            return [
                name,
                {
                    light: resolveToken(name, 'light'),
                    dark: resolveToken(name, 'dark')
                }
            ];
        })
    );
}
