export type StageId = 'qualified' | 'demo' | 'proposal' | 'negotiation' | 'won' | 'lost';

export type OwnerName = 'Maya' | 'Theo' | 'Priya' | 'Noor';

export type Contact = {
    name: string;
    role: string;
    email: string;
};

export type ActivityKind = 'call' | 'email' | 'meeting' | 'note' | 'stage';

export type Activity = {
    id: string;
    kind: ActivityKind;
    text: string;
    by: string;
    date: string;
};

export type Deal = {
    id: string;
    company: string;
    title: string;
    value: number;
    stage: StageId;
    owner: OwnerName;
    created: string;
    closes: string;
    lastActivity: string;
    contact: Contact | null;
    activity: Activity[];
};

export type Task = {
    id: string;
    title: string;
    dealId: string;
    due: string;
    done: boolean;
};

export type DealView = 'open' | 'mine' | 'closing' | 'stalled' | 'closed';

export type SortKey = 'company' | 'value' | 'stage' | 'closes';

export type MetricKey = 'won' | 'pipeline' | 'winRate' | 'cycle';

export type Range = '6' | '12';

export type NewDeal = {
    company: string;
    contactName: string;
    title: string;
    value: number;
    stage: StageId;
    owner: OwnerName;
    closes: string;
};
