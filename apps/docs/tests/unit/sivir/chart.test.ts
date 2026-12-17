import type { ChartSeries } from '@sivir-ui/svelte/components/chart';
import * as Chart from '@sivir-ui/svelte/components/chart';
import { fireEvent, render, screen } from '@testing-library/svelte';
import type { Component } from 'svelte';
import { tick } from 'svelte';
import { describe, expect, it, vi } from 'vitest';
import ChartDonutFixture from '../../fixtures/ChartDonutFixture.svelte';
import ChartSparklineFixture from '../../fixtures/ChartSparklineFixture.svelte';

type LineRow = {
    month: string;
    revenue: number;
    costs: number;
};

const lineRows: LineRow[] = [
    { month: 'Jan', revenue: 42_000, costs: 28_000 },
    { month: 'Feb', revenue: 47_500, costs: 30_200 },
    { month: 'Mar', revenue: 51_000, costs: 32_800 }
];
const lineSeries: ChartSeries<LineRow>[] = [
    { key: 'revenue', label: 'Revenue', type: 'line' },
    { key: 'costs', label: 'Costs', type: 'line' }
];

function renderChart(props: Record<string, unknown>) {
    return render(Chart.Root as unknown as Component<Record<string, unknown>>, { props });
}

describe('Chart', () => {
    it('renders the default Root with legend, canvas, line path, and table', () => {
        renderChart({
            label: 'Revenue and costs',
            data: lineRows,
            x: 'month',
            series: lineSeries
        });

        expect(screen.getByRole('figure', { name: 'Revenue and costs' })).toBeInTheDocument();
        expect(document.querySelector('[data-ui="chart-legend"]')).toBeInTheDocument();
        expect(document.querySelector('[data-ui="chart-canvas"]')).toBeInTheDocument();

        const path = document.querySelector<SVGPathElement>(
            '[data-ui="chart-line"] path[data-series="revenue"]'
        );

        expect(path).toBeInTheDocument();
        expect(path?.getAttribute('d')).toMatch(/^M/);

        const table = document.querySelector('table[data-ui="chart-table"]');

        expect(table).toBeInTheDocument();
        expect(table).toHaveTextContent('Category');
        expect(table).toHaveTextContent('Revenue');
        expect(table).toHaveTextContent('Costs');
    });

    it('renders a number[] sparkline without a series prop', () => {
        render(ChartSparklineFixture);

        expect(screen.getByRole('figure', { name: 'Checkout p95 latency' })).toBeInTheDocument();
        expect(document.querySelector('[data-ui="chart-line"] path')?.getAttribute('d')).toMatch(
            /^M/
        );
        expect(document.querySelector('input[type="range"]')).not.toBeInTheDocument();
    });

    it('renders stacked bars with negative values and forced-color-adjust-none', () => {
        type BarRow = {
            month: string;
            subscriptions: number;
            refunded: number;
        };

        const barRows: BarRow[] = [
            { month: 'Jan', subscriptions: 42_000, refunded: 3_200 },
            { month: 'Feb', subscriptions: 44_500, refunded: 2_900 },
            { month: 'Mar', subscriptions: 43_800, refunded: 4_100 }
        ];
        const barSeries: ChartSeries<BarRow>[] = [
            { key: 'subscriptions', label: 'Subscriptions' },
            { key: 'refunds', label: 'Refunds', value: (row) => -row.refunded }
        ];

        renderChart({
            label: 'Net revenue',
            data: barRows,
            x: 'month',
            type: 'bar',
            stack: true,
            series: barSeries
        });

        const refundBars = document.querySelectorAll<HTMLElement>(
            '[data-ui="chart-bar"] [data-series="refunds"]'
        );
        const bars = document.querySelectorAll<HTMLElement>('[data-ui="chart-bar"] [data-series]');

        expect(refundBars.length).toBeGreaterThan(0);
        expect(bars.length).toBeGreaterThan(0);

        for (const bar of bars) {
            expect(bar.className).toContain('forced-color-adjust-none');
        }
    });

    it('renders a donut with row slices, a center total, and row legend entries', () => {
        render(ChartDonutFixture);

        const slices = document.querySelectorAll('[data-ui="chart-pie"] path');
        const value = document.querySelector('[data-ui="chart-pie"] [data-ui="chart-value"]');
        const legendItems = document.querySelectorAll('[data-ui="chart-legend-item"]');

        expect(slices).toHaveLength(5);
        expect(value).toHaveTextContent('45,920');
        expect(value).toHaveTextContent('Total');
        expect(legendItems).toHaveLength(5);
        expect(document.querySelector('[data-ui="chart-legend"]')).toHaveTextContent(
            'Organic search'
        );
        expect(document.querySelector('[data-ui="chart-legend"]')).toHaveTextContent('Email');
    });

    it('toggles hidden keys from the interactive legend', async () => {
        renderChart({
            label: 'Revenue and costs',
            data: lineRows,
            x: 'month',
            series: lineSeries
        });

        const revenue = document.querySelector<HTMLButtonElement>(
            '[data-ui="chart-legend-item"][data-series="revenue"]'
        );

        expect(revenue).toHaveAttribute('aria-pressed', 'true');
        expect(revenue).not.toHaveAttribute('data-hidden');
        expect(
            document.querySelector('[data-ui="chart-line"] path[data-series="revenue"]')
        ).toBeInTheDocument();

        await fireEvent.click(revenue as HTMLButtonElement);
        await tick();

        expect(revenue).toHaveAttribute('aria-pressed', 'false');
        expect(revenue).toHaveAttribute('data-hidden', 'true');
        expect(
            document.querySelector('[data-ui="chart-line"] path[data-series="revenue"]')
        ).not.toBeInTheDocument();

        await fireEvent.click(revenue as HTMLButtonElement);
        await tick();

        expect(revenue).toHaveAttribute('aria-pressed', 'true');
        expect(
            document.querySelector('[data-ui="chart-line"] path[data-series="revenue"]')
        ).toBeInTheDocument();
    });

    it('updates activeIndex and aria-valuetext from the keyboard range input', async () => {
        type NullRow = {
            week: string;
            value: number | null;
        };

        const rows: NullRow[] = [
            { week: 'W1', value: 12 },
            { week: 'W2', value: null },
            { week: 'W3', value: 18 }
        ];
        const series: ChartSeries<NullRow>[] = [{ key: 'value', label: 'Response time' }];
        const onActiveIndexChange = vi.fn();

        renderChart({
            label: 'Response time',
            data: rows,
            x: 'week',
            series,
            onActiveIndexChange
        });

        const input = document.querySelector<HTMLInputElement>('input[type="range"]');

        expect(input).toBeInTheDocument();
        expect(input).toHaveAttribute('aria-valuetext', 'W1, Response time 12');

        if (!input) {
            return;
        }

        input.value = '1';
        await fireEvent.input(input);
        await tick();

        expect(onActiveIndexChange).toHaveBeenCalledWith(1);
        expect(input).toHaveAttribute('aria-valuetext', 'W2, Response time no data');
        expect(document.querySelector('[data-ui="chart-table"]')).toHaveTextContent('—');
    });

    it('renders Chart.Empty when data is empty', () => {
        renderChart({
            label: 'Empty samples',
            data: [] as number[]
        });

        const empty = document.querySelector('[data-ui="chart-empty"]');

        expect(empty).toBeInTheDocument();
        expect(empty).toHaveTextContent('No data');
    });
});
