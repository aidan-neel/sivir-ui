<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import AreaAndLine from './examples/area-and-line.svelte';
    import AreaAndLineSrc from './examples/area-and-line.svelte?raw';
    import Donut from './examples/donut.svelte';
    import DonutSrc from './examples/donut.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HorizontalBars from './examples/horizontal-bars.svelte';
    import HorizontalBarsSrc from './examples/horizontal-bars.svelte?raw';
    import LiveUpdates from './examples/live-updates.svelte';
    import LiveUpdatesSrc from './examples/live-updates.svelte?raw';
    import Sparklines from './examples/sparklines.svelte';
    import SparklinesSrc from './examples/sparklines.svelte?raw';
    import StackedCombo from './examples/stacked-combo.svelte';
    import StackedComboSrc from './examples/stacked-combo.svelte?raw';
    import SyncedCharts from './examples/synced-charts.svelte';
    import SyncedChartsSrc from './examples/synced-charts.svelte?raw';
    import {
        type ChartSettings,
        changedChartProps,
        chartCode,
        chartDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('chart');

    const typeOptions: Option<ChartSettings['type']>[] = [
        {
            value: 'area',
            label: 'Area'
        },
        {
            value: 'line',
            label: 'Line'
        },
        {
            value: 'bar',
            label: 'Bar'
        }
    ];
    const curveOptions: Option<ChartSettings['curve']>[] = [
        {
            value: 'linear',
            label: 'Linear'
        },
        {
            value: 'smooth',
            label: 'Smooth'
        },
        {
            value: 'step',
            label: 'Step'
        }
    ];

    let settings = $state<ChartSettings>({
        ...chartDefaults
    });

    const heroCode = $derived(chartCode(settings));
    const changed = $derived(changedChartProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import type { ChartFormat, ChartSeries } from '@sivir-ui/svelte/components/chart';
    import * as Chart from '@sivir-ui/svelte/components/chart';

    type Row = {
        month: string;
        revenue: number;
        costs: number;
    };

    const rows: Row[] = [
        { month: 'Jan', revenue: 62_000, costs: 41_000 },
        { month: 'Feb', revenue: 68_000, costs: 43_200 },
        { month: 'Mar', revenue: 74_200, costs: 46_100 }
    ];
    const series: ChartSeries<Row>[] = [
        { key: 'revenue', label: 'Revenue', type: 'area', curve: 'smooth' },
        { key: 'costs', label: 'Costs', type: 'line', curve: 'smooth' }
    ];
    const currency: ChartFormat = {
        style: 'currency',
        currency: 'USD',
        notation: 'compact'
    };
<\/script>

<Chart.Root label="Revenue and costs" data={rows} x="month" {series} format={currency}>
    <Chart.Header>
        <Chart.Title />
        <Chart.Value series="revenue" />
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
</Chart.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Marks">
        <PropRow label="Type">
            <PropSegmented
                label="Chart type"
                size="sm"
                options={typeOptions}
                bind:value={settings.type}
            />
        </PropRow>
        <PropRow label="Curve">
            <PropSegmented
                label="Curve"
                size="sm"
                options={curveOptions}
                bind:value={settings.curve}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Layers">
        <PropSwitch label="Stacked" bind:checked={settings.stacked} />
        <PropSwitch label="Goal line" bind:checked={settings.referenceLine} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Composable charts with line, area, bar, and pie marks. Pointer and keyboard
                inspection share one active index across charts, and every plot keeps a tabular
                fallback for screen readers.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <div class="w-full max-w-2xl">
                <Hero {settings} />
            </div>
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Pass <Typography.InlineCode>data</Typography.InlineCode> and a
            <Typography.InlineCode>label</Typography.InlineCode>, then define one or more
            <Typography.InlineCode>series</Typography.InlineCode>. Root renders a legend and plot by
            default; compose Header, Legend, and Canvas to place your own parts. Canvas adds pointer
            inspection, a keyboard range input, and a semantic table unless you pass children, in
            which case render the parts you need. Set
            <Typography.InlineCode>selectable</Typography.InlineCode>
            to pin a datum and bind
            <Typography.InlineCode>activeIndex</Typography.InlineCode>
            to sync several charts.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="area-and-line" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Area and line comparison</Typography.H3>
            <Typography.Text variant="supporting">
                Combine a smooth area with a line series, format values as currency, and toggle
                either series from the legend.
            </Typography.Text>
            <ComponentPreview code={AreaAndLineSrc}>
                <div class="w-full max-w-2xl">
                    <AreaAndLine />
                </div>
            </ComponentPreview>
        </div>

        <div id="stacked-combo" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading"
                >Stacked combo with selection</Typography.H3
            >
            <Typography.Text variant="supporting">
                Stack bars with a negative refunds series beside a dashed target line. Click a month
                to pin its readout, and press Esc to clear it.
            </Typography.Text>
            <ComponentPreview code={StackedComboSrc}>
                <div class="w-full max-w-2xl">
                    <StackedCombo />
                </div>
            </ComponentPreview>
        </div>

        <div id="horizontal-bars" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Horizontal bars</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>orientation="horizontal"</Typography.InlineCode>
                to grow bars from the axis and keep category labels on the left.
            </Typography.Text>
            <ComponentPreview code={HorizontalBarsSrc}>
                <div class="w-full max-w-2xl">
                    <HorizontalBars />
                </div>
            </ComponentPreview>
        </div>

        <div id="donut" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Donut with center readout</Typography.H3>
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>inner</Typography.InlineCode> on Pie and place
                <Typography.InlineCode>Chart.Value</Typography.InlineCode>
                inside the ring; it shows the total at rest and the hovered channel while you
                inspect the slices.
            </Typography.Text>
            <ComponentPreview code={DonutSrc}>
                <div class="w-full max-w-2xl">
                    <Donut />
                </div>
            </ComponentPreview>
        </div>

        <div id="synced-charts" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Synced charts</Typography.H3>
            <Typography.Text variant="supporting">
                Bind the same <Typography.InlineCode>activeIndex</Typography.InlineCode> to two
                charts: scrubbing either one moves both crosshairs and updates both headers while
                only the hovered chart opens its tooltip.
            </Typography.Text>
            <ComponentPreview code={SyncedChartsSrc}>
                <div class="w-full max-w-3xl">
                    <SyncedCharts />
                </div>
            </ComponentPreview>
        </div>

        <div id="sparklines" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Sparklines</Typography.H3>
            <Typography.Text variant="supporting">
                Pass plain <Typography.InlineCode>number[]</Typography.InlineCode> data and a
                compact Canvas for inline trends. Null values skip gaps while isolated points stay
                visible.
            </Typography.Text>
            <ComponentPreview code={SparklinesSrc}>
                <div class="w-full max-w-2xl">
                    <Sparklines />
                </div>
            </ComponentPreview>
        </div>

        <div id="live-updates" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Live updates</Typography.H3>
            <Typography.Text variant="supporting">
                Append samples and shuffle the series to see the domain, curves, and anchored
                markers morph in place without dropping hover state.
            </Typography.Text>
            <ComponentPreview code={LiveUpdatesSrc}>
                <div class="w-full max-w-2xl">
                    <LiveUpdates />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
