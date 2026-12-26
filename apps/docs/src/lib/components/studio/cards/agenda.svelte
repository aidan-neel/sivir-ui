<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import { ReorderList } from '@sivir-ui/svelte/components/reorder-list';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    type AgendaItem = {
        id: string;
        name: string;
        minutes: number;
    };

    let items = $state<AgendaItem[]>([
        { id: 'opening', name: 'Opening remarks', minutes: 5 },
        { id: 'roadmap', name: 'Roadmap review', minutes: 15 },
        { id: 'critique', name: 'Design critique', minutes: 20 },
        { id: 'questions', name: 'Open questions', minutes: 10 }
    ]);
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Meeting agenda</Card.Title>
    </Card.Header>
    <Card.Content>
        <ReorderList
            bind:items
            getId={(item) => item.id}
            getLabel={(item) => item.name}
            label="Meeting agenda"
        >
            {#snippet children(item)}
                <span class="flex min-w-0 items-center justify-between gap-4">
                    <Typography.Text class="truncate">{item.name}</Typography.Text>
                    <Typography.Metadata class="shrink-0 tabular-nums">
                        {item.minutes}
                        min
                    </Typography.Metadata>
                </span>
            {/snippet}
        </ReorderList>
    </Card.Content>
</Card.Root>
