<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import { Skeleton } from '@sivir-ui/svelte/components/skeleton';
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Loading state</Card.Title>
        <Card.Description>Skeletons while the feed resolves.</Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        {#each [0, 1, 2] as row (row)}
            <div class="flex items-center gap-3">
                <Skeleton w={36} h={36} class="rounded-full" />
                <div class="flex flex-1 flex-col gap-2">
                    <Skeleton h={12} class="w-3/4" />
                    <Skeleton h={10} class="w-1/2" />
                </div>
            </div>
        {/each}
    </Card.Content>
</Card.Root>
