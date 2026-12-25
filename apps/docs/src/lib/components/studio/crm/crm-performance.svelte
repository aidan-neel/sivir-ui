<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';
    import { type MetricPoint, metricPoints, summarizeMetric } from './crm-metrics.js';
    import { formatCompactMoney } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import type { MetricKey } from './crm-types.js';

    type Metric = {
        key: MetricKey;
        label: string;
        format: (value: number) => string;
        formatChange: (change: number) => string;
        lowerIsBetter?: boolean;
    };

    const percent = new Intl.NumberFormat('en-US', {
        style: 'percent',
        maximumFractionDigits: 0
    });

    const signedPercent = new Intl.NumberFormat('en-US', {
        style: 'percent',
        maximumFractionDigits: 0,
        signDisplay: 'exceptZero'
    });
    const signedNumber = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 0,
        signDisplay: 'exceptZero'
    });
    const metrics: Metric[] = [
        {
            key: 'won',
            label: 'Won revenue',
            format: formatCompactMoney,
            formatChange: (change) => signedPercent.format(change)
        },
        {
            key: 'pipeline',
            label: 'Open pipeline',
            format: formatCompactMoney,
            formatChange: (change) => signedPercent.format(change)
        },
        {
            key: 'winRate',
            label: 'Win rate',
            format: (value) => percent.format(value),
            formatChange: (change) => `${signedNumber.format(change * 100)} pts`
        },
        {
            key: 'cycle',
            label: 'Time to close',
            format: (value) => `${Math.round(value)} days`,
            formatChange: (change) => `${signedNumber.format(change)} days`,
            lowerIsBetter: true
        }
    ];

    const crm = getCrm();
    const metric = $derived(metrics.find(({ key }) => key === crm.metric) ?? metrics[0]);
    const points = $derived(metricPoints(crm.deals, crm.metric, crm.range));
    const series = $derived<ChartSeries<MetricPoint>[]>([
        {
            key: 'current',
            label: `Last ${crm.range} months`,
            type: crm.metric === 'won' ? 'bar' : 'area',
            color: 'primary'
        },
        {
            key: 'previous',
            label: `Previous ${crm.range} months`,
            type: 'line',
            color: 'muted',
            dashed: true
        }
    ]);
    const chartFormat = $derived<ChartFormat>(metric.format);

    function isBetter(change: number, lowerIsBetter = false) {
        return lowerIsBetter ? change < 0 : change > 0;
    }
</script>

<section aria-label="Performance" class="flex flex-col gap-5">
    <div
        role="group"
        aria-label="Chart metric"
        class="-mx-1 grid grid-cols-2 gap-1 @3xl:grid-cols-4"
    >
        {#each metrics as { key, label, format, formatChange, lowerIsBetter } (key)}
            {@const summary = summarizeMetric(crm.deals, key, crm.range)}
            <button
                type="button"
                aria-pressed={crm.metric === key}
                class="flex min-w-0 flex-col gap-1 rounded-[var(--radius-lg)] px-3 py-2.5 text-left transition-colors [transition-duration:var(--motion-duration-hover)] hover:bg-foreground/[0.04] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-pressed:bg-foreground/[0.06]"
                onclick={() => {
                    crm.metric = key;
                }}
            >
                <span class="truncate text-foreground-muted [font-size:var(--font-size-label)]">
                    {label}
                </span>
                <span class="flex flex-wrap items-baseline gap-x-2">
                    <span
                        class="text-2xl leading-tight font-[var(--font-weight-header)] tracking-[var(--tracking-header)] tabular-nums"
                    >
                        {format(summary.value)}
                    </span>
                    <span
                        class={[
                            'whitespace-nowrap tabular-nums [font-size:var(--font-size-label)]',
                            isBetter(summary.change, lowerIsBetter)
                                ? 'text-[var(--color-success)]'
                                : 'text-foreground-muted'
                        ]}
                    >
                        {formatChange(summary.change)}
                    </span>
                </span>
            </button>
        {/each}
    </div>
    {#key crm.metric}
        <Chart.Root
            label={metric.label}
            data={points}
            x="month"
            {series}
            format={chartFormat}
            class="px-2"
        >
            <Chart.Canvas domain="zero" class="h-56 @3xl:h-80">
                <Chart.Grid />
                <Chart.YAxis ticks={4} />
                <Chart.XAxis />
                {#if crm.metric === 'won'}
                    <Chart.Bar series="current" />
                {:else}
                    <Chart.Area series="current" />
                    <Chart.Line series="current" />
                {/if}
                <Chart.Line series="previous" />
                <Chart.Crosshair />
                <Chart.Tooltip />
                <Chart.Table />
            </Chart.Canvas>
            <Chart.Legend />
        </Chart.Root>
    {/key}
</section>
