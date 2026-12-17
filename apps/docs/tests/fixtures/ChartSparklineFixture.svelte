<script lang="ts">
    import * as Chart from '@sivir-ui/svelte/components/chart';

    const prices = [182, 176, 190, 168, 174, 205, 198, 188, 214, 202, 196, 208];
</script>

<Chart.Root label="Checkout p95 latency" data={prices}>
    <Chart.Canvas domain="fit" class="h-8 w-28">
        <Chart.Line />
    </Chart.Canvas>
</Chart.Root>
