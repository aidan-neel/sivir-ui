import type { DealSeed } from './crm-seed.js';

export const openDeals: DealSeed[] = [
    {
        company: 'Juniper Health',
        title: 'Clinic scheduling, 14 sites',
        value: 86_000,
        stage: 'negotiation',
        owner: 'Maya',
        created: '2026-08-24',
        closes: '2026-11-24',
        lastActivity: '2026-11-17',
        contact: {
            name: 'Elena Marsh',
            role: 'VP Operations'
        },
        latest: {
            kind: 'meeting',
            text: 'Security review is signed off. Elena wants the first four clinics live before the holidays.'
        }
    },
    {
        company: 'Kestrel Logistics',
        title: 'Dispatch rollout',
        value: 64_500,
        stage: 'proposal',
        owner: 'Theo',
        created: '2026-09-08',
        closes: '2026-11-27',
        lastActivity: '2026-11-16',
        contact: {
            name: 'Owen Hart',
            role: 'Head of Dispatch'
        },
        latest: {
            kind: 'call',
            text: 'Owen asked for a price with and without the driver app.'
        }
    },
    {
        company: 'Tidewater Boats',
        title: 'Service bookings',
        value: 18_200,
        stage: 'demo',
        owner: 'Priya',
        created: '2026-10-12',
        closes: '2026-12-11',
        lastActivity: '2026-11-13',
        contact: {
            name: 'Nadia Flores',
            role: 'General Manager'
        },
        latest: {
            kind: 'meeting',
            text: 'The demo went well. Nadia wants to see winter storage bookings next.'
        }
    },
    {
        company: 'Marlow Hotels',
        title: 'Housekeeping, 9 properties',
        value: 112_000,
        stage: 'negotiation',
        owner: 'Noor',
        created: '2026-07-20',
        closes: '2026-11-30',
        lastActivity: '2026-11-18',
        contact: {
            name: 'Simon Adler',
            role: 'Operations Director'
        },
        latest: {
            kind: 'email',
            text: 'Simon sent the contract back with two changes to the cancellation terms.'
        }
    },
    {
        company: 'Halcyon Studio',
        title: 'Team plan renewal',
        value: 9600,
        stage: 'proposal',
        owner: 'Maya',
        created: '2026-10-19',
        closes: '2026-11-20',
        lastActivity: '2026-11-12',
        contact: {
            name: 'Ines Duarte',
            role: 'Studio Manager'
        },
        latest: {
            kind: 'email',
            text: 'Sent the renewal quote with the annual discount.'
        }
    },
    {
        company: 'Bramble Foods',
        title: 'Route planning pilot',
        value: 27_400,
        stage: 'qualified',
        owner: 'Theo',
        created: '2026-11-02',
        closes: '2026-12-18',
        lastActivity: '2026-11-10',
        contact: {
            name: 'Caleb Stone',
            role: 'Fleet Lead'
        },
        latest: {
            kind: 'call',
            text: 'Twelve vans, two depots. The current contract ends in January.'
        }
    },
    {
        company: 'Fieldwork Labs',
        title: 'Lab equipment booking',
        value: 15_800,
        stage: 'demo',
        owner: 'Maya',
        created: '2026-10-05',
        closes: '2026-12-04',
        lastActivity: '2026-11-17',
        contact: {
            name: 'Ruth Okafor',
            role: 'Lab Director'
        },
        latest: {
            kind: 'meeting',
            text: 'Ruth is bringing the facilities team to a second demo.'
        }
    },
    {
        company: 'Pinecrest Schools',
        title: 'Maintenance requests',
        value: 42_000,
        stage: 'proposal',
        owner: 'Priya',
        created: '2026-09-14',
        closes: '2026-12-15',
        lastActivity: '2026-10-21',
        contact: {
            name: 'Gareth Lowe',
            role: 'Facilities Manager'
        },
        latest: {
            kind: 'email',
            text: 'The board meets on December 8. No answer on the proposal yet.'
        }
    },
    {
        company: 'Everline Rail',
        title: 'Crew scheduling',
        value: 148_000,
        stage: 'demo',
        owner: 'Noor',
        created: '2026-09-28',
        closes: '2027-01-22',
        lastActivity: '2026-11-11',
        contact: {
            name: 'Mina Sato',
            role: 'Crew Planning Lead'
        },
        latest: {
            kind: 'meeting',
            text: 'Mina needs rest rules for three regions before a trial.'
        }
    },
    {
        company: 'Riverline Press',
        title: 'Print queue planning',
        value: 12_900,
        stage: 'qualified',
        owner: 'Maya',
        created: '2026-10-26',
        closes: '2026-12-22',
        lastActivity: '2026-10-26',
        contact: {
            name: 'Peter Vance',
            role: 'Production Lead'
        },
        latest: {
            kind: 'call',
            text: 'Peter is comparing two other tools and will decide in December.'
        }
    },
    {
        company: 'Cobalt Dental',
        title: 'Front desk, 6 practices',
        value: 31_500,
        stage: 'negotiation',
        owner: 'Priya',
        created: '2026-09-01',
        closes: '2026-11-19',
        lastActivity: '2026-11-16',
        contact: {
            name: 'Leah Brandt',
            role: 'Practice Director'
        },
        latest: {
            kind: 'call',
            text: 'Leah agreed on price. Waiting for the signed order form.'
        }
    },
    {
        company: 'Oak & Pine',
        title: 'Workshop scheduling',
        value: 7800,
        stage: 'qualified',
        owner: 'Noor',
        created: '2026-11-09',
        closes: '2026-12-29',
        lastActivity: '2026-11-09',
        contact: {
            name: 'Tom Ellery',
            role: 'Owner'
        },
        latest: {
            kind: 'email',
            text: 'Came in through the website. Wants a call after Thanksgiving.'
        }
    },
    {
        company: 'Sable Robotics',
        title: 'Field service',
        value: 73_000,
        stage: 'proposal',
        owner: 'Theo',
        created: '2026-08-31',
        closes: '2026-12-08',
        lastActivity: '2026-10-15',
        contact: {
            name: 'Dana Whitlock',
            role: 'Service Director'
        },
        latest: {
            kind: 'email',
            text: 'Dana is waiting on a budget for next year.'
        }
    },
    {
        company: 'Lantern Films',
        title: 'Crew and kit booking',
        value: 21_300,
        stage: 'demo',
        owner: 'Maya',
        created: '2026-10-14',
        closes: '2026-11-28',
        lastActivity: '2026-11-14',
        contact: {
            name: 'Hugo Meyer',
            role: 'Line Producer'
        },
        latest: {
            kind: 'meeting',
            text: 'Hugo wants to test it on the spring shoot.'
        }
    },
    {
        company: 'Copper & Co',
        title: 'Store visits',
        value: 11_200,
        stage: 'proposal',
        owner: 'Noor',
        created: '2026-10-01',
        closes: '2026-11-13',
        lastActivity: '2026-10-20',
        contact: {
            name: 'Alice Penn',
            role: 'Retail Manager'
        },
        latest: {
            kind: 'email',
            text: 'Asked Alice for a new decision date.'
        }
    },
    {
        company: 'Hollis Architects',
        title: 'Site inspection plan',
        value: 24_600,
        stage: 'qualified',
        owner: 'Priya',
        created: '2026-11-05',
        closes: '2027-01-08',
        lastActivity: '2026-11-17',
        contact: {
            name: 'Ben Hollis',
            role: 'Partner'
        },
        latest: {
            kind: 'call',
            text: 'Ben needs photo reports for planning submissions.'
        }
    },
    {
        company: 'Redwing Cycles',
        title: 'Repair bookings',
        value: 8900,
        stage: 'demo',
        owner: 'Theo',
        created: '2026-10-22',
        closes: '2026-12-02',
        lastActivity: '2026-11-12',
        contact: {
            name: 'Carla Nunes',
            role: 'Operations Lead'
        },
        latest: {
            kind: 'meeting',
            text: 'Carla asked whether customers can book by text message.'
        }
    },
    {
        company: 'Foxglove Skincare',
        title: 'Appointments, 5 stores',
        value: 19_400,
        stage: 'negotiation',
        owner: 'Maya',
        created: '2026-09-21',
        closes: '2026-11-26',
        lastActivity: '2026-11-18',
        contact: {
            name: 'Sophie Lind',
            role: 'Head of Retail'
        },
        latest: {
            kind: 'email',
            text: 'Sophie sent the order form to her finance team.'
        }
    },
    {
        company: 'Quarry Street Coffee',
        title: 'Shift planning',
        value: 13_700,
        stage: 'qualified',
        owner: 'Noor',
        created: '2026-10-28',
        closes: '2026-12-16',
        lastActivity: '2026-11-06',
        contact: {
            name: 'Milo Reyes',
            role: 'Operations Manager'
        },
        latest: {
            kind: 'call',
            text: 'Eight shops now and two more opening in March.'
        }
    },
    {
        company: 'Assembly Works',
        title: 'Warehouse shifts',
        value: 56_200,
        stage: 'proposal',
        owner: 'Priya',
        created: '2026-09-10',
        closes: '2026-12-10',
        lastActivity: '2026-11-15',
        contact: {
            name: 'Karen Osei',
            role: 'Plant Manager'
        },
        latest: {
            kind: 'meeting',
            text: 'Karen walked us through the night shift handover.'
        }
    },
    {
        company: 'Harbor Veterinary',
        title: 'Appointments and reminders',
        value: 16_500,
        stage: 'demo',
        owner: 'Theo',
        created: '2026-10-08',
        closes: '2026-12-09',
        lastActivity: '2026-10-19',
        contact: {
            name: 'Rafael Costa',
            role: 'Practice Manager'
        },
        latest: {
            kind: 'email',
            text: 'Sent two times for a second demo. No reply yet.'
        }
    }
];
