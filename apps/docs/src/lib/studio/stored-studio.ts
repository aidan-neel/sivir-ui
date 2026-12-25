import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
import { loadStudioTheme, saveStudioTheme } from '@sivir-ui/svelte/themes/live';
import {
    DEFAULT_THEME,
    type InteractiveCursor,
    type Theme,
    type ThemeFontWeight
} from '@sivir-ui/svelte/themes/theme';
import {
    type BrandColors,
    clampHeaderSize,
    type FoundationPalette,
    type RoleWeights,
    type StudioDraft,
    themeAxes,
    themeToDraft
} from './theme-draft';

type LegacyPalette = Partial<FoundationPalette> & {
    muted?: string;
};

type LegacyTokenMap = Record<string, string | undefined>;

type LegacyStudioExtensions = {
    presetSlug?: string;
    headerSize?: number;
    headerWeight?: ThemeFontWeight;
    roleWeights?: Partial<RoleWeights>;
    brandColors?: Partial<BrandColors>;
    foundationColors?: {
        light?: LegacyPalette;
        dark?: LegacyPalette;
    };
    advancedTokens?: {
        colors?: {
            light?: LegacyTokenMap;
            dark?: LegacyTokenMap;
        };
        spacing?: LegacyTokenMap;
        animation?: LegacyTokenMap;
        details?: {
            light?: LegacyTokenMap;
            dark?: LegacyTokenMap;
            shared?: LegacyTokenMap;
        };
    };
    shadows?: boolean;
    surfaceShadows?: boolean;
    controlShadows?: boolean;
    dialogShadows?: boolean;
    travelingHighlight?: boolean;
    primaryStroke?: boolean;
    interactiveCursor?: InteractiveCursor;
};

export type StoredStudio = {
    base: Theme;
    draft: StudioDraft;
};

const LEGACY_EXTENSIONS_KEY = 'sivir-studio-extensions-v1';
const STUDIO_META_KEY = 'sivir-studio-meta-v2';
const EDIT_TOKEN_KEY_PREFIX = 'sivir-studio-edit-token-v1:';

export function presetBySlug(slug: string): Theme | undefined {
    return builtInThemePresets.find((preset) => preset.slug === slug);
}

/** Names the draft after `source`, so an edited preset still exports under the preset it started from. */
export function withIdentity(draft: StudioDraft, source: Theme): StudioDraft {
    return {
        ...draft,
        theme: {
            ...themeAxes(draft.theme),
            slug: source.slug,
            name: source.name,
            description: source.description,
            ...(source.publisher
                ? {
                      publisher: source.publisher
                  }
                : {})
        }
    };
}

function readJson(key: string): unknown {
    const raw = localStorage.getItem(key);
    if (!raw) {
        return null;
    }

    try {
        return JSON.parse(raw);
    } catch {
        localStorage.removeItem(key);

        return null;
    }
}

function cleanLegacyTokens(map: LegacyTokenMap | undefined): Record<string, string> {
    const clean: Record<string, string> = {};

    for (const [name, value] of Object.entries(map ?? {})) {
        if (name !== '--color-muted' && value?.trim()) {
            clean[name] = value;
        }
    }

    return clean;
}

function withoutMuted(palette: LegacyPalette | undefined): Partial<FoundationPalette> {
    const { muted: _muted, ...rest } = palette ?? {};

    return rest;
}

