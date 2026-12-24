<script lang="ts">
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getLedger, invoiceBadgeVariant } from './ledger-state.svelte.js';

    const ledger = getLedger();
</script>

<Card.Root>
    <Card.Header>
        <Typography.Title level={2}>Awaiting payment</Typography.Title>
    </Card.Header>
    <Card.Content class="flex flex-col">
        {#each ledger.awaitingPayment as invoice (invoice.reference)}
            <div class="flex items-center gap-3 border-b border-border py-2.5 last:border-b-0">
                <div class="flex min-w-0 flex-1 flex-col">
                    <Typography.Text class="truncate">{invoice.client}</Typography.Text>
                    <Typography.Metadata>Due {invoice.due}</Typography.Metadata>
                </div>
                <Badge variant={invoiceBadgeVariant(invoice.status)}>{invoice.status}</Badge>
                <Typography.Text class="w-20 text-right tabular-nums">
                    {invoice.amount}
                </Typography.Text>
                <Button
                    variant="outline"
                    size="sm"
                    class="max-sm:hidden"
                    onclick={() => {
                        ledger.markInvoicePaid(invoice.reference);
                    }}
                >
                    Record payment
                </Button>
            </div>
        {:else}
            <Typography.Text variant="supporting">Every invoice is paid.</Typography.Text>
        {/each}
    </Card.Content>
</Card.Root>
