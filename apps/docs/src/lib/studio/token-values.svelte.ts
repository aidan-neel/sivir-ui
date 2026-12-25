import { createContext } from 'svelte';
import {
    type AnimationTokenDefinition,
    type AnimationTokenName,
    animationTokenDefinitions,
    type ColorTokenDefinition,
    type ColorTokenName,
    colorTokenDefinitions,
    type DetailTokenDefinition,
    type DetailTokenName,
    formatCssColor,
    formatEm,
    formatMs,
    formatNumber,
    formatPx,
    formatScale,
    type ParsedCssColor,
    parseCssColor,
    parseDurationMs,
    parsePxLength,
    parseScale,
    type SpacingTokenDefinition,
    type SpacingTokenName,
    spacingTokenDefinitions
} from '#lib/studio-advanced-tokens.js';
import type { StudioState } from './studio-state.svelte.js';
import type { AdvancedTokens } from './theme-draft';
import type { TokenRow } from './token-rows';

export type TokenSlider = {
    value: number;
    min: number;
    max: number;
    step: number;
    format: (value: number) => string;
    commit: (value: number) => void;
};

const FLAT_CONTROL_SHADOW = 'inset 0 0 0 var(--border-size) var(--color-border)';
const RADIUS_RATIOS = {
    '--radius-sm': 0.6,
    '--radius-md': 0.8,
    '--radius-lg': 1,
    '--radius-xl': 1.4
} as const;
const radiusNames = Object.keys(RADIUS_RATIOS) as (keyof typeof RADIUS_RATIOS)[];

function without<T extends string>(overrides: Partial<Record<T, string>>, names: readonly T[]) {
    const next = { ...overrides };

    for (const name of names) {
        delete next[name];
    }

    return next;
}

/** Reads and writes single tokens of the draft, falling back to what the page currently renders. */
export class TokenValues {
    #studio: StudioState;
    /** Which mode the document is actually painting. It can lag `studio.mode` by a frame. */
    paintedMode = $state<'light' | 'dark'>('light');

    constructor(studio: StudioState) {
        this.#studio = studio;
    }

