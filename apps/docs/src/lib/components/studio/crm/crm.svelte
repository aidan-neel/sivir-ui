<script lang="ts">
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import CrmCommand from './crm-command.svelte';
    import CrmDeals from './crm-deals.svelte';
    import CrmNewDeal from './crm-new-deal.svelte';
    import CrmOverview from './crm-overview.svelte';
    import CrmSidebar from './crm-sidebar.svelte';
    import { CrmState, setCrm } from './crm-state.svelte.js';

    const crm = setCrm(new CrmState());
</script>

<Sidebar.Root variant="inset" class="h-full" bind:openMobile={crm.sidebarOpen}>
    <CrmSidebar />
    <div
        class="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-card md:mr-2 md:mb-2 md:ml-2 md:rounded-[var(--radius-xl)] md:border-[length:var(--border-size)] md:border-border"
    >
        {#if crm.screen === 'overview'}
            <CrmOverview />
        {:else}
            <CrmDeals />
        {/if}
    </div>
    <CrmCommand />
    <CrmNewDeal />
</Sidebar.Root>
