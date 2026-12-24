<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Gauge from '@sivir-ui/svelte/components/gauge';
    import * as Typography from '@sivir-ui/svelte/components/typography';
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Storage</Card.Title>
        <Card.Description>Shared across 3 workspaces.</Card.Description>
    </Card.Header>
    <Card.Content>
        <div class="flex items-center gap-4">
            <Gauge.Root value={72} label="Storage used" tone="warning" size="lg">
                <Gauge.Track />
                <Gauge.Indicator />
                <Gauge.Value>
                    {#snippet children({ percent })}
                        {percent}%
                    {/snippet}
                </Gauge.Value>
            </Gauge.Root>
            <div class="flex min-w-0 flex-col gap-0.5">
                <Typography.Text>72 GB of 100 GB</Typography.Text>
                <Typography.Metadata>Clear old builds to free space.</Typography.Metadata>
            </div>
        </div>
    </Card.Content>
</Card.Root>
