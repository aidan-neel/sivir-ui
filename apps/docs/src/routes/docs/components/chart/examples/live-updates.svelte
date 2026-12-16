<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        slot: number;
        latency: number;
    };

    const SNAPSHOTS = [
        [182, 176, 190, 168, 174, 205, 198, 188, 214, 202, 196, 208],
        [148, 154, 162, 158, 171, 165, 176, 184, 178, 192, 186, 198],
        [232, 224, 240, 218, 210, 226, 214, 198, 206, 192, 204, 188]
    ];
    const series: ChartSeries<Row>[] = [
        { key: 'latency', label: 'p95 latency', type: 'area', curve: 'smooth' }
    ];
    const format: ChartFormat = (value) => {
        return `${Math.round(value)} ms`;
    };
    const timeFormat = (value: number | string | Date) => {
        const slot = Number(value);

        return slot === 12 ? 'now' : `-${12 - slot}s`;
    };

    function toRows(values: readonly number[]): Row[] {
        return values.map((latency, index) => {
            return { slot: index + 1, latency };
        });
    }

    let rows = $state<Row[]>(toRows(SNAPSHOTS[0]));
    let activeIndex = $state<number | null>(null);
    let step = $state(0);

    function nextSample() {
        step += 1;
        const previous = rows[rows.length - 1]?.latency ?? 190;
        const wave = Math.sin(step * 1.7) * 18 + Math.cos(step * 0.6) * 9;
        const next = Math.round(Math.min(280, Math.max(110, previous + wave)));
        const shifted = [...rows.slice(1), { slot: rows.length, latency: next }];

        rows = shifted;
    }

    function shuffle() {
        const index = (step + 1) % SNAPSHOTS.length;

        step += 1;
        rows = toRows(SNAPSHOTS[index]);
    }
</script>

<div class="flex flex-col gap-3">
    <Chart.Root
        label="Edge response time over the last 12 seconds"
        data={rows}
        x="slot"
        {series}
        {format}
        formatX={timeFormat}
        bind:activeIndex
    >
        <Chart.Header>
            <Chart.Title>Edge response time</Chart.Title>
            <Chart.Value series="latency" />
        </Chart.Header>
        <Chart.Legend />
        <Chart.Canvas>
            <Chart.Grid />
            <Chart.YAxis />
            <Chart.XAxis />
            <Chart.Area />
            <Chart.Line />
            <Chart.Crosshair />
            <Chart.Marker />
            <Chart.Tooltip />
            <Chart.Table />
        </Chart.Canvas>
    </Chart.Root>
    <div class="flex flex-wrap items-center gap-2">
        <Button size="sm" onclick={nextSample}>Next sample</Button>
        <Button size="sm" variant="outline" onclick={shuffle}>Shuffle</Button>
        <span class="text-xs text-foreground-muted">
            Hover a point, then update: the marker stays anchored while the curve morphs.
        </span>
    </div>
</div>