function mergeLegacyExtensions(draft: StudioDraft, value: LegacyStudioExtensions): StudioDraft {
    const shadowsOff = value.shadows === false;
    const legacyShadow = (flag: boolean | undefined, current: boolean) => {
        if (typeof flag === 'boolean') {
            return flag;
        }

        return shadowsOff ? false : current;
    };

    return {
        ...draft,
        brandColors: {
            light: value.brandColors?.light ?? draft.brandColors.light,
            dark: value.brandColors?.dark ?? draft.brandColors.dark
        },
        foundationColors: {
            light: {
                ...draft.foundationColors.light,
                ...withoutMuted(value.foundationColors?.light)
            },
            dark: {
                ...draft.foundationColors.dark,
                ...withoutMuted(value.foundationColors?.dark)
            }
        },
        headerSize: clampHeaderSize(value.headerSize ?? draft.headerSize),
        headerWeight: value.headerWeight ?? draft.headerWeight,
        roleWeights: {
            ...draft.roleWeights,
            ...value.roleWeights
        },
        advancedTokens: {
            colors: {
                light: {
                    ...draft.advancedTokens.colors.light,
                    ...cleanLegacyTokens(value.advancedTokens?.colors?.light)
                },
                dark: {
                    ...draft.advancedTokens.colors.dark,
                    ...cleanLegacyTokens(value.advancedTokens?.colors?.dark)
                }
            },
            spacing: {
                ...draft.advancedTokens.spacing,
                ...cleanLegacyTokens(value.advancedTokens?.spacing)
            },
            animation: {
                ...draft.advancedTokens.animation,
                ...cleanLegacyTokens(value.advancedTokens?.animation)
            },
            details: {
                light: {
                    ...draft.advancedTokens.details.light,
                    ...cleanLegacyTokens(value.advancedTokens?.details?.light)
                },
                dark: {
                    ...draft.advancedTokens.details.dark,
                    ...cleanLegacyTokens(value.advancedTokens?.details?.dark)
                },
                shared: {
                    ...draft.advancedTokens.details.shared,
                    ...cleanLegacyTokens(value.advancedTokens?.details?.shared)
                }
            }
        },
        chrome: {
            surfaceShadows: legacyShadow(value.surfaceShadows, draft.chrome.surfaceShadows),
            controlShadows: legacyShadow(value.controlShadows, draft.chrome.controlShadows),
            dialogShadows: legacyShadow(value.dialogShadows, draft.chrome.dialogShadows),
            travelingHighlight: value.travelingHighlight ?? draft.chrome.travelingHighlight,
            fancySwap: draft.chrome.fancySwap,
            primaryStroke: value.primaryStroke ?? draft.chrome.primaryStroke,
            interactiveCursor: value.interactiveCursor ?? draft.chrome.interactiveCursor,
            triggerDistance: draft.chrome.triggerDistance
        }
    };
}

export function readEditTokens(): ReadonlySet<string> {
    const slugs = new Set<string>();

    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);

        if (key?.startsWith(EDIT_TOKEN_KEY_PREFIX) && localStorage.getItem(key)) {
            slugs.add(key.slice(EDIT_TOKEN_KEY_PREFIX.length));
        }
    }

    return slugs;
}

/** Reads the draft left by the last visit, migrating the pre-v2 storage format when it is still there. */
export function readStoredStudio(): StoredStudio | null {
    const stored = loadStudioTheme();
    const legacy = readJson(LEGACY_EXTENSIONS_KEY) as LegacyStudioExtensions | null;
    const meta = readJson(STUDIO_META_KEY) as { presetSlug?: unknown } | null;
    const presetSlug = typeof meta?.presetSlug === 'string' ? meta.presetSlug : legacy?.presetSlug;
    const base = (presetSlug ? presetBySlug(presetSlug) : undefined) ?? DEFAULT_THEME;

    if (!stored && !legacy) {
        return base === DEFAULT_THEME
            ? null
            : {
                  base,
                  draft: themeToDraft(base)
              };
    }

    const themed = themeToDraft(stored ?? base);
    const draft = legacy ? mergeLegacyExtensions(themed, legacy) : themed;

    return {
        base,
        draft: readEditTokens().has(draft.theme.slug) ? draft : withIdentity(draft, base)
    };
}

export function saveStudio(theme: Theme, presetSlug: string) {
    saveStudioTheme(theme);
    localStorage.setItem(
        STUDIO_META_KEY,
        JSON.stringify({
            presetSlug
        })
    );
    localStorage.removeItem(LEGACY_EXTENSIONS_KEY);
}
