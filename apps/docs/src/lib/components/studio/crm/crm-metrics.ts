import { daysBetween, isOpenStage } from './crm-stages.js';
import type { Deal, MetricKey, Range } from './crm-types.js';

type MonthTotals = {
    won: number;
    wonDeals: number;
    lostDeals: number;
    pipeline: number;
    cycle: number;
};

export type MetricPoint = {
    month: string;
    current: number;
    previous: number;
};

export type MetricSummary = {
    value: number;
    change: number;
};

const CURRENT_MONTH = 23;
const history: readonly [
    won: number,
    wonDeals: number,
    lostDeals: number,
    pipeline: number,
    cycle: number
][] = [
    [61_400, 3, 6, 412_000, 84],
    [54_800, 3, 7, 438_000, 86],
    [68_200, 4, 6, 451_000, 82],
    [79_500, 4, 7, 470_000, 83],
    [72_900, 4, 6, 498_000, 79],
    [84_300, 5, 7, 512_000, 80],
    [91_700, 5, 6, 505_000, 78],
    [77_600, 4, 7, 536_000, 81],
    [83_900, 5, 8, 548_000, 77],
    [96_400, 5, 6, 571_000, 76],
    [102_800, 6, 7, 590_000, 78],
    [94_100, 5, 6, 603_000, 75],
    [88_700, 5, 7, 611_000, 76],
    [97_300, 5, 6, 640_000, 74],
    [109_600, 6, 6, 655_000, 75],
    [104_200, 6, 7, 682_000, 72],
    [118_900, 6, 5, 701_000, 73],
    [126_400, 7, 6, 694_000, 71],
    [113_800, 6, 6, 728_000, 72],
    [134_500, 7, 5, 752_000, 70],
    [121_700, 7, 6, 769_000, 71],
    [142_300, 8, 5, 803_000, 69],
    [156_900, 8, 6, 826_000, 70]
];

export function pipelineValue(deals: readonly Deal[]) {
    return deals
        .filter((deal) => isOpenStage(deal.stage))
        .reduce((sum, deal) => sum + deal.value, 0);
}

function currentTotals(deals: readonly Deal[]): MonthTotals {
    const won = deals.filter((deal) => deal.stage === 'won');
    const days = won.reduce((sum, deal) => sum + daysBetween(deal.created, deal.closes), 0);

    return {
        won: won.reduce((sum, deal) => sum + deal.value, 0),
        wonDeals: won.length,
        lostDeals: deals.filter((deal) => deal.stage === 'lost').length,
        pipeline: pipelineValue(deals),
        cycle: won.length === 0 ? 0 : days / won.length
    };
}

function allMonths(deals: readonly Deal[]): MonthTotals[] {
    const past = history.map(([won, wonDeals, lostDeals, pipeline, cycle]) => {
        return {
            won,
            wonDeals,
            lostDeals,
            pipeline,
            cycle
        };
    });

    return [...past, currentTotals(deals)];
}

function rate(won: number, lost: number) {
    return won + lost === 0 ? 0 : won / (won + lost);
}

function monthValue(month: MonthTotals, metric: MetricKey) {
    if (metric === 'winRate') {
        return rate(month.wonDeals, month.lostDeals);
    }

    return month[metric];
}

function summarize(months: readonly MonthTotals[], metric: MetricKey) {
    const wonDeals = months.reduce((sum, month) => sum + month.wonDeals, 0);

    if (metric === 'won') {
        return months.reduce((sum, month) => sum + month.won, 0);
    }

    if (metric === 'winRate') {
        const lostDeals = months.reduce((sum, month) => sum + month.lostDeals, 0);

        return rate(wonDeals, lostDeals);
    }

    if (metric === 'cycle') {
        const days = months.reduce((sum, month) => sum + month.cycle * month.wonDeals, 0);

        return wonDeals === 0 ? 0 : days / wonDeals;
    }

    return months.at(-1)?.pipeline ?? 0;
}

function monthName(index: number) {
    return new Date(Date.UTC(2026, 10 + index - CURRENT_MONTH, 1)).toLocaleDateString('en-US', {
        month: 'short',
        timeZone: 'UTC'
    });
}

/** Totals for the last months of a range, and their change from the same length of time before. */
export function summarizeMetric(
    deals: readonly Deal[],
    metric: MetricKey,
    range: Range
): MetricSummary {
    const length = Number(range);
    const months = allMonths(deals);
    const value = summarize(months.slice(-length), metric);
    const before = summarize(months.slice(-length * 2, -length), metric);

    if (metric === 'cycle' || metric === 'winRate') {
        return {
            value,
            change: value - before
        };
    }

    return {
        value,
        change: before === 0 ? 0 : (value - before) / before
    };
}

export function metricPoints(
    deals: readonly Deal[],
    metric: MetricKey,
    range: Range
): MetricPoint[] {
    const length = Number(range);
    const months = allMonths(deals);
    const start = months.length - length;

    return months.slice(start).map((month, index) => {
        return {
            month: monthName(start + index),
            current: monthValue(month, metric),
            previous: monthValue(months[start + index - length], metric)
        };
    });
}
