<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    const meters = [
        {
            label: 'Seats',
            used: '8 of 10',
            value: 80
        },
        {
            label: 'Builds',
            used: '1,240 of 3,000',
            value: 41
        },
        {
            label: 'Bandwidth',
            used: '612 GB of 1 TB',
            value: 61
        }
    ];
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Plan usage</Card.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        {#each meters as meter (meter.label)}
            <div class="flex flex-col gap-2">
                <div class="flex items-baseline justify-between gap-3">
                    <Typography.Text>{meter.label}</Typography.Text>
                    <Typography.Metadata class="tabular-nums">{meter.used}</Typography.Metadata>
                </div>
                <Progress value={meter.value} />
            </div>
        {/each}
    </Card.Content>
    <Card.Footer>
        <Button variant="secondary" class="w-full">Change plan</Button>
    </Card.Footer>
</Card.Root>
