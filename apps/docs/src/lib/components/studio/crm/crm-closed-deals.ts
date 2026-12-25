import type { DealSeed } from './crm-seed.js';

export const closedDeals: DealSeed[] = [
    {
        company: 'Northwind Trading',
        title: 'Delivery slots',
        value: 38_700,
        stage: 'won',
        owner: 'Maya',
        created: '2026-08-17',
        closes: '2026-11-04',
        lastActivity: '2026-11-04',
        contact: {
            name: 'Judith Kemp',
            role: 'Supply Chain Lead'
        },
        latest: {
            kind: 'call',
            text: 'Judith signed. Onboarding starts on November 23.'
        }
    },
    {
        company: 'Mercury Goods',
        title: 'Returns scheduling',
        value: 29_800,
        stage: 'won',
        owner: 'Theo',
        created: '2026-09-02',
        closes: '2026-11-09',
        lastActivity: '2026-11-09',
        contact: {
            name: 'Victor Lang',
            role: 'Logistics Manager'
        },
        latest: {
            kind: 'email',
            text: 'The signed order form is in.'
        }
    },
    {
        company: 'Brightwater Pools',
        title: 'Technician routes',
        value: 17_600,
        stage: 'won',
        owner: 'Priya',
        created: '2026-09-16',
        closes: '2026-11-12',
        lastActivity: '2026-11-12',
        contact: {
            name: 'Amy Doyle',
            role: 'Service Manager'
        },
        latest: {
            kind: 'call',
            text: 'Amy chose the annual plan for eleven technicians.'
        }
    },
    {
        company: 'Ridge Outfitters',
        title: 'Rental bookings',
        value: 44_900,
        stage: 'won',
        owner: 'Noor',
        created: '2026-07-29',
        closes: '2026-11-16',
        lastActivity: '2026-11-16',
        contact: {
            name: 'Lucas Frey',
            role: 'Rental Director'
        },
        latest: {
            kind: 'meeting',
            text: 'Lucas signed for all six locations.'
        }
    },
    {
        company: 'Palisade Gyms',
        title: 'Class booking',
        value: 33_000,
        stage: 'lost',
        owner: 'Theo',
        created: '2026-08-12',
        closes: '2026-11-06',
        lastActivity: '2026-11-06',
        contact: {
            name: 'Erin Walsh',
            role: 'Regional Manager'
        },
        latest: {
            kind: 'call',
            text: 'Erin stayed with the current tool for another year.'
        }
    },
    {
        company: 'Sunfield Solar',
        title: 'Install crews',
        value: 51_000,
        stage: 'lost',
        owner: 'Priya',
        created: '2026-08-05',
        closes: '2026-11-11',
        lastActivity: '2026-11-11',
        contact: {
            name: 'Marcus Bell',
            role: 'Operations Lead'
        },
        latest: {
            kind: 'email',
            text: 'The budget was frozen until the second quarter.'
        }
    }
];
