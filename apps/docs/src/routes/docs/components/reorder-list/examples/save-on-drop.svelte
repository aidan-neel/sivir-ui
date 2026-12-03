<script lang="ts">
    import { ReorderList } from '@sivir-ui/svelte/components/reorder-list';

    type Stage = { id: string; name: string };

    let stages = $state<Stage[]>([
        { id: 'build', name: 'Build' },
        { id: 'test', name: 'Test' },
        { id: 'deploy', name: 'Deploy' }
    ]);
    let saved = $state('Build → Test → Deploy');

    function saveOrder(next: Stage[]) {
        saved = next.map((stage) => stage.name).join(' → ');
    }
</script>

<div class="flex flex-col gap-3">
    <ReorderList
        bind:items={stages}
        getId={(stage) => stage.id}
        getLabel={(stage) => stage.name}
        label="Pipeline stages"
        onCommit={saveOrder}
    >
        {#snippet children(stage)}
            <span class="text-sm font-medium">{stage.name}</span>
        {/snippet}
    </ReorderList>
    <p class="text-xs text-foreground-muted" role="status">Saved order: {saved}</p>
</div>
