import type { OwnerName, StageId } from './crm-types.js';

export const TODAY = '2026-11-18';
export const ME: OwnerName = 'Maya';
export const OWNERS: readonly OwnerName[] = ['Maya', 'Theo', 'Priya', 'Noor'];
export const OPEN_STAGES = ['qualified', 'demo', 'proposal', 'negotiation'] as const;
export const STAGES: readonly StageId[] = [...OPEN_STAGES, 'won', 'lost'];
export const STAGE_LABELS: Record<StageId, string> = {
    qualified: 'Qualified',
    demo: 'Demo',
    proposal: 'Proposal',
    negotiation: 'Negotiation',
    won: 'Won',
    lost: 'Lost'
};

const DAY = 86_400_000;
const shortDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
});
const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
});
const compactCurrency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1
});

export function isOpenStage(stage: StageId) {
    return stage !== 'won' && stage !== 'lost';
}

export function nextStage(stage: StageId): StageId | null {
    if (!isOpenStage(stage)) {
        return null;
    }

    return STAGES[STAGES.indexOf(stage) + 1];
}

export function daysBetween(from: string, to: string) {
    return Math.round((Date.parse(to) - Date.parse(from)) / DAY);
}

export function formatDay(date: string) {
    return date === TODAY ? 'Today' : shortDate.format(new Date(date));
}

export function formatMoney(value: number) {
    return currency.format(value);
}

export function formatCompactMoney(value: number) {
    return compactCurrency.format(value);
}
