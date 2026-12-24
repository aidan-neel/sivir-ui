<script lang="ts">
    import { fade } from 'svelte/transition';
    import { CHROME_SCOPE } from '#lib/studio/chrome-theme.js';
    import { getDock } from '#lib/studio/dock-state.svelte.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import ColorDrawer from './color-drawer.svelte';
    import DockBar from './dock-bar.svelte';
    import MotionDrawer from './motion-drawer.svelte';
    import ShapeDrawer from './shape-drawer.svelte';
    import ThemeDrawer from './theme-drawer.svelte';
    import TokensDrawer from './tokens-drawer.svelte';
    import TypeDrawer from './type-drawer.svelte';

    let {
        onExport
    }: {
        onExport: () => void;
    } = $props();

    const studio = getStudio();
    const dock = getDock();

    const drawers = {
        theme: ThemeDrawer,
        color: ColorDrawer,
        type: TypeDrawer,
        shape: ShapeDrawer,
        motion: MotionDrawer,
        tokens: TokensDrawer
    };
    const labels = {
        theme: 'Themes',
        color: 'Color',
        type: 'Type',
        shape: 'Shape',
        motion: 'Motion',
        tokens: 'Tokens'
    };

    let contentHeight = $state(0);
    let root = $state<HTMLDivElement>();

    const Drawer = $derived(drawers[dock.shown]);
    const open = $derived(dock.panel !== null);

    function closeFromPage(event: MouseEvent) {
        const target = event.target;

        if (!open || !(target instanceof Element)) {
            return;
        }

        const onPage = target.closest('main') !== null;

        if (onPage && !root?.contains(target)) {
            dock.close();
        }
    }
</script>

<svelte:window onclickcapture={closeFromPage} />

<div
    bind:this={root}
    data-ui="studio-dock"
    class={[
        CHROME_SCOPE,
        'fixed bottom-3 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-[56rem] -translate-x-1/2 overflow-hidden rounded-[18px] bg-background font-sans text-[13px] leading-5 text-foreground shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_16px_40px_-12px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.05)] transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:bottom-5 dark:shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_16px_40px_-12px_rgb(0_0_0/0.6)]',
        studio.ready ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
    ]}
>
    <div
        id="studio-drawer"
        role="region"
        aria-label={labels[dock.shown]}
        inert={!open}
        class="overflow-hidden transition-[height] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style:height={`${open ? contentHeight : 0}px`}
    >
        <div
            bind:offsetHeight={contentHeight}
            class="max-h-[min(30rem,calc(100svh-12rem))] overflow-x-hidden overflow-y-auto overscroll-contain px-4 pt-4 pb-2.5"
        >
            {#key dock.shown}
                <div in:fade={{ duration: 140 }}>
                    {#if studio.ready}
                        <Drawer />
                    {/if}
                </div>
            {/key}
        </div>
    </div>
    <DockBar {onExport} />
</div>
