import { type ToastAction, toast } from '@sivir-ui/svelte/components/toast';
import { createContext } from 'svelte';
import { contactEmail, seedDeals, seedTasks, slug } from './crm-seed.js';
import {
    daysBetween,
    formatMoney,
    isOpenStage,
    ME,
    STAGE_LABELS,
    STAGES,
    TODAY
} from './crm-stages.js';
import type {
    ActivityKind,
    Deal,
    DealView,
    MetricKey,
    NewDeal,
    OwnerName,
    Range,
    SortKey,
    StageId
} from './crm-types.js';

const STALLED_AFTER_DAYS = 21;

export const VIEW_LABELS: Record<DealView, string> = {
    open: 'Deals',
    mine: 'My deals',
    closing: 'Closing this month',
    stalled: 'Stalled',
    closed: 'Won and lost'
};

export function isStalled(deal: Deal) {
    return isOpenStage(deal.stage) && daysBetween(deal.lastActivity, TODAY) >= STALLED_AFTER_DAYS;
}

function inView(deal: Deal, view: DealView) {
    if (view === 'closed') {
        return !isOpenStage(deal.stage);
    }

    if (!isOpenStage(deal.stage)) {
        return false;
    }

    if (view === 'mine') {
        return deal.owner === ME;
    }

    if (view === 'closing') {
        return deal.closes.slice(0, 7) === TODAY.slice(0, 7);
    }

    return view === 'stalled' ? isStalled(deal) : true;
}

function compareDeals(left: Deal, right: Deal, key: SortKey) {
    if (key === 'value') {
        return left.value - right.value;
    }

    if (key === 'stage') {
        return STAGES.indexOf(left.stage) - STAGES.indexOf(right.stage);
    }

    return left[key].localeCompare(right[key]);
}

/** The sample sales app Studio previews a theme on. */
export class CrmState {
    screen = $state<'overview' | 'deals'>('overview');
    view = $state<DealView>('open');
    query = $state('');
    stage = $state<StageId | 'all'>('all');
    owner = $state<OwnerName | 'all'>('all');
    sortKey = $state<SortKey>('closes');
    sortAscending = $state(true);
    metric = $state<MetricKey>('won');
    range = $state<Range>('12');
    deals = $state<Deal[]>(seedDeals());
    tasks = $state(seedTasks());
    selected = $state<string[]>([]);
    openId = $state<string | null>(null);
    newDealOpen = $state(false);
    commandOpen = $state(false);
    sidebarOpen = $state(false);
    muted = $state(false);

    readonly visibleDeals = $derived.by(() => {
        const query = this.query.trim().toLowerCase();
        const direction = this.sortAscending ? 1 : -1;

        return this.deals
            .filter((deal) => {
                const text =
                    `${deal.company} ${deal.title} ${deal.contact?.name ?? ''}`.toLowerCase();

                return (
                    inView(deal, this.view) &&
                    (this.stage === 'all' || deal.stage === this.stage) &&
                    (this.owner === 'all' || deal.owner === this.owner) &&
                    text.includes(query)
                );
            })
            .sort((left, right) => {
                return (
                    compareDeals(left, right, this.sortKey) * direction ||
                    left.company.localeCompare(right.company)
                );
            });
    });
    readonly selectedDeals = $derived(
        this.visibleDeals.filter((deal) => this.selected.includes(deal.id))
    );
    readonly openDeal = $derived(this.deals.find((deal) => deal.id === this.openId) ?? null);
    readonly closingNext = $derived(
        this.deals
            .filter((deal) => isOpenStage(deal.stage))
            .sort((left, right) => left.closes.localeCompare(right.closes))
            .slice(0, 5)
    );
    readonly filtered = $derived(
        this.query.trim() !== '' || this.stage !== 'all' || this.owner !== 'all'
    );

    #nextId = 1;

    notify = (title: string, actions?: ToastAction[]) => {
        if (this.muted) {
            return;
        }

        toast({
            title,
            actions,
            type: 'success',
            duration: actions ? 5000 : 2000
        });
    };

    showOverview = () => {
        this.screen = 'overview';
        this.sidebarOpen = false;
    };

    showView = (view: DealView, stage: StageId | 'all' = 'all') => {
        this.screen = 'deals';
        this.view = view;
        this.openId = null;
        this.selected = [];
        this.clearFilters();
        this.stage = stage;
        this.sidebarOpen = false;
    };

