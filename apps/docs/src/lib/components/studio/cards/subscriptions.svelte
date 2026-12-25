<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { sparkline } from '#lib/studio/sparkline.js';

    const line = [8, 11, 15, 22, 26, 21, 14, 18, 25, 23, 15, 13];
</script>

<Card.Root>
    <Card.Header>
        <Card.Description>Subscriptions</Card.Description>
        <Card.Title class="text-2xl tabular-nums">+2,350</Card.Title>
        <Typography.Metadata>+180.1% from last month</Typography.Metadata>
    </Card.Header>
    <Card.Content>
        <svg
            viewBox="0 0 240 64"
            preserveAspectRatio="none"
            class="h-16 w-full text-primary"
            aria-hidden="true"
        >
            <polygon
                points={`0,64 ${sparkline(line, 240, 64)} 240,64`}
                fill="currentColor"
                fill-opacity="0.12"
            />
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
