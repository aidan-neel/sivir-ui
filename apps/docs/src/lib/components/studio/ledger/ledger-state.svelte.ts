import { toast } from '@sivir-ui/svelte/components/toast';
import { createContext } from 'svelte';

type InvoiceStatus = 'Paid' | 'Due soon' | 'Overdue' | 'Sent' | 'Draft';

type Invoice = {
    client: string;
    reference: string;
    due: string;
    amount: string;
    status: InvoiceStatus;
};

const INVOICE_PAGE_SIZE = 8;

const initialInvoices: Invoice[] = [
    {
        client: 'Northwind Trading',
        reference: 'INV-2291',
        due: 'Sep 12',
        amount: '$12,400',
        status: 'Paid'
    },
    {
        client: 'Halcyon Studio',
        reference: 'INV-2288',
        due: 'Sep 14',
        amount: '$3,150',
        status: 'Due soon'
    },
    {
        client: 'Kestrel Logistics',
        reference: 'INV-2279',
        due: 'Aug 28',
        amount: '$9,860',
        status: 'Overdue'
    },
    {
        client: 'Mercury Goods',
        reference: 'INV-2274',
        due: 'Sep 18',
        amount: '$6,720',
        status: 'Sent'
    },
    {
        client: 'Assembly Works',
        reference: 'INV-2268',
        due: 'Sep 21',
        amount: '$4,280',
        status: 'Draft'
    },
    {
        client: 'Riverline Press',
        reference: 'INV-2261',
        due: 'Sep 24',
        amount: '$2,940',
        status: 'Sent'
    },
    {
        client: 'Oak & Pine',
        reference: 'INV-2254',
        due: 'Aug 19',
        amount: '$7,110',
        status: 'Overdue'
    },
    {
        client: 'Fieldwork Labs',
        reference: 'INV-2248',
        due: 'Sep 28',
        amount: '$5,600',
        status: 'Due soon'
    },
    {
        client: 'Juniper Health',
        reference: 'INV-2243',
        due: 'Aug 30',
        amount: '$18,200',
        status: 'Paid'
    },
    {
        client: 'Copper & Co',
        reference: 'INV-2239',
        due: 'Oct 2',
        amount: '$1,980',
        status: 'Sent'
    },
    {
        client: 'Tidewater Boats',
        reference: 'INV-2231',
        due: 'Aug 22',
        amount: '$8,450',
        status: 'Paid'
    },
    {
        client: 'Lantern Films',
        reference: 'INV-2226',
        due: 'Oct 6',
        amount: '$11,300',
        status: 'Draft'
    }
];

export function notify(title: string, description: string, type: 'success' | 'error' = 'success') {
    toast({
        title,
        description,
        type,
        duration: 1800
    });
}

export function invoiceBadgeVariant(status: InvoiceStatus) {
    if (status === 'Paid') {
        return 'success';
    }

    if (status === 'Overdue') {
        return 'error';
    }

    if (status === 'Due soon') {
        return 'warning';
    }

    return 'secondary';
}

function amountOf(invoice: Invoice): number {
    return Number.parseFloat(invoice.amount.replace(/[$,]/g, ''));
}

/** The sample accounting app Studio previews a theme on. */
export class LedgerState {
    view = $state('overview');
    dashboardRange = $state('30d');
    invoices = $state<Invoice[]>(
        initialInvoices.map((invoice) => {
            return { ...invoice };
        })
    );
    invoiceModalOpen = $state(false);
    newInvoiceCustomer = $state('');
    newInvoiceNotes = $state('');
    autoReconcile = $state(true);
    reminderCadence = $state('weekly');
    reminderDays = $state(3);
    companyName = $state('Northstar Ledger');
    commandOpen = $state(false);
    settingsSections = $state<string[]>(['workspace', 'reminders']);
    selectedInvoices = $state<Record<string, boolean>>(
        Object.fromEntries(initialInvoices.map((invoice) => [invoice.reference, false]))
    );
    notifications = $state([
        {
            id: 'overdue',
            title: 'Kestrel Logistics is overdue',
            detail: '$9,860 · INV-2279',
            read: false
        },
        {
            id: 'viewed',
            title: 'Halcyon Studio viewed INV-2288',
            detail: '14 minutes ago',
            read: false
        },
        {
            id: 'paid',
            title: 'Northwind Trading paid INV-2291',
            detail: '$12,400 received',
            read: true
        }
    ]);