    get #tokens() {
        return this.#studio.draft.advancedTokens;
    }

    get #baseTokens() {
        return this.#studio.baseDraft.advancedTokens;
    }

    get #mode() {
        return this.#studio.mode;
    }

    watchPaintedMode() {
        const root = document.documentElement;
        const read = () => {
            this.paintedMode = root.classList.contains('dark') ? 'dark' : 'light';
        };
        const observer = new MutationObserver(read);

        read();
        observer.observe(root, {
            attributes: true,
            attributeFilter: ['class']
        });

        return () => {
            observer.disconnect();
        };
    }

    computed(name: string): string {
        void this.#studio.appliedVersion;

        if (typeof document === 'undefined') {
            return '';
        }

        return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    }

    override(row: TokenRow): string {
        return this.#overrideIn(this.#tokens, row);
    }

    changed(row: TokenRow): boolean {
        return this.override(row) !== this.#overrideIn(this.#baseTokens, row);
    }

    set(row: TokenRow, value: string) {
        const tokens = this.#tokens;
        const name = row.definition.name;

        if (row.bucket === 'color') {
            this.#studio.setTokens({
                ...tokens,
                colors: {
                    ...tokens.colors,
                    [this.#mode]: {
                        ...tokens.colors[this.#mode],
                        [name]: value
                    }
                }
            });
            return;
        }

        if (row.bucket === 'spacing') {
            this.#studio.setTokens({
                ...tokens,
                spacing: {
                    ...tokens.spacing,
                    [name]: value
                }
            });
            return;
        }

        if (row.bucket === 'animation') {
            this.#studio.setTokens({
                ...tokens,
                animation: {
                    ...tokens.animation,
                    [name]: value
                }
            });
            return;
        }

        const scope = this.#scope(row.definition);

        this.#studio.setTokens({
            ...tokens,
            details: {
                ...tokens.details,
                [scope]: {
                    ...tokens.details[scope],
                    [name]: value
                }
            }
        });
    }

    /** Returns the token to what the starting theme gives it. */
    reset(row: TokenRow) {
        const base = this.#overrideIn(this.#baseTokens, row);

        if (base) {
            this.set(row, base);
            return;
        }

        const tokens = this.#tokens;

        if (row.bucket === 'color') {
            this.#studio.setTokens({
                ...tokens,
                colors: {
                    ...tokens.colors,
                    [this.#mode]: without(tokens.colors[this.#mode], [row.definition.name])
                }
            });
            return;
        }

        if (row.bucket === 'spacing') {
            this.#studio.setTokens({
                ...tokens,
                spacing: without(tokens.spacing, [row.definition.name])
            });
            return;
        }

        if (row.bucket === 'animation') {
            this.#studio.setTokens({
                ...tokens,
                animation: without(tokens.animation, [row.definition.name])
            });
            return;
        }

        const scope = this.#scope(row.definition);

        this.#studio.setTokens({
            ...tokens,
            details: {
                ...tokens.details,
                [scope]: without(tokens.details[scope], [row.definition.name])
            }
        });
    }

    get radius(): number {
        const definition = spacingTokenDefinitions.find((item) => item.name === '--radius-lg');

        return definition ? this.#spacing(definition) : 10;
    }

    get radiusChanged(): boolean {
        return radiusNames.some((name) => {
            return this.#tokens.spacing[name] !== this.#baseTokens.spacing[name];
        });
    }

    setRadius(value: number) {
        const spacing = { ...this.#tokens.spacing };

        for (const name of radiusNames) {
            spacing[name] = formatPx(Math.round(value * RADIUS_RATIOS[name]));
        }

        this.#studio.setTokens({
            ...this.#tokens,
            spacing
        });
    }

    resetRadius() {
        const spacing = without(this.#tokens.spacing, radiusNames);

        for (const name of radiusNames) {
            const base = this.#baseTokens.spacing[name];

            if (base) {
                spacing[name] = base;
            }
        }

        this.#studio.setTokens({
            ...this.#tokens,
            spacing
        });
    }

    get sliderStretch(): boolean {
        const raw = this.#tokens.animation['--motion-slider-stretch']?.trim() ?? '';

        return raw === '' || Number.parseFloat(raw) !== 0;
    }

    setSliderStretch(enabled: boolean) {
        const rest = without(this.#tokens.animation, ['--motion-slider-stretch']);

        this.#studio.setTokens({
            ...this.#tokens,
            animation: enabled
                ? rest
                : {
                      ...rest,
                      '--motion-slider-stretch': '0'
                  }
        });
    }

    color(definition: ColorTokenDefinition): ParsedCssColor {
        const override = this.#tokens.colors[this.#mode][definition.name]?.trim();
        const computed = this.paintedMode === this.#mode ? this.computed(definition.name) : '';
        const raw = override || computed || this.#fallback(definition);

        return (
            parseCssColor(raw, this.resolve) ?? {
                hex: '#000000',
                alpha: 1
            }
        );
    }

    /** Whether the color is translucent by design, which is when an opacity control earns its place. */
    hasAlpha(definition: ColorTokenDefinition, alpha: number): boolean {
        return alpha < 0.995 || /transparent|\/\s*[\d.]/.test(this.#fallback(definition));
    }

    setColor(row: TokenRow, hex: string, alpha: number) {
        this.set(row, formatCssColor(hex, alpha));
    }

    animation(definition: AnimationTokenDefinition): string {
        return (
            this.#tokens.animation[definition.name]?.trim() ||
            this.computed(definition.name) ||
            definition.fallback
        );
    }

    /** A shadow group that is switched off in Shape pins its tokens, so they are not editable here. */
    pinnedShadow(name: DetailTokenName): string | null {
        const chrome = this.#studio.draft.chrome;

        if (!chrome.surfaceShadows && (name === '--elevation-1' || name === '--elevation-float')) {
            return 'none';
        }

        if (!chrome.dialogShadows && name === '--elevation-modal') {
            return 'none';
        }

        if (
            !chrome.controlShadows &&
            (name === '--elevation-control' || name === '--elevation-button-outline')
        ) {
            return FLAT_CONTROL_SHADOW;
        }

        return null;
    }

    detail(definition: DetailTokenDefinition): string {
        const pinned = this.pinnedShadow(definition.name);

        if (pinned) {
            return pinned;
        }

        const override = this.#tokens.details[this.#scope(definition)][definition.name]?.trim();

        if (override) {
            return override;
        }

        if (definition.kind === 'shadow' || this.paintedMode !== this.#mode) {
            return this.#fallback(definition);
        }

        return this.computed(definition.name) || this.#fallback(definition);
    }

    slider(row: TokenRow): TokenSlider | null {
        if (row.bucket === 'spacing') {
            return this.#slider(row, row.definition, this.#spacing(row.definition), formatPx);
        }

        if (row.bucket === 'animation') {
            const { kind } = row.definition;

            if (kind === 'ease' || kind === 'origin') {
                return null;
            }

            const raw = this.animation(row.definition);

            if (kind === 'duration') {
                return this.#slider(row, row.definition, parseDurationMs(raw), formatMs);
            }

            if (kind === 'scale' || kind === 'opacity') {
                return this.#slider(row, row.definition, parseScale(raw), formatScale);
            }

            return this.#slider(row, row.definition, parsePxLength(raw, this.resolve), formatPx);
        }

        if (row.bucket === 'detail' && row.definition.kind !== 'shadow') {
            const raw = this.detail(row.definition);

            if (row.definition.kind === 'px') {
                return this.#slider(
                    row,
                    row.definition,
                    parsePxLength(raw, this.resolve),
                    formatPx
                );
            }

            const parsed = Number.parseFloat(raw);

            return this.#slider(
                row,
                row.definition,
                Number.isFinite(parsed) ? parsed : 0,
                row.definition.kind === 'em' ? formatEm : formatNumber
            );
        }

        return null;
    }

    resolve = (name: string): string => {
        const tokens = this.#tokens;
        const override =
            tokens.colors[this.#mode][name as ColorTokenName]?.trim() ||
            tokens.spacing[name as SpacingTokenName]?.trim() ||
            tokens.animation[name as AnimationTokenName]?.trim() ||
            tokens.details[this.#mode][name as DetailTokenName]?.trim() ||
            tokens.details.shared[name as DetailTokenName]?.trim();

        if (override) {
            return override;
        }

        const computed = this.computed(name);

        if (computed) {
            return computed;
        }

        const color = colorTokenDefinitions.find((item) => item.name === name);

        if (color) {
            return this.#fallback(color);
        }

        return (
            spacingTokenDefinitions.find((item) => item.name === name)?.fallback ??
            animationTokenDefinitions.find((item) => item.name === name)?.fallback ??
            ''
        );
    };

    #overrideIn(tokens: AdvancedTokens, row: TokenRow): string {
        if (row.bucket === 'color') {
            return tokens.colors[this.#mode][row.definition.name]?.trim() ?? '';
        }

        if (row.bucket === 'spacing') {
            return tokens.spacing[row.definition.name]?.trim() ?? '';
        }

        if (row.bucket === 'animation') {
            return tokens.animation[row.definition.name]?.trim() ?? '';
        }

        return tokens.details[this.#scope(row.definition)][row.definition.name]?.trim() ?? '';
    }

    #slider(
        row: TokenRow,
        range: Pick<TokenSlider, 'min' | 'max' | 'step'>,
        value: number,
        format: (value: number) => string
    ): TokenSlider {
        return {
            value,
            min: range.min,
            max: range.max,
            step: range.step,
            format,
            commit: (next) => {
                this.set(row, format(next));
            }
        };
    }

    #spacing(definition: SpacingTokenDefinition): number {
        const raw =
            this.#tokens.spacing[definition.name]?.trim() ||
            this.computed(definition.name) ||
            definition.fallback;

        return parsePxLength(raw, this.resolve);
    }

    #scope(definition: DetailTokenDefinition) {
        return definition.scope === 'mode' ? this.#mode : 'shared';
    }

    #fallback(definition: ColorTokenDefinition | DetailTokenDefinition): string {
        if (this.#mode === 'dark' && 'darkFallback' in definition && definition.darkFallback) {
            return definition.darkFallback;
        }

        return definition.fallback;
    }
}

export const [getTokenValues, setTokenValues] = createContext<TokenValues>();
