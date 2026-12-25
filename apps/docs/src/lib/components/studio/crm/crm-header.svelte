<script lang="ts">
    import Plus from '@lucide/svelte/icons/plus';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { Snippet } from 'svelte';
    import { getCrm } from './crm-state.svelte.js';

    let {
        title,
        children
    }: {
        title: string;
        children?: Snippet;
    } = $props();

    const crm = getCrm();
</script>

<header class="flex h-14 shrink-0 items-center gap-2 px-4 sm:px-5">
    <Sidebar.Trigger class="-ml-1.5 text-foreground-muted" />
    <Typography.Title level={2} class="min-w-0 flex-1 truncate">{title}</Typography.Title>
    {@render children?.()}
    <Button
        onclick={() => {
            crm.newDealOpen = true;
        }}
    >
        <Plus aria-hidden="true" />
        <span class="max-sm:sr-only">New deal</span>
    </Button>
</header>
