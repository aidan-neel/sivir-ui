<script lang="ts">
    import { toast } from '@sivir-ui/svelte/components/toast';
    import { themeToCss } from '@sivir-ui/svelte/themes/theme';
    import { onMount } from 'svelte';
    import HomeNav from '#lib/components/home/home-nav.svelte';
    import Dock from '#lib/components/studio/dock/dock.svelte';
    import DockSegments from '#lib/components/studio/dock/dock-segments.svelte';
    import ScopedThemes from '#lib/components/studio/dock/scoped-themes.svelte';
    import ElementOutline from '#lib/components/studio/element-outline.svelte';
    import ElementTokenPopover from '#lib/components/studio/element-token-popover.svelte';
    import ExportDialog from '#lib/components/studio/export-dialog.svelte';
    import StudioStage from '#lib/components/studio/studio-stage.svelte';
    import { CHROME_SCOPE, chromeTheme } from '#lib/studio/chrome-theme.js';
    import { DockState, setDock } from '#lib/studio/dock-state.svelte.js';
    import {
        ElementTokens,
        elementName,
        setElementTokens
    } from '#lib/studio/element-tokens.svelte.js';
    import { fetchRegistryTheme, savablePreset, saveToPreset } from '#lib/studio/registry-theme.js';
    import { scopeCss } from '#lib/studio/scoped-theme.js';
    import { studioShortcut } from '#lib/studio/shortcuts.js';
    import type { PreviewView } from '#lib/studio/studio-chrome.js';
    import { StudioState, setStudio } from '#lib/studio/studio-state.svelte.js';
    import { setTokenValues, TokenValues } from '#lib/studio/token-values.svelte.js';
    import { goto } from '$app/navigation';
    import { page } from '$app/state';

    const views: {
        value: PreviewView;
        label: string;
    }[] = [
        {
            value: 'cards',
            label: 'Cards'
        },
        {
            value: 'ledger',
            label: 'Ledger'
        },
        {
            value: 'agent',
            label: 'Agent'
        }
    ];

    const TOASTS_ABOVE_DOCK = [
        '[&>div:has(>[aria-label=Notifications])]:pb-[8.75rem]',
        'sm:[&>div:has(>[aria-label=Notifications])]:pb-[6rem]'
    ];
    const firstPaintCss = scopeCss(themeToCss(chromeTheme), CHROME_SCOPE);

    const studio = setStudio(new StudioState());
    const values = setTokenValues(new TokenValues(studio));
    const elements = setElementTokens(new ElementTokens(values));
    const dock = setDock(new DockState());

    let view = $state<PreviewView>('cards');
    let exportOpen = $state(false);

    const preset = $derived(savablePreset(studio.base.slug));

    onMount(() => {
        const stopWatching = values.watchPaintedMode();
        const requested = page.url.searchParams.get('theme');

        studio.restore();

        if (requested) {
            void loadRegistryTheme(requested);
        }

        document.body.classList.add(...TOASTS_ABOVE_DOCK);

        return () => {
            document.body.classList.remove(...TOASTS_ABOVE_DOCK);
            stopWatching();
            studio.destroy();
        };
    });

    $effect(() => {
        if (studio.ready) {
            studio.apply();
        }
    });

    $effect(() => {
        void studio.draft;
        void studio.base;

        if (studio.ready) {
            studio.scheduleHistory();
        }
    });

    async function loadRegistryTheme(slug: string) {
        const theme = await fetchRegistryTheme(slug);
        const url = new URL(page.url.href);

        url.searchParams.delete('theme');
        await goto(url, {
            shallow: true,
            replace: true
        });

        if (!theme) {
            return;
        }

        const replaced = studio.dirty;

        studio.loadTheme(theme);
        toast({
            title: `${theme.name} loaded`,
            description: replaced ? 'Undo brings your changes back.' : undefined,
            type: 'success',
            duration: 2400
        });
    }

    async function savePreset() {
        if (!preset) {
            return;
        }

        const saved = await saveToPreset(studio.theme, preset);

        if (saved) {
            studio.rebase(saved);
        }
    }

    function changeView(next: PreviewView) {
        elements.close();
        view = next;
    }

    function dismiss() {
        if (elements.target) {
            elements.close();
            return;
        }

        if (elements.picking) {
            elements.setPicking(false);
            return;
        }

        if (dock.panel) {
            document.querySelector<HTMLElement>(`[data-dock-tab="${dock.panel}"]`)?.focus();
            dock.close();
        }
    }

    function handleKeydown(event: KeyboardEvent) {
        const shortcut = studioShortcut(event);

        if (!shortcut) {
            return;
        }

        if (shortcut === 'escape') {
            dismiss();
            return;
        }

        event.preventDefault();

        if (shortcut === 'undo') {
            studio.undo();
            return;
        }

        if (shortcut === 'redo') {
            studio.redo();
            return;
        }

        elements.setPicking(false);
        dock.searchTokens();
    }
</script>

<svelte:window onkeydown={handleKeydown} />

<svelte:head>
    <title>Sivir · Studio</title>
    <meta name="description" content="Build, preview, and export a Sivir theme." />
    {@html `<style>${firstPaintCss}</style>`}
</svelte:head>

{#if studio.ready}
    <ScopedThemes />
{/if}

<h1 class="sr-only">Sivir Studio</h1>

<div
    class="shrink-0 [--page-background:var(--color-background)] [--page-foreground-muted:var(--color-foreground-muted)] [--page-foreground:var(--color-foreground)]"
>
    <div
        class={[CHROME_SCOPE, 'bg-background font-sans text-[13px] text-foreground']}
        style:--color-background="var(--page-background)"
        style:--color-foreground="var(--page-foreground)"
        style:--color-foreground-muted="var(--page-foreground-muted)"
    >
        <HomeNav starCount={null}>
            {#snippet tools()}
                <DockSegments label="Preview" value={view} options={views} onChange={changeView} />
            {/snippet}
        </HomeNav>
    </div>
</div>

<StudioStage {view} />

{#if elements.frame && (elements.highlighted.length > 0 || elements.focus)}
    <ElementOutline
        container={elements.frame}
        elements={elements.highlighted}
        focus={elements.focus}
        focusLabel={elements.focus ? elementName(elements.focus) : ''}
        selected={elements.target !== null}
    />
{/if}

{#if elements.target}
    <ElementTokenPopover target={elements.target} />
{/if}

<Dock
    onExport={() => {
        exportOpen = true;
    }}
/>

<ExportDialog
    bind:open={exportOpen}
    name={studio.theme.name}
    baseName={studio.presetName}
    baseSlug={studio.base.slug}
    css={studio.css}
    baseCss={studio.baseCss}
    json={JSON.stringify(studio.theme, null, 2)}
    savePresetName={preset?.name ?? null}
    onSavePreset={savePreset}
/>
