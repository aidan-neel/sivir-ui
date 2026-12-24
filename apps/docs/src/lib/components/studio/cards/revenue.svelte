<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { sparkline } from '#lib/studio/sparkline.js';

    const line = [12, 14, 13, 15, 14, 16, 15, 17, 16, 19, 24, 31];
</script>

<Card.Root>
    <Card.Header>
        <Card.Description>Total revenue</Card.Description>
        <Card.Title class="text-2xl tabular-nums">$15,231.89</Card.Title>
        <Typography.Metadata>+20.1% from last month</Typography.Metadata>
    </Card.Header>
    <Card.Content>
        <svg
            viewBox="0 0 240 64"
            preserveAspectRatio="none"
            class="h-16 w-full text-primary"
            aria-hidden="true"
        >
            <polyline
                points={sparkline(line, 240, 64)}
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    </Card.Content>
</Card.Root>
