export type CashflowDay = {
    date: Date;
    received: number;
    spent: number;
};

const DAY = 24 * 60 * 60 * 1000;
const LAST_DAY = Date.UTC(2026, 8, 12);

const rangeDays: Record<string, number> = {
    '7d': 7,
    '30d': 30,
    Quarter: 90
};

const history: CashflowDay[] = Array.from({ length: 90 }, (_, index) => {
    return {
        date: new Date(LAST_DAY - (89 - index) * DAY),
        received: Math.round(5200 + index * 34 + Math.sin(index / 3.1) * 1500),
        spent: Math.round(3900 + index * 16 + Math.cos(index / 4.3) * 900)
    };
});

export function cashflowFor(range: string): CashflowDay[] {
    return history.slice(-(rangeDays[range] ?? 30));
}
