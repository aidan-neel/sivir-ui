import { type Theme, themeToCss } from '@sivir-ui/svelte/themes/theme';

export const SCOPED_STYLE_ID = 'studio-scoped-themes';

const LIVE_STYLE_ID = 'sivir-live-theme-style';
const ROOT_PATTERN = /^(:root|:host|\.dark|:root:not\(\.dark\))$/;

/**
 * Points a root selector at a scope class. Every variant keeps the specificity it had at the root,
 * so the cascade between the stylesheet and a theme resolves the same way inside the scope.
 */
export function scopeSelector(selector: string, scope: string): string {
    const scoped = selector
        .split(',')
        .map((part) => part.trim())
        .filter((part) => ROOT_PATTERN.test(part) && part !== ':host')
        .map((part) => {
            if (part === '.dark') {
                return `:where(.dark) .${scope}`;
            }

            if (part === ':root:not(.dark)') {
                return `:where(:root:not(.dark)) .${scope}.${scope}`;
            }

            return `.${scope}`;
        });

    return [...new Set(scoped)].join(', ');
}

export function scopeCss(css: string, scope: string): string {
    return css.replace(/(^|\})\s*([^{}]+)\{/g, (_match, close: string, selector: string) => {
        return `${close}\n${scopeSelector(selector.trim(), scope)} {`;
    });
}

function customProperties(style: CSSStyleDeclaration): string {
    return Array.from(style)
        .filter((name) => name.startsWith('--'))
        .map((name) => `${name}: ${style.getPropertyValue(name)};`)
        .join(' ');
}

type RootRules = {
    layered: string[];
    unlayered: string[];
};

function collect(rules: CSSRuleList, layered: boolean, found: RootRules) {
    for (const rule of rules) {
        if (rule instanceof CSSStyleRule) {
            const isRoot = rule.selectorText.split(',').some((part) => {
                return ROOT_PATTERN.test(part.trim());
            });
            const declarations = isRoot ? customProperties(rule.style) : '';

            if (declarations) {
                found[layered ? 'layered' : 'unlayered'].push(
                    `${rule.selectorText} { ${declarations} }`
                );
            }

            continue;
        }

        if (rule instanceof CSSLayerBlockRule) {
            collect(rule.cssRules, true, found);
            continue;
        }

        if (rule instanceof CSSMediaRule) {
            if (window.matchMedia(rule.conditionText).matches) {
                collect(rule.cssRules, layered, found);
            }

            continue;
        }

        if (rule instanceof CSSSupportsRule) {
            collect(rule.cssRules, layered, found);
        }
    }
}

/** The custom properties the page declares on its root, without the live theme. */
export function readRootCss(): RootRules {
    const found: RootRules = {
        layered: [],
        unlayered: []
    };

    for (const sheet of document.styleSheets) {
        const { ownerNode } = sheet;

        if (
            ownerNode instanceof Element &&
            [LIVE_STYLE_ID, SCOPED_STYLE_ID].includes(ownerNode.id)
        ) {
            continue;
        }

        try {
            collect(sheet.cssRules, false, found);
        } catch {
            // A cross-origin font sheet throws when read, and it declares no custom properties.
        }
    }

    return found;
}

/**
 * Renders `theme` for one class instead of the whole page. Root declarations are repeated on the
 * scope because a custom property that references another one is resolved where it is declared.
 */
export function scopedThemeCss(root: RootRules, theme: Theme, scope: string): string {
    return [
        `@layer theme { ${scopeCss(root.layered.join('\n'), scope)} }`,
        scopeCss(root.unlayered.join('\n'), scope),
        scopeCss(themeToCss(theme), scope)
    ].join('\n');
}
