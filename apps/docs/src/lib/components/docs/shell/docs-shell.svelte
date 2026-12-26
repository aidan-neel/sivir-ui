<script lang="ts">
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import { type Snippet, tick } from 'svelte';
    import { afterNavigate } from '$app/navigation';
    import DocsSearch from './docs-search.svelte';
    import DocsSidebar from './docs-sidebar.svelte';
    import PageBar from './page-bar.svelte';

    let {
        starCount,
        scroller = $bindable(),
        children
    }: {
        starCount: number | null;
        scroller?: HTMLElement;
        children: Snippet;
    } = $props();

    let sidebarOpen = $state(true);
    let drawerOpen = $state(false);
    let searchOpen = $state(false);
    let panelTrigger = $state<HTMLButtonElement | HTMLAnchorElement>();
    let barTrigger = $state<HTMLButtonElement | HTMLAnchorElement>();

    afterNavigate(() => {
        drawerOpen = false;
    });

    async function moveFocus(open: boolean) {
        await tick();
        const target = open ? panelTrigger : barTrigger;
        target?.focus({ preventScroll: true });
    }

    async function openSearch() {
        drawerOpen = false;
        await tick();
        searchOpen = true;
    }
</script>

<Sidebar.Root
    variant="inset"
    bind:open={sidebarOpen}
    bind:openMobile={drawerOpen}
    onOpenChange={moveFocus}
    class="h-dvh bg-[color-mix(in_oklab,var(--color-secondary)_50%,var(--color-background))] dark:bg-background"
>
    <DocsSidebar
        bind:trigger={panelTrigger}
        onSearch={openSearch}
        onClose={() => {
            drawerOpen = false;
        }}
    />
    <Sidebar.Inset
        class="overflow-hidden bg-card md:m-2 md:rounded-[16px] md:shadow-none dark:bg-[color-mix(in_oklab,var(--color-card)_30%,var(--color-background))] md:dark:bg-[color-mix(in_oklab,var(--color-card)_30%,var(--color-background))]"
    >
        <PageBar {sidebarOpen} {starCount} bind:trigger={barTrigger} />
        <div
            bind:this={scroller}
            data-docs-scroller
            class="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
            {@render children()}
        </div>
    </Sidebar.Inset>
</Sidebar.Root>
<DocsSearch bind:open={searchOpen} />
