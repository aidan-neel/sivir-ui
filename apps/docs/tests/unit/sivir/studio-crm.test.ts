import { describe, expect, it } from 'vitest';
import { metricPoints, summarizeMetric } from '#lib/components/studio/crm/crm-metrics.js';
import { isOpenStage, TODAY } from '#lib/components/studio/crm/crm-stages.js';
import { CrmState, isStalled } from '#lib/components/studio/crm/crm-state.svelte.js';
import type { NewDeal } from '#lib/components/studio/crm/crm-types.js';

function quietCrm() {
    const crm = new CrmState();
    crm.muted = true;

    return crm;
}

function newDeal(changes: Partial<NewDeal> = {}): NewDeal {
    return {
        company: 'Larkfield Dairy',
        contactName: 'Jo Rivers',
        title: 'Route planning',
        value: 24_000,
        stage: 'qualified',
        owner: 'Maya',
        closes: '2026-12-18',
        ...changes
    };
}

describe('Studio CRM deals', () => {
    it('shows the deals each view promises', () => {
        const crm = quietCrm();

        expect(crm.visibleDeals.every((deal) => isOpenStage(deal.stage))).toBe(true);

        crm.showView('mine');
        expect(crm.visibleDeals.length).toBeGreaterThan(0);
        expect(crm.visibleDeals.every((deal) => deal.owner === 'Maya')).toBe(true);

        crm.showView('closing');
        expect(crm.visibleDeals.length).toBeGreaterThan(0);
        expect(crm.visibleDeals.every((deal) => deal.closes.startsWith('2026-11'))).toBe(true);

        crm.showView('stalled');
        expect(crm.visibleDeals.length).toBeGreaterThan(0);
        expect(crm.visibleDeals.every(isStalled)).toBe(true);

        crm.showView('closed');
        expect(crm.visibleDeals.length).toBeGreaterThan(0);
        expect(crm.visibleDeals.some((deal) => isOpenStage(deal.stage))).toBe(false);
    });

    it('sorts by value from the largest, then reverses', () => {
        const crm = quietCrm();
        crm.sortBy('value');
        const values = crm.visibleDeals.map((deal) => deal.value);

        expect(values).toEqual([...values].sort((left, right) => right - left));

        crm.sortBy('value');
        expect(crm.visibleDeals.map((deal) => deal.value)).toEqual(values.toReversed());
    });

    it('acts only on selected deals that the filters still show', () => {
        const crm = quietCrm();
        const [first, second] = crm.visibleDeals;
        crm.select(first.id, true);
        crm.select(second.id, true);
        crm.query = first.company;

        expect(crm.selectedDeals.map((deal) => deal.id)).toEqual([first.id]);
    });

    it('closes a won deal today and moves its value out of the pipeline', () => {
        const crm = quietCrm();
        const [deal] = crm.visibleDeals;
        const pipeline = summarizeMetric(crm.deals, 'pipeline', '12').value;
        const won = summarizeMetric(crm.deals, 'won', '12').value;
        crm.moveTo([deal.id], 'won');

        expect(crm.deals.find((candidate) => candidate.id === deal.id)?.closes).toBe(TODAY);
        expect(summarizeMetric(crm.deals, 'pipeline', '12').value).toBe(pipeline - deal.value);
        expect(summarizeMetric(crm.deals, 'won', '12').value).toBe(won + deal.value);
    });

    it('opens a deal that the current filters hide', () => {
        const crm = quietCrm();
        const lost = crm.deals.find((deal) => deal.stage === 'lost');
        crm.query = 'nothing matches this';
        crm.showDeal(lost?.id ?? '');

        expect(crm.view).toBe('closed');
        expect(crm.openDeal?.id).toBe(lost?.id);
        expect(crm.visibleDeals).toContain(crm.openDeal);
    });

    it('creates and opens a deal', () => {
        const crm = quietCrm();
        crm.newDealOpen = true;

        expect(crm.create(newDeal())).toBe(true);
        expect(crm.newDealOpen).toBe(false);
        expect(crm.openDeal?.company).toBe('Larkfield Dairy');
        expect(crm.visibleDeals).toContain(crm.openDeal);
    });

    it.each([{ company: '  ' }, { value: 0 }, { closes: '' }])(
        'refuses a deal with a missing field: %o',
        (changes) => {
            const crm = quietCrm();
            const count = crm.deals.length;

            expect(crm.create(newDeal(changes))).toBe(false);
            expect(crm.deals).toHaveLength(count);
        }
    );

    it('closes the open deal when it is deleted, and restores the sample', () => {
        const crm = quietCrm();
        const count = crm.deals.length;
        const [deal] = crm.visibleDeals;
        crm.showDeal(deal.id);
        crm.remove([deal.id]);

        expect(crm.openDeal).toBeNull();
        expect(crm.deals).toHaveLength(count - 1);

        crm.reset();
        expect(crm.deals).toHaveLength(count);
    });
});

describe('Studio CRM metrics', () => {
    it.each(['6', '12'] as const)('charts the total shown for the last %s months', (range) => {
        const { deals } = new CrmState();
        const points = metricPoints(deals, 'won', range);
        const total = points.reduce((sum, point) => sum + point.current, 0);

        expect(points).toHaveLength(Number(range));
        expect(points.at(-1)?.month).toBe('Nov');
        expect(points.every((point) => Number.isFinite(point.previous))).toBe(true);
        expect(summarizeMetric(deals, 'won', range).value).toBe(total);
    });
});
