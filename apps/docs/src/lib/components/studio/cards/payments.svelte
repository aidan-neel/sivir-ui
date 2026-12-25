<script lang="ts">
    import MoreHorizontal from '@lucide/svelte/icons/more-horizontal';
    import { Badge, type BadgeVariant } from '@sivir-ui/svelte/components/badge';
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    type Payment = {
        id: string;
        email: string;
        status: 'Paid' | 'Pending' | 'Failed' | 'Refunded';
        amount: string;
    };

    const payments: Payment[] = [
        {
            id: 'pay-1',
            email: 'ken99@example.com',
            status: 'Paid',
            amount: '$316.00'
        },
        {
            id: 'pay-2',
            email: 'abe45@example.com',
            status: 'Paid',
            amount: '$242.00'
        },
        {
            id: 'pay-3',
            email: 'monserrat44@example.com',
            status: 'Pending',
            amount: '$837.00'
        },
        {
            id: 'pay-4',
            email: 'carmella@example.com',
            status: 'Failed',
            amount: '$721.00'
        },
        {
            id: 'pay-5',
            email: 'jason78@example.com',
            status: 'Refunded',
            amount: '$450.00'
        }
    ];

    function paymentVariant(status: Payment['status']): BadgeVariant {
        if (status === 'Paid') {
            return 'success';
        }
        if (status === 'Pending') {
            return 'warning';
        }
        if (status === 'Failed') {
            return 'error';
        }

        return 'secondary';
    }
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Payments</Card.Title>
        <Card.Description>Manage your payments.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col">
        {#each payments as payment (payment.id)}
            <div class="flex items-center gap-3 border-b border-border py-2.5 last:border-b-0">
                <div class="flex min-w-0 flex-1 flex-col">
                    <Typography.Text class="truncate">{payment.email}</Typography.Text>
                    <Typography.Metadata class="tabular-nums">
                        {payment.amount}
                    </Typography.Metadata>
                </div>
                <Badge variant={paymentVariant(payment.status)}>{payment.status}</Badge>
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger
                        variant="ghost"
                        size="icon"
                        aria-label={`Actions for ${payment.email}`}
                    >
                        <MoreHorizontal size={16} />
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content>
                        <DropdownMenu.Item>Copy payment ID</DropdownMenu.Item>
                        <DropdownMenu.Item>View customer</DropdownMenu.Item>
                        <DropdownMenu.Item>Refund</DropdownMenu.Item>
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
            </div>
        {/each}
    </Card.Content>
</Card.Root>
