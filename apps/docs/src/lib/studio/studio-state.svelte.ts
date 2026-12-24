import { applyLiveThemeCss } from '@sivir-ui/svelte/themes/live';
import {
    DEFAULT_THEME,
    type Theme,
    type ThemeFontWeight,
    themeToCss
} from '@sivir-ui/svelte/themes/theme';
import { mode } from 'mode-watcher';
import { createContext, untrack } from 'svelte';
import {
    commitSnapshot,
    createHistory,
    type DraftHistory,
    type DraftSnapshot,
    redoHistory,
    undoHistory
} from './draft-history';
import {
    presetBySlug,
    readEditTokens,
    readStoredStudio,
    saveStudio,
    withIdentity
} from './stored-studio';
import { cssChanges, type StudioMode } from './studio-chrome';
import { type FontRole, fontRoles } from './studio-fonts';
import {
    type AdvancedTokens,
    draftToTheme,
    type FoundationPalette,
    type RoleWeights,
    type StudioChrome,
    type StudioDraft,
    sameThemeDesign,
    themeToDraft
} from './theme-draft';

const HISTORY_DELAY = 400;
const THEME_SWAP_DURATION = 320;

/** The theme being edited, what it started from, and the undo history between them. */
export class StudioState {
    draft = $state.raw<StudioDraft>(themeToDraft(DEFAULT_THEME));
    base = $state.raw<Theme>(DEFAULT_THEME);
    ready = $state(false);
    /** Bumps after every write to the live stylesheet, so readers of computed values rerun. */
    appliedVersion = $state(0);

    #history = $state.raw<DraftHistory>(
        createHistory({
            draft: this.draft,
            base: this.base
        })
    );
    #historyTimer: ReturnType<typeof setTimeout> | undefined;
    #swapTimer: ReturnType<typeof setTimeout> | undefined;
    #swapFrame = 0;
    #crossfadeNext = false;

    readonly mode = $derived<StudioMode>(mode.current === 'dark' ? 'dark' : 'light');
    readonly theme = $derived(draftToTheme(this.draft));
    readonly baseDraft = $derived(themeToDraft(this.base));
    readonly css = $derived(themeToCss(this.theme));
    readonly baseCss = $derived(themeToCss(draftToTheme(this.baseDraft)));
    readonly changeCount = $derived(cssChanges(this.css, this.baseCss).count);
    readonly dirty = $derived(!sameThemeDesign(this.theme, draftToTheme(this.baseDraft)));
    readonly canUndo = $derived(this.#history.past.length > 0);
    readonly canRedo = $derived(this.#history.future.length > 0);
    readonly presetName = $derived(presetBySlug(this.base.slug)?.name ?? this.base.name);

    restore() {
        const stored = readStoredStudio();

        if (stored) {
            this.base = stored.base;
            this.draft = stored.draft;
        }

        this.#history = createHistory(this.#snapshot());
        this.ready = true;
    }

    destroy() {
        clearTimeout(this.#historyTimer);
        clearTimeout(this.#swapTimer);
        cancelAnimationFrame(this.#swapFrame);
        document.documentElement.removeAttribute('data-theme-swap');
    }

    /** Writes the draft to the page and to storage. Preset switches and undo crossfade; edits do not. */
    apply() {
        const css = this.css;
        const crossfade = this.#crossfadeNext;

        this.#crossfadeNext = false;
        document.documentElement.style.removeProperty('--font-sans');

        if (crossfade) {
            this.#startCrossfade();
        }

        applyLiveThemeCss(css);
        saveStudio(this.theme, this.base.slug);
        untrack(() => {
            this.appliedVersion += 1;
        });
    }

    scheduleHistory() {
        clearTimeout(this.#historyTimer);
        this.#historyTimer = setTimeout(() => {
            this.#commit();
        }, HISTORY_DELAY);
    }

    undo() {
        this.#commit();
        this.#travel(undoHistory(this.#history));
    }

    redo() {
        this.#commit();
        this.#travel(redoHistory(this.#history));
    }

    reset() {
        this.#replace(this.base, themeToDraft(this.base));
    }

    selectPreset(slug: string) {
        const preset = presetBySlug(slug);

        if (preset) {
            this.#replace(preset, themeToDraft(preset));
        }
    }

    /** Loads a published theme. Only its author, who holds the edit token, keeps its identity. */
    loadTheme(theme: Theme) {
        const draft = themeToDraft(theme);

        this.#replace(
            theme,
            readEditTokens().has(theme.slug) ? draft : withIdentity(draft, this.draft.theme)
        );
    }

    rebase(theme: Theme) {
        this.base = theme;
    }

    setBrand(value: string) {
        const brandColors = {
            ...this.draft.brandColors,
            [this.mode]: value.toLowerCase()
        };

        this.draft = {
            ...this.draft,
            brandColors,
            theme: {
                ...this.draft.theme,
                brand: brandColors.light
            }
        };
    }

    setFoundation(key: keyof FoundationPalette, value: string) {
        this.draft = {
            ...this.draft,
            foundationColors: {
                ...this.draft.foundationColors,
                [this.mode]: {
                    ...this.draft.foundationColors[this.mode],
                    [key]: value.toLowerCase()
                }
            }
        };
    }

    setFont(role: FontRole, value: string) {
        this.draft = {
            ...this.draft,
            theme: {
                ...this.draft.theme,
                [fontRoles[role].key]: value
            }
        };
    }

    setHeaderSize(headerSize: number) {
        this.draft = {
            ...this.draft,
            headerSize
        };
    }

    setHeaderWeight(headerWeight: ThemeFontWeight) {
        this.draft = {
            ...this.draft,
            headerWeight
        };
    }

    setRoleWeight(role: keyof RoleWeights, weight: ThemeFontWeight) {
        this.draft = {
            ...this.draft,
            roleWeights: {
                ...this.draft.roleWeights,
                [role]: weight
            }
        };
    }

    setChrome(chrome: Partial<StudioChrome>) {
        this.draft = {
            ...this.draft,
            chrome: {
                ...this.draft.chrome,
                ...chrome
            }
        };
    }

    setTokens(advancedTokens: AdvancedTokens) {
        this.draft = {
            ...this.draft,
            advancedTokens
        };
    }

    #snapshot(): DraftSnapshot {
        return {
            draft: this.draft,
            base: this.base
        };
    }

    #commit() {
        clearTimeout(this.#historyTimer);
        this.#history = commitSnapshot(this.#history, this.#snapshot());
    }

    #replace(base: Theme, draft: StudioDraft) {
        this.#commit();
        this.#crossfadeNext = true;
        this.base = base;
        this.draft = draft;
        this.#commit();
    }

    #travel(next: DraftHistory) {
        if (next === this.#history) {
            return;
        }

        this.#history = next;
        this.#crossfadeNext = true;
        this.base = next.present.base;
        this.draft = next.present.draft;
    }

    #startCrossfade() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        const root = document.documentElement;

        clearTimeout(this.#swapTimer);
        cancelAnimationFrame(this.#swapFrame);
        root.setAttribute('data-theme-swap', '');
        this.#swapFrame = requestAnimationFrame(() => {
            this.#swapFrame = requestAnimationFrame(() => {
                this.#swapTimer = setTimeout(() => {
                    root.removeAttribute('data-theme-swap');
                }, THEME_SWAP_DURATION);
            });
        });
    }
}

export const [getStudio, setStudio] = createContext<StudioState>();
