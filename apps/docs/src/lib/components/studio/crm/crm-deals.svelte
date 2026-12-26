<script lang="ts">
    import CrmDealPanel from './crm-deal-panel.svelte';
    import CrmDealTable from './crm-deal-table.svelte';
    import CrmDealToolbar from './crm-deal-toolbar.svelte';
    import CrmHeader from './crm-header.svelte';
    import { getCrm, VIEW_LABELS } from './crm-state.svelte.js';

    const crm = getCrm();

    function closePanel() {
        const id = crm.openId;

        crm.openId = null;
        document.querySelector<HTMLElement>(`[data-deal="${id}"]`)?.focus();
    }
</script>

<CrmHeader title={VIEW_LABELS[crm.view]} />
<div class="flex min-h-0 flex-1">
    <div class="@container flex min-w-0 flex-1 flex-col">
        <CrmDealToolbar />
        <CrmDealTable />
    </div>
    {#if crm.openDeal}
        {#key crm.openDeal.id}
            <CrmDealPanel deal={crm.openDeal} onClose={closePanel} />
        {/key}
    {/if}
</div>
