<script lang="ts">
    import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
    import {
        applyLiveThemeCss,
        clearLiveThemeCss,
        getStoredLiveThemeCss
    } from '@sivir-ui/svelte/themes/live';
    import { themeToCss } from '@sivir-ui/svelte/themes/theme';
    import { onMount } from 'svelte';
    import { DEFAULT_FONT, fonts, selectedFont } from '#lib/fonts.svelte.js';

    let {
        revealDelay = 0
    }: {
        /** Milliseconds before the swatches pop in on first paint. */
        revealDelay?: number;
    } = $props();

    const DEFAULT_PRESET = 'sivir';
    const SWATCH_PRESETS = ['sivir', 'profitable', 'inspiration', 'government', 'raven'];
    const SWATCH_STAGGER_MS = 60;
    const REVEAL_DURATION_MS = 650;
    const REVEAL_EASING = 'cubic-bezier(0.23, 1, 0.32, 1)';

    const presets = SWATCH_PRESETS.flatMap((slug) => {
        const preset = builtInThemePresets.find((candidate) => {
            return candidate.slug === slug;
        });

        return preset ? [preset] : [];
    });

    let selection = $state<string | undefined>(DEFAULT_PRESET);

    onMount(() => {
        const storedCss = getStoredLiveThemeCss();

        if (storedCss) {
            selection = presets.find((preset) => {
                return themeToCss(preset) === storedCss;
            })?.slug;
        }

        return () => {
            if (!getStoredLiveThemeCss()) {
                restorePageFont();
            }
        };
    });

    async function revealTheme(slug: string, origin: HTMLElement) {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (reduceMotion || !document.startViewTransition) {
            selectTheme(slug);
            return;
        }

        const bounds = origin.getBoundingClientRect();
        const x = bounds.left + bounds.width / 2;
        const y = bounds.top + bounds.height / 2;
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );
        const root = document.documentElement;

        root.dataset.themeReveal = '';
        const transition = document.startViewTransition(() => {
            selectTheme(slug);
        });

        try {
            await transition.ready;
            root.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`
                    ]
                },
                {
                    duration: REVEAL_DURATION_MS,
                    easing: REVEAL_EASING,
                    pseudoElement: '::view-transition-new(root)'
                }
            );
            await transition.finished;
        } catch (error) {
            // The browser skips a transition when another starts or the tab hides. The theme is
            // already applied by then, so only the circle is lost; anything else is a real failure.
            if (!(error instanceof DOMException && error.name === 'AbortError')) {
                throw error;
            }
        } finally {
            delete root.dataset.themeReveal;
        }
    }

    function selectTheme(slug: string) {
        selection = slug;

        const preset = presets.find((option) => {
            return option.slug === slug;
        });

        if (!preset || preset.slug === DEFAULT_PRESET) {
            clearLiveThemeCss();
            restorePageFont();
            return;
        }

        document.documentElement.style.removeProperty('--font-sans');
        applyLiveThemeCss(themeToCss(preset));
    }

    function restorePageFont() {
        const font =
            fonts.find((entry) => {
                return entry.name === selectedFont.current;
            }) ??
            fonts.find((entry) => {
                return entry.name === DEFAULT_FONT;
            });

        if (font) {
            document.documentElement.style.setProperty('--font-sans', font.family);
        }
    }
</script>

<fieldset
    class="m-0 flex items-center gap-0.5 rounded-full border-0 bg-card p-0.5 shadow-[var(--elevation-button-outline)] motion-safe:[animation:home-pop-in_500ms_cubic-bezier(0.34,1.4,0.64,1)_both]"
    style:animation-delay={`${revealDelay}ms`}
>
    <legend class="sr-only">Theme</legend>
    {#each presets as preset, index (preset.slug)}
        <label
            class="relative grid size-8 place-items-center pointer-coarse:size-11 motion-safe:[animation:home-pop-in_450ms_cubic-bezier(0.34,1.6,0.64,1)_both]"
            style:animation-delay={`${revealDelay + 120 + index * SWATCH_STAGGER_MS}ms`}
        >
            <input
                type="radio"
                name="home-theme"
                value={preset.slug}
                checked={selection === preset.slug}
                onchange={(event) => {
                    void revealTheme(preset.slug, event.currentTarget);
                }}
                class="peer absolute inset-0 m-0 cursor-[var(--ui-cursor-interactive)] appearance-none rounded-full outline-none"
            />
            <span class="sr-only">{preset.name}</span>
            <span
                aria-hidden="true"
                class="pointer-events-none size-5 rounded-full shadow-[inset_0_0_0_var(--border-size)_color-mix(in_srgb,var(--color-foreground)_28%,transparent)] transition-[scale,box-shadow] [transition-duration:var(--motion-duration-hover)] ease-[var(--ease-out)] peer-checked:shadow-[0_0_0_2px_var(--color-card),0_0_0_3.5px_var(--color-foreground)] peer-hover:scale-110 peer-focus-visible:shadow-[0_0_0_2px_var(--color-card),0_0_0_5px_var(--color-ring)] motion-reduce:transition-none"
                style:background-color={preset.brand}
            ></span>
        </label>
    {/each}
</fieldset>
