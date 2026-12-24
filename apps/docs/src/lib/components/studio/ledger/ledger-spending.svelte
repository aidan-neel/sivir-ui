<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { cashflowFor } from './cashflow-history.js';
    import { getLedger } from './ledger-state.svelte.js';

    const shares = [
        {
            label: 'Payroll',
            percent: 58
        },
        {
            label: 'Software',
            percent: 19
        },
        {
            label: 'Office',
            percent: 14
        },
        {
            label: 'Travel',
            percent: 9
        }
    ];

    const ledger = getLedger();
    const spent = $derived(
        cashflowFor(ledger.dashboardRange).reduce((total, day) => total + day.spent, 0)
    );

    function amount(percent: number) {
        return `$${Math.round((spent * percent) / 100).toLocaleString('en-US')}`;
    }
</script>

<Card.Root>
    <Card.Header>
        <Typography.Title level={2}>Spending</Typography.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4.5">
        {#each shares as share (share.label)}
            <div class="flex flex-col gap-2">
                <div class="flex items-baseline justify-between gap-3">
                    <Typography.Text>{share.label}</Typography.Text>
                    <Typography.Metadata class="tabular-nums">
                        {amount(share.percent)}
                    </Typography.Metadata>
                </div>
                <Progress value={share.percent} />
            </div>
        {/each}
    </Card.Content>
</Card.Root>
