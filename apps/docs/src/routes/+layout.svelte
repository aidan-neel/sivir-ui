<script lang="ts">
    import { Toaster } from '@sivir-ui/svelte/components/toast';
    import { getStoredLiveThemeCss, hydrateLiveThemeCss } from '@sivir-ui/svelte/themes/live';
    import { ModeWatcher } from 'mode-watcher';
    import DocsToolbar from '#lib/components/docs/docs-toolbar.svelte';
    import DocsShell from '#lib/components/docs/shell/docs-shell.svelte';
    import '@sivir-ui/svelte/ui.css';
    import '../app.css';
    import '../sivir-theme.css';
    import { onMount, type Snippet } from 'svelte';
    import { trackGitHubClick, trackPageView } from '#lib/analytics.js';
    import { DEFAULT_FONT, fonts, selectedFont } from '#lib/fonts.svelte.js';
    import {
        startVercelObservability,
        type VercelObservability
    } from '#lib/vercel-observability.js';
    import { dev } from '$app/env';
    import { afterNavigate } from '$app/navigation';
    import { page } from '$app/state';

    import type { LayoutData } from './$types';

    const { children, data }: { children: Snippet; data: LayoutData } = $props();

    const isHome = $derived(page.url.pathname === '/');
    const isShellPage = $derived(isHome || page.url.pathname.startsWith('/themes'));
    const isDocs = $derived(page.url.pathname.startsWith('/docs'));
    const isThemeStudio = $derived(page.url.pathname.startsWith('/studio'));
    const isBlockPreview = $derived(page.route.id === '/blocks/[block]');

    // `--font-header` defaults to `var(--font-sans)`, so one custom property re-skins every page.
    $effect(() => {
        if (getStoredLiveThemeCss()) {
            document.documentElement.style.removeProperty('--font-sans');
            return;
        }
        const font =
            fonts.find((entry) => entry.name === selectedFont.current) ??
            fonts.find((entry) => entry.name === DEFAULT_FONT);
        if (font) document.documentElement.style.setProperty('--font-sans', font.family);
    });

    let observability: VercelObservability | undefined;

    onMount(() => {
        hydrateLiveThemeCss();

        if (isBlockPreview) {
            return;
        }

        observability = startVercelObservability({
            isDevelopment: dev,
            route: page.route.id
        });
    });

    let docsScrollEl = $state<HTMLElement>();

    afterNavigate(({ shallow, type }) => {
        // SvelteKit 3 runs this for shallow routing too, which only updates query parameters.
        if (shallow && type === 'goto') {
            return;
        }

        if (isBlockPreview) {
            return;
        }

        trackPageView(page.url.pathname);
        observability?.recordPageView(page.route.id, page.url.pathname);

        if (page.url.hash && document.getElementById(page.url.hash.slice(1))) {
            return;
        }

        docsScrollEl?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    });
</script>

<svelte:window onclick={trackGitHubClick} />

<svelte:head>
    <title>{dev ? 'Sivir UI - Dev' : 'Sivir UI'}</title>
    <link rel="canonical" href={`${data.origin}${page.url.pathname}`} />
    <meta property="og:site_name" content="Sivir UI" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={`${data.origin}${page.url.pathname}`} />
    <meta property="og:image" content={`${data.origin}/og-default.png`} />
    <meta property="og:image:secure_url" content={`${data.origin}/og-default.png`} />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta
        property="og:image:alt"
        content="Sivir UI social card showing a polished component library preview."
    />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content={`${data.origin}/og-default.png`} />
    <meta
        name="twitter:image:alt"
        content="Sivir UI social card showing a polished component library preview."
    />
</svelte:head>

<ModeWatcher />
<Toaster />

{#if isBlockPreview}
    {@render children?.()}
{:else if isDocs}
    <DocsShell starCount={data?.starCount ?? null} bind:scroller={docsScrollEl}>
        {@render children?.()}
    </DocsShell>
{:else if isThemeStudio}
    <main class="flex h-[100svh] w-full flex-col overflow-hidden bg-background">
        {@render children?.()}
    </main>
{:else if isShellPage}
    <main class="min-h-[100svh] w-full bg-background">
        {@render children?.()}
    </main>
{:else}
    <main class="flex min-h-screen w-full bg-background p-3">
        <div
            class="flex min-w-0 flex-1 flex-col overflow-clip rounded-[calc(var(--radius-lg)+0.5rem)] border border-border bg-background"
        >
            <DocsToolbar starCount={data?.starCount ?? null} />
            <div
                bind:this={docsScrollEl}
                class="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-5 px-4 md:px-6 lg:flex-row lg:gap-0"
            >
                {@render children?.()}
            </div>
        </div>
    </main>
{/if}
