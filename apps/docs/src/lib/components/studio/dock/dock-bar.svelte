<script lang="ts">
    import { type DockPanel, getDock } from '#lib/studio/dock-state.svelte.js';
    import { getElementTokens } from '#lib/studio/element-tokens.svelte.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import { switchMode } from '#lib/switch-mode.js';
    import DockIcon from './dock-icon.svelte';
    import type { DockIconName } from './dock-icons';
    import DockTip from './dock-tip.svelte';

    let {
        onExport
    }: {
        onExport: () => void;
    } = $props();

    const studio = getStudio();
    const dock = getDock();
    const elements = getElementTokens();

    const tabs: { panel: DockPanel; label: string; icon: DockIconName }[] = [
        {
            panel: 'color',
            label: 'Color',
            icon: 'color'
        },
        {
            panel: 'type',
            label: 'Type',
            icon: 'type'
        },
        {
            panel: 'shape',
            label: 'Shape',
            icon: 'shape'
        },
        {
            panel: 'motion',
            label: 'Motion',
            icon: 'motion'
        }
    ];

    const tabClass =
        'flex h-12 min-w-0 cursor-[var(--ui-cursor-interactive)] flex-col items-center justify-center gap-1 rounded-xl px-1 text-xs font-medium text-foreground/75 transition-colors duration-100 hover:bg-foreground/[0.045] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-expanded:bg-foreground/[0.08] aria-expanded:text-foreground sm:h-9 sm:flex-row sm:gap-2 sm:px-3 sm:text-[13px]';
    const iconClass =
        'grid size-9 shrink-0 cursor-[var(--ui-cursor-interactive)] place-items-center rounded-xl text-foreground/75 transition-colors duration-100 hover:bg-foreground/[0.045] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none disabled:pointer-events-none disabled:text-foreground/25 aria-pressed:bg-foreground/[0.08] aria-pressed:text-foreground aria-expanded:bg-foreground/[0.08] aria-expanded:text-foreground';

    const dark = $derived(studio.mode === 'dark');
    const modeLabel = $derived(dark ? 'Switch to light' : 'Switch to dark');
    const brand = $derived(studio.draft.brandColors[studio.mode]);
    const background = $derived(studio.draft.foundationColors[studio.mode].background);

    function togglePanel(panel: DockPanel) {
        elements.setPicking(false);
        dock.toggle(panel);
    }

    function togglePicking() {
        dock.close();
        elements.setPicking(!elements.picking);
    }
</script>

<div
    role="toolbar"
    aria-label="Theme tools"
    class="flex flex-col-reverse gap-1 p-1.5 sm:flex-row sm:items-center sm:gap-0.5"
>
    <div class="grid grid-cols-5 gap-0.5 sm:flex">
        <button
            type="button"
            data-dock-tab="theme"
            aria-expanded={dock.panel === 'theme'}
            aria-controls="studio-drawer"
            aria-label={`Theme, ${studio.presetName}`}
            class={tabClass}
            onclick={() => {
                togglePanel('theme');
            }}
        >
            <span
                aria-hidden="true"
                class="size-4 shrink-0 rounded-[5px] shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_16%,transparent)]"
                style:background={`linear-gradient(90deg, ${brand} 50%, ${background} 50%)`}
            ></span>
            <span class="max-w-28 truncate">{studio.presetName}</span>
        </button>
        {#each tabs as tab (tab.panel)}
            <button
                type="button"
                data-dock-tab={tab.panel}
                aria-expanded={dock.panel === tab.panel}
                aria-controls="studio-drawer"
                class={tabClass}
                onclick={() => {
                    togglePanel(tab.panel);
                }}
            >
                <DockIcon name={tab.icon} />
                {tab.label}
            </button>
        {/each}
    </div>

    <div class="flex items-center gap-0.5 sm:ms-auto">
        <DockTip text="Search tokens" shortcut="shift+cmd+k">
            <button
                type="button"
                data-dock-tab="tokens"
                aria-label="Search tokens"
                aria-expanded={dock.panel === 'tokens'}
                aria-controls="studio-drawer"
                class={iconClass}
                onclick={() => {
                    togglePanel('tokens');
                }}
            >
                <DockIcon name="tokens" />
            </button>
        </DockTip>
        <span class="contents max-sm:hidden">
            <DockTip text="Select an element">
                <button
                    type="button"
                    aria-label="Select an element"
                    aria-pressed={elements.picking}
                    class={iconClass}
                    onclick={togglePicking}
                >
                    <DockIcon name="select" />
                </button>
            </DockTip>
        </span>
        <DockTip text="Undo" shortcut="cmd+z">
            <button
                type="button"
                aria-label="Undo"
                disabled={!studio.canUndo}
                class={iconClass}
                onclick={() => {
                    studio.undo();
                }}
            >
                <DockIcon name="undo" />
            </button>
        </DockTip>
        <DockTip text="Redo" shortcut="shift+cmd+z">
            <button
                type="button"
                aria-label="Redo"
                disabled={!studio.canRedo}
                class={iconClass}
                onclick={() => {
                    studio.redo();
                }}
            >
                <DockIcon name="redo" />
            </button>
        </DockTip>
        <DockTip text={modeLabel}>
            <button type="button" aria-label={modeLabel} class={iconClass} onclick={switchMode}>
                <DockIcon name={dark ? 'sun' : 'moon'} />
            </button>
        </DockTip>
        <button
            type="button"
            class="ms-auto flex h-9 cursor-[var(--ui-cursor-interactive)] items-center gap-1.5 rounded-xl border border-transparent [background:linear-gradient(#363636,#2a2a2a)_padding-box,linear-gradient(#1c1c1c_40%,#0f0f0f)_border-box] px-3.5 font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_1px_2px_rgb(0_0_0/0.16)] transition-[filter] duration-100 hover:brightness-[1.15] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none active:brightness-95 sm:ms-1.5 dark:[background:linear-gradient(#fafafa,#e6e6e6)_padding-box,linear-gradient(#ffffff_40%,#cfcfcf)_border-box] dark:text-[#171717] dark:hover:brightness-95"
            onclick={onExport}
        >
            Export
            {#if studio.changeCount > 0}
                <span
                    class="font-normal text-white/60 tabular-nums dark:text-black/55"
                    aria-label={studio.changeCount === 1 ? '1 change' : `${studio.changeCount} changes`}
                >
                    {studio.changeCount}
                </span>
            {/if}
        </button>
    </div>
</div>