    showDeal = (id: string) => {
        const deal = this.deals.find((candidate) => candidate.id === id);

        if (!deal) {
            return;
        }

        if (this.screen !== 'deals' || !this.visibleDeals.includes(deal)) {
            this.showView(isOpenStage(deal.stage) ? 'open' : 'closed');
        }

        this.openId = id;
    };

    clearFilters = () => {
        this.query = '';
        this.stage = 'all';
        this.owner = 'all';
    };

    sortBy = (key: SortKey) => {
        if (this.sortKey === key) {
            this.sortAscending = !this.sortAscending;
            return;
        }

        this.sortKey = key;
        this.sortAscending = key !== 'value';
    };

    select = (id: string, checked: boolean) => {
        this.selected = checked
            ? [...this.selected, id]
            : this.selected.filter((candidate) => candidate !== id);
    };

    selectAll = (checked: boolean) => {
        this.selected = checked ? this.visibleDeals.map((deal) => deal.id) : [];
    };

    moveTo = (ids: readonly string[], stage: StageId) => {
        const moved = this.deals.filter((deal) => ids.includes(deal.id) && deal.stage !== stage);

        for (const deal of moved) {
            deal.stage = stage;

            if (!isOpenStage(stage)) {
                deal.closes = TODAY;
            }

            this.#log(deal, 'stage', `Moved to ${STAGE_LABELS[stage]}`);
        }

        this.selected = [];

        if (moved.length > 0) {
            this.notify(this.#summary(moved, `moved to ${STAGE_LABELS[stage]}`));
        }
    };

    assign = (ids: readonly string[], owner: OwnerName) => {
        const assigned = this.deals.filter((deal) => ids.includes(deal.id) && deal.owner !== owner);

        for (const deal of assigned) {
            deal.owner = owner;
        }

        this.selected = [];

        if (assigned.length > 0) {
            this.notify(this.#summary(assigned, `assigned to ${owner}`));
        }
    };

    remove = (ids: readonly string[]) => {
        const before = [...this.deals];
        const removed = before.filter((deal) => ids.includes(deal.id));

        this.deals = before.filter((deal) => !ids.includes(deal.id));
        this.selected = [];

        if (this.openId && ids.includes(this.openId)) {
            this.openId = null;
        }

        this.notify(this.#summary(removed, 'deleted'), [
            {
                label: 'Undo',
                variant: 'secondary',
                callback: () => {
                    this.deals = [...this.deals, ...removed];
                }
            }
        ]);
    };

    addNote = (id: string, text: string) => {
        const deal = this.deals.find((candidate) => candidate.id === id);
        const note = text.trim();

        if (deal && note !== '') {
            this.#log(deal, 'note', note);
        }
    };

    create = ({ contactName, ...values }: NewDeal) => {
        const company = values.company.trim();
        const contact = contactName.trim();
        const title = values.title.trim();

        if (company === '' || !(values.value > 0) || values.closes === '') {
            return false;
        }

        const id = `${slug(company)}-new-${this.#nextId}`;

        this.#nextId += 1;
        this.deals.push({
            ...values,
            id,
            company,
            title: title === '' ? 'New deal' : title,
            created: TODAY,
            lastActivity: TODAY,
            contact:
                contact === ''
                    ? null
                    : {
                          name: contact,
                          role: 'Main contact',
                          email: contactEmail(contact, company)
                      },
            activity: [
                {
                    id: `${id}-created`,
                    kind: 'stage',
                    text: 'Created the deal',
                    by: ME,
                    date: TODAY
                }
            ]
        });
        this.newDealOpen = false;
        this.showDeal(id);
        this.notify(`${company} added, ${formatMoney(values.value)}`);

        return true;
    };

    reset = () => {
        this.deals = seedDeals();
        this.tasks = seedTasks();
        this.openId = null;
        this.selected = [];
        this.clearFilters();
        this.notify('Sample data restored');
    };

    #log(deal: Deal, kind: ActivityKind, text: string) {
        deal.lastActivity = TODAY;
        deal.activity.unshift({
            id: `activity-${this.#nextId}`,
            kind,
            text,
            by: ME,
            date: TODAY
        });
        this.#nextId += 1;
    }

    #summary(deals: readonly Deal[], change: string) {
        return deals.length === 1
            ? `${deals[0].company} ${change}`
            : `${deals.length} deals ${change}`;
    }
}

export const [getCrm, setCrm] = createContext<CrmState>();
