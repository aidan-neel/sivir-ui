import { closedDeals } from './crm-closed-deals.js';
import { openDeals } from './crm-open-deals.js';
import type { ActivityKind, Contact, Deal, OwnerName, StageId, Task } from './crm-types.js';

export type DealSeed = {
    company: string;
    title: string;
    value: number;
    stage: StageId;
    owner: OwnerName;
    created: string;
    closes: string;
    lastActivity: string;
    contact: Omit<Contact, 'email'>;
    latest: {
        kind: ActivityKind;
        text: string;
    };
};

const taskSeeds: Omit<Task, 'done'>[] = [
    {
        id: 'task-1',
        title: 'Send the revised terms to Simon',
        dealId: 'marlow-hotels',
        due: '2026-11-18'
    },
    {
        id: 'task-2',
        title: 'Collect the signed order form',
        dealId: 'cobalt-dental',
        due: '2026-11-18'
    },
    {
        id: 'task-3',
        title: 'Price the driver app separately',
        dealId: 'kestrel-logistics',
        due: '2026-11-19'
    },
    {
        id: 'task-4',
        title: 'Book the clinic kickoff',
        dealId: 'juniper-health',
        due: '2026-11-20'
    },
    {
        id: 'task-5',
        title: 'Call Alice about a new date',
        dealId: 'copper-co',
        due: '2026-11-20'
    }
];

export function slug(company: string) {
    return company
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

export function contactEmail(name: string, company: string) {
    const first = slug(name.split(' ')[0]);

    return `${first}@${slug(company).replaceAll('-', '')}.example`;
}

export function seedDeals(): Deal[] {
    return [...openDeals, ...closedDeals].map(({ latest, contact, ...deal }) => {
        const id = slug(deal.company);

        return {
            ...deal,
            id,
            contact: {
                ...contact,
                email: contactEmail(contact.name, deal.company)
            },
            activity: [
                {
                    id: `${id}-latest`,
                    kind: latest.kind,
                    text: latest.text,
                    by: deal.owner,
                    date: deal.lastActivity
                },
                {
                    id: `${id}-created`,
                    kind: 'stage',
                    text: 'Created the deal',
                    by: deal.owner,
                    date: deal.created
                }
            ]
        };
    });
}

export function seedTasks(): Task[] {
    return taskSeeds.map((task) => {
        return {
            ...task,
            done: false
        };
    });
}
