<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
    import Plus from '@lucide/svelte/icons/plus';
    import Search from '@lucide/svelte/icons/search';
    import Settings from '@lucide/svelte/icons/settings';
    import * as Command from '@sivir-ui/svelte/components/command';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getLedger } from './ledger-state.svelte.js';

    const ledger = getLedger();
</script>

<Command.Root bind:open={ledger.commandOpen}>
    <Command.Trigger variant="outline" class="ml-auto min-w-0 w-52 shrink-0 justify-between gap-2">
        <span class="flex min-w-0 items-center gap-2">
            <Search size={14} />
            <span class="truncate">Search</span>
        </span>
        <Shortcut
            shortcut="cmd+k"
            class="shrink-0"
            ontrigger={() => {
        ledger.commandOpen = true;
    }}
        />
    </Command.Trigger>
    <Command.Content>
        <Command.Search placeholder="Search ledger…" />
        <Command.Results>
            <Command.Group heading="Go to">
                <Command.Item
                    name="Overview"
                    callback={() => {
                ledger.view = 'overview';
            }}
                >
                    <LayoutDashboard size={14} />
                    Overview
                </Command.Item>
                <Command.Item
                    name="Invoices"
                    callback={() => {
                ledger.view = 'invoices';
            }}
                >
                    <FileText size={14} />
                    Invoices
                </Command.Item>
                <Command.Item
                    name="Settings"
                    callback={() => {
                ledger.view = 'settings';
            }}
                >
                    <Settings size={14} />
                    Settings
                </Command.Item>
            </Command.Group>
            <Command.Group heading="Actions">
                <Command.Item
                    name="New invoice"
                    callback={() => {
                ledger.view = 'invoices';
                ledger.invoiceModalOpen = true;
            }}
                >
                    <Plus size={14} />
                    New invoice
                </Command.Item>
            </Command.Group>
            <Command.Group heading="Invoices">
                {#each ledger.invoices as invoice (invoice.reference)}
                    <Command.Item
                        name={`${invoice.client} ${invoice.reference}`}
                        callback={() => {
                    ledger.view = 'invoices';
                    ledger.invoiceQuery = invoice.reference;
                }}
                    >
                        {invoice.client}
                        <Typography.Metadata>
                            {invoice.reference}
                        </Typography.Metadata>
                    </Command.Item>
                {/each}
            </Command.Group>
        </Command.Results>
    </Command.Content>
</Command.Root>
