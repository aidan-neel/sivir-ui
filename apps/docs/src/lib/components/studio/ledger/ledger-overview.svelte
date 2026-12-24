<script lang="ts">
    import * as Alert from '@sivir-ui/svelte/components/alert';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Gauge from '@sivir-ui/svelte/components/gauge';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import { Switch } from '@sivir-ui/svelte/components/switch';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import { TaskSteps } from '@sivir-ui/svelte/components/task-steps';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import LedgerAwaiting from './ledger-awaiting.svelte';
    import LedgerCashflow from './ledger-cashflow.svelte';
    import LedgerSpending from './ledger-spending.svelte';
    import { getLedger } from './ledger-state.svelte.js';

    const collectionSteps = [
        {
            id: 'scan',
            label: 'Scan overdue',
            meta: 'Open invoices'
        },
        {
            id: 'remind',
            label: 'Send reminders',
            meta: 'Today'
        },
        {
            id: 'collect',
            label: 'Record payments'
        },
        {
            id: 'reconcile',
            label: 'Reconcile'
        }
    ];
    const ledger = getLedger();
</script>

<div>
    <Typography.Title level={1}>Overview</Typography.Title>
    <Typography.Description>
        Cash on hand and collection risk for {ledger.companyName}.
    </Typography.Description>
</div>
<Tabs.Root bind:value={ledger.dashboardRange} variant="ghost">
    <Tabs.List class="w-fit">
        <Tabs.Trigger value="7d">7 days</Tabs.Trigger>
        <Tabs.Trigger value="30d">30 days</Tabs.Trigger>
        <Tabs.Trigger value="Quarter">Quarter</Tabs.Trigger>
    </Tabs.List>
</Tabs.Root>
{#if ledger.overdueCount > 0}
    <Alert.Root variant="warning">
        <Alert.Title>
            {ledger.overdueCount}
            {ledger.overdueCount === 1 ? 'invoice is' : 'invoices are'}
            overdue
        </Alert.Title>
        <Alert.Description>
            ${ledger.outstandingTotal.toLocaleString('en-US')}
            is still open. The next collection run starts tomorrow at 9:00 AM.
        </Alert.Description>
    </Alert.Root>
{/if}
<div class="grid items-start gap-4 lg:grid-cols-3">
    <div class="flex min-w-0 flex-col gap-4 lg:col-span-2">
        <LedgerCashflow />
        <LedgerAwaiting />
    </div>
    <div class="flex min-w-0 flex-col gap-4">
        <Card.Root>
            <Card.Header>
                <Typography.Title level={2}>Cash coverage</Typography.Title>
                <Typography.Description>
                    Funds available for the selected range.
                </Typography.Description>
            </Card.Header>
            <Card.Content class="flex flex-col gap-4">
                <Gauge.Root
                    value={ledger.coverageValue}
                    label="Cash coverage"
                    tone="success"
                    size="lg"
                >
                    <Gauge.Track />
                    <Gauge.Indicator />
                    <Gauge.Value>
                        {#snippet children({ percent })}
                            {percent}%
                        {/snippet}
                    </Gauge.Value>
                </Gauge.Root>
                <Progress value={ledger.coverageValue} />
                <Switch
                    bind:checked={ledger.autoReconcile}
                    label="Auto-reconcile"
                    description="Match confirmed bank payments as they arrive."
                />
                <TaskSteps
                    label="Collection run"
                    steps={collectionSteps}
                    current={ledger.collectionStep}
                />
            </Card.Content>
        </Card.Root>
        <LedgerSpending />
    </div>
</div>