    #query = $state('');
    #status = $state('all');
    #page = $state(1);

    readonly visibleInvoices = $derived.by(() => {
        const query = this.#query.trim().toLowerCase();

        return this.invoices.filter((invoice) => {
            const matchesQuery =
                query === '' ||
                invoice.client.toLowerCase().includes(query) ||
                invoice.reference.toLowerCase().includes(query);
            const matchesStatus =
                this.#status === 'all' ||
                (this.#status === 'open' && invoice.status !== 'Paid') ||
                invoice.status.toLowerCase() === this.#status;

            return matchesQuery && matchesStatus;
        });
    });
    readonly invoicePageCount = $derived(
        Math.max(1, Math.ceil(this.visibleInvoices.length / INVOICE_PAGE_SIZE))
    );
    readonly pagedInvoices = $derived(
        this.visibleInvoices.slice(
            (this.invoicePage - 1) * INVOICE_PAGE_SIZE,
            this.invoicePage * INVOICE_PAGE_SIZE
        )
    );
    readonly allVisibleSelected = $derived(
        this.pagedInvoices.length > 0 &&
            this.pagedInvoices.every((invoice) => this.selectedInvoices[invoice.reference])
    );
    readonly unreadNotificationCount = $derived(
        this.notifications.filter((notification) => !notification.read).length
    );
    readonly overdueCount = $derived(
        this.invoices.filter((invoice) => invoice.status === 'Overdue').length
    );
    readonly outstandingTotal = $derived(
        this.invoices
            .filter((invoice) => invoice.status !== 'Paid')
            .reduce((sum, invoice) => sum + amountOf(invoice), 0)
    );
    readonly coverageValue = $derived.by(() => {
        if (this.dashboardRange === '7d') {
            return 54;
        }

        return this.dashboardRange === 'Quarter' ? 81 : 72;
    });
    readonly awaitingPayment = $derived(
        this.invoices.filter((invoice) => {
            return invoice.status === 'Overdue' || invoice.status === 'Due soon';
        })
    );
    readonly customers = $derived(
        [...new Set(this.invoices.map((invoice) => invoice.client))].sort()
    );
    readonly collectionStep = $derived(this.autoReconcile ? 2 : 1);

    get invoiceQuery() {
        return this.#query;
    }

    set invoiceQuery(value: string) {
        this.#query = value;
        this.#page = 1;
    }

    get invoiceStatus() {
        return this.#status;
    }

    set invoiceStatus(value: string) {
        this.#status = value;
        this.#page = 1;
    }

    get invoicePage(): number {
        return Math.min(this.#page, this.invoicePageCount);
    }

    set invoicePage(value: number) {
        this.#page = value;
    }

    toggleSelectAll = (next: boolean) => {
        for (const invoice of this.pagedInvoices) {
            this.selectedInvoices[invoice.reference] = next;
        }
    };

    markInvoicePaid = (reference: string) => {
        this.invoices = this.invoices.map((invoice) => {
            return invoice.reference === reference
                ? {
                      ...invoice,
                      status: 'Paid'
                  }
                : invoice;
        });
        notify('Payment recorded', `${reference} is marked paid.`);
    };

    createInvoice = () => {
        const client = this.newInvoiceCustomer.trim();

        if (client === '') {
            notify('Customer is required', 'Add a customer name to draft the invoice.', 'error');
            this.invoiceModalOpen = true;
            return;
        }

        const reference = `INV-${2300 + this.invoices.length}`;

        this.invoices = [
            {
                client,
                reference,
                due: 'Sep 30',
                amount: '$0',
                status: 'Draft'
            },
            ...this.invoices
        ];
        this.selectedInvoices[reference] = false;
        this.newInvoiceCustomer = '';
        this.newInvoiceNotes = '';
        this.invoiceModalOpen = false;
        this.view = 'invoices';
        this.invoicePage = 1;
        notify('Invoice drafted', `${reference} is in the queue.`);
    };

    markNotificationRead = (id: string) => {
        this.notifications = this.notifications.map((notification) => {
            return notification.id === id
                ? {
                      ...notification,
                      read: true
                  }
                : notification;
        });
    };
}

export const [getLedger, setLedger] = createContext<LedgerState>();
