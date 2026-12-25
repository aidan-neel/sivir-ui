import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
import { DEFAULT_THEME, parseTheme, themeToCss } from '@sivir-ui/svelte/themes/theme';
import { describe, expect, it } from 'vitest';

const css = readFileSync(resolve(process.cwd(), '../../packages/sivir/src/ui.css'), 'utf8');

function rulesFor(selector: string) {
    return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
        .filter((rule) => {
            return rule[1].includes(selector);
        })
        .map((rule) => {
            return rule[2];
        })
        .join('\n');
}

describe('flat surfaces', () => {
    it.each(['.sivir-card-frame', '.sivir-modal-frame', '.sivir-inset-frame'])(
        'draws %s as one bordered surface with no gap inside the border',
        (selector) => {
            const rules = rulesFor(selector);

            expect(rules).toContain('border: var(--border-size) solid var(--color-border)');
            expect(rules).not.toMatch(/padding|gap|box-shadow/);
        }
    );

    it('ignores the retired paneling flags instead of rejecting the theme', () => {
        const theme = {
            ...DEFAULT_THEME,
            chrome: {
                menuPaneling: true,
                surfacePaneling: true
            }
        };

        expect(parseTheme(theme).chrome).toBeUndefined();
        expect(themeToCss(theme)).toBe(themeToCss(DEFAULT_THEME));
    });

    it('lets no preset restyle the shared surfaces', () => {
        for (const theme of builtInThemePresets) {
            expect(themeToCss(theme)).not.toContain('-frame');
        }
    });
});
