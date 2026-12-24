<script lang="ts">
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import LedgerCommand from './ledger-command.svelte';
    import LedgerInvoices from './ledger-invoices.svelte';
    import LedgerOverview from './ledger-overview.svelte';
    import LedgerSettings from './ledger-settings.svelte';
    import { LedgerState, setLedger } from './ledger-state.svelte.js';
    import LedgerToolbar from './ledger-toolbar.svelte';

    const ledger = setLedger(new LedgerState());
</script>

<div class="flex flex-col gap-8">
    <LedgerToolbar />

    <Tabs.Root bind:value={ledger.view} variant="segmented">
        <div class="flex flex-wrap items-center gap-2">
            <Tabs.List>
                <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                <Tabs.Trigger value="invoices">Invoices</Tabs.Trigger>
                <Tabs.Trigger value="settings">Settings</Tabs.Trigger>
            </Tabs.List>
            <LedgerCommand />
        </div>

        <Tabs.Content value="overview" class="flex flex-col gap-6 pt-6">
            <LedgerOverview />
        </Tabs.Content>
        <Tabs.Content value="invoices" class="flex flex-col gap-6 pt-6">
            <LedgerInvoices />
        </Tabs.Content>
        <Tabs.Content value="settings" class="flex flex-col gap-6 pt-6">
            <LedgerSettings />
        </Tabs.Content>
    </Tabs.Root>
</div>
