import type { ChartSeries } from '@sivir-ui/svelte/components/chart';
import * as Chart from '@sivir-ui/svelte/components/chart';
import type { Component } from 'svelte';
import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import ChartDonutFixture from '../../fixtures/ChartDonutFixture.svelte';
import ChartSparklineFixture from '../../fixtures/ChartSparklineFixture.svelte';

function renderRoot(props: Record<string, unknown>) {
    return render(Chart.Root as unknown as Component<Record<string, unknown>>, { props });
}

describe('Chart SSR', () => {
    it('renders a smooth area and line chart with paths, axes, and a table', () => {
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

        const result = renderRoot({
            label: 'Revenue and costs',
            data: rows,
            x: 'month',
            series
        });

        expect(result.body).toContain('data-ui="chart-area"');
        expect(result.body).toContain('data-ui="chart-line"');
        expect(result.body).toContain('<path');
        expect(result.body).toMatch(/d="M[^"]+"/);
        expect(result.body).toContain('data-ui="chart-x-axis"');
        expect(result.body).toContain('data-ui="chart-y-axis"');
        expect(result.body).toContain('Jan');
        expect(result.body).toContain('Mar');
        expect(result.body).toContain('<table');
        expect(result.body).toContain('data-ui="chart-table"');
        expect(result.body).toContain('<caption');
    });

    it('renders stacked bars with negative values and a table', () => {
        type Row = {
            month: string;
            subscriptions: number;
            refunded: number;
        };

        const rows: Row[] = [
            { month: 'Jan', subscriptions: 42_000, refunded: 3_200 },
            { month: 'Feb', subscriptions: 44_500, refunded: 2_900 }
        ];
        const series: ChartSeries<Row>[] = [
            { key: 'subscriptions', label: 'Subscriptions' },
            { key: 'refunds', label: 'Refunds', value: (row) => -row.refunded }
        ];

        const result = renderRoot({
            label: 'Net revenue',
            data: rows,
            x: 'month',
            type: 'bar',
            stack: true,
            series
        });

        expect(result.body).toContain('data-ui="chart-bar"');
        expect(result.body).toContain('data-series="subscriptions"');
        expect(result.body).toContain('data-series="refunds"');
        expect(result.body).toContain('forced-color-adjust-none');
        expect(result.body).toContain('Jan');
        expect(result.body).toContain('data-ui="chart-table"');
        expect(result.body).toContain('-3,200');
    });

    it('renders a donut with slice paths, center total, and legend entries', () => {
        const result = render(ChartDonutFixture);

        expect(result.body).toContain('data-ui="chart-pie"');
        expect(result.body).toContain('<path');
        expect(result.body).toContain('data-ui="chart-value"');
        expect(result.body).toContain('45,920');
        expect(result.body).toContain('Organic search');
        expect(result.body).toContain('data-ui="chart-table"');
    });

    it('renders a number[] sparkline without a range input', () => {
        const result = render(ChartSparklineFixture);

        expect(result.body).toContain('data-ui="chart-line"');
        expect(result.body).toMatch(/<path[^>]+d="M/);
        expect(result.body).toContain('Checkout p95 latency');
        expect(result.body).not.toContain('type="range"');
    });
});
