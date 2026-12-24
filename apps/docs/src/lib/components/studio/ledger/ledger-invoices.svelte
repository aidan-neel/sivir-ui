<script lang="ts">
    import MoreHorizontal from '@lucide/svelte/icons/more-horizontal';
    import Plus from '@lucide/svelte/icons/plus';
    import Search from '@lucide/svelte/icons/search';
    import * as Alert from '@sivir-ui/svelte/components/alert';
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import * as Combobox from '@sivir-ui/svelte/components/combobox';
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import { Pagination } from '@sivir-ui/svelte/components/pagination';
    import * as Select from '@sivir-ui/svelte/components/select';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getLedger, invoiceBadgeVariant, notify } from './ledger-state.svelte.js';

    const ledger = getLedger();

    const statusLabels: Record<string, string> = {
        all: 'All statuses',
        open: 'Open',
        overdue: 'Overdue',
        paid: 'Paid'
    };
    const statusLabel = $derived(statusLabels[ledger.invoiceStatus] ?? ledger.invoiceStatus);
</script>

<div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
        <Typography.Title level={1}>Invoices</Typography.Title>
        <Typography.Description> Review, remind, and record payment. </Typography.Description>
    </div>
    <Modal.Root bind:open={ledger.invoiceModalOpen}>
        <Modal.Trigger>
            <Plus size={15} />
            New invoice
        </Modal.Trigger>
        <Modal.Content>
            <Modal.Header>
                <Modal.Title>New invoice</Modal.Title>
                <Modal.Description>
                    Draft a customer invoice. You can add line items later.
                </Modal.Description>
            </Modal.Header>
            <Modal.Body class="gap-4">
                <Input
                    bind:value={ledger.newInvoiceCustomer}
                    label="Customer"
                    placeholder="Studio name"
                />
                <Textarea
                    bind:value={ledger.newInvoiceNotes}
                    label="Notes"
                    placeholder="Optional context for the draft"
                    autoresize
                />
            </Modal.Body>
            <Modal.Footer>
                <Modal.Close>
                    Cancel
                    <Shortcut shortcut="esc" />
                </Modal.Close>
                <Modal.Confirm onclick={ledger.createInvoice}>
                    Create draft
                    <Shortcut shortcut="enter" />
                </Modal.Confirm>
            </Modal.Footer>
        </Modal.Content>
    </Modal.Root>
</div>
<div role="toolbar" class="flex flex-wrap items-center justify-between gap-2">
    <Combobox.Root bind:value={ledger.invoiceQuery}>
        <Combobox.Trigger appearance="input" placeholder="Search customer" class="min-w-0 flex-1">
            {#snippet trailing()}
                <Search size={16} />
            {/snippet}
        </Combobox.Trigger>
        <Combobox.Content>
            <Combobox.Results>
                {#each ledger.customers as customer (customer)}
                    <Combobox.Item value={customer} label={customer} />
                {/each}
            </Combobox.Results>
        </Combobox.Content>
    </Combobox.Root>
    <Select.Root bind:value={ledger.invoiceStatus}>
        <Select.Trigger variant="outline" aria-label="Invoice status">
            {statusLabel}
        </Select.Trigger>
        <Select.Content>
            <Select.Item value="all" label="All statuses"> All statuses </Select.Item>
            <Select.Item value="open" label="Open">Open</Select.Item>
            <Select.Item value="paid" label="Paid">Paid</Select.Item>
            <Select.Item value="overdue" label="Overdue">Overdue</Select.Item>
        </Select.Content>
    </Select.Root>
</div>
{#if ledger.pagedInvoices.length > 0}
    <Checkbox
        checked={ledger.allVisibleSelected}
        label="Select visible invoices"
        onCheckedChange={ledger.toggleSelectAll}
    />
{/if}
{#each ledger.pagedInvoices as invoice (invoice.reference)}
    <ContextMenu.Root>
        <ContextMenu.Trigger class="block">
            <div class="flex items-center gap-3 border-b border-border py-3 last:border-b-0">
                <Checkbox
                    bind:checked={ledger.selectedInvoices[invoice.reference]}
                    label={invoice.client}
                    description={`${invoice.reference} · due ${invoice.due}`}
                    class="min-w-0 flex-1"
                />
                <Tooltip.Root>
                    <Tooltip.Trigger class="ml-auto shrink-0">
                        <Badge variant={invoiceBadgeVariant(invoice.status)}>
                            {invoice.status}
                        </Badge>
                    </Tooltip.Trigger>
                    <Tooltip.Content>Due {invoice.due}</Tooltip.Content>
                </Tooltip.Root>
                <Typography.Metadata class="w-16 shrink-0 text-right tabular-nums">
                    {invoice.amount}
                </Typography.Metadata>
                <CopyButton text={invoice.reference} label="Copy invoice number" />
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger
                        variant="ghost"
                        size="icon"
                        aria-label={`Actions for ${invoice.reference}`}
                    >
                        <MoreHorizontal size={16} />
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content>
                        <DropdownMenu.Item
                            callback={() =>
                        notify(
                            'Reminder sent',
                            `${invoice.client} will be notified.`
                        )}
                        >
                            Send reminder
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                            callback={() => ledger.markInvoicePaid(invoice.reference)}
                        >
                            Record payment
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                            callback={() =>
                        notify(
                            'Invoice duplicated',
                            `${invoice.reference} copied as a draft.`
                        )}
                        >
                            Duplicate
                        </DropdownMenu.Item>
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
            </div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
            <ContextMenu.Item
                callback={() =>
            notify(
                'Reminder sent',
                `${invoice.client} will be notified.`
            )}
            >
                Send reminder
            </ContextMenu.Item>
            <ContextMenu.Item callback={() => ledger.markInvoicePaid(invoice.reference)}>
                Record payment
            </ContextMenu.Item>
            <ContextMenu.Item
                callback={() =>
            notify(
                'Invoice duplicated',
                `${invoice.reference} copied as a draft.`
            )}
            >
                Duplicate
            </ContextMenu.Item>
        </ContextMenu.Content>
    </ContextMenu.Root>
{:else}
    <Alert.Root variant="info">
        <Alert.Title>No invoices found</Alert.Title>
        <Alert.Description>
            Change the search or status filter to see more invoices.
        </Alert.Description>
    </Alert.Root>
{/each}
<div role="toolbar" class="flex flex-wrap items-center justify-between gap-1">
    <Typography.Metadata>
        Showing {ledger.pagedInvoices.length} of {ledger.visibleInvoices.length}
    </Typography.Metadata>
    <Pagination bind:page={ledger.invoicePage} total={ledger.invoicePageCount} />
</div>
