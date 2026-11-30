<script lang="ts">
    import { ReorderList } from '@sivir-ui/svelte/components/reorder-list';

    let priorities = $state([
        { id: 'security', name: 'Security fixes' },
        { id: 'billing', name: 'Billing migration' },
        { id: 'onboarding', name: 'Onboarding refresh' }
    ]);
</script>

<ReorderList
    bind:items={priorities}
    getId={(item) => item.id}
    getLabel={(item) => item.name}
    label="Quarter priorities"
    disabled
>
    {#snippet children(item)}
        <span class="text-sm font-medium">{item.name}</span>
    {/snippet}
</ReorderList>
