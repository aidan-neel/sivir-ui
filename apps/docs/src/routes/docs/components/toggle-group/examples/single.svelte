<script lang="ts">
    import LayoutGridIcon from '@hugeicons/core-free-icons/LayoutGridIcon';
    import ListIcon from '@hugeicons/core-free-icons/ListIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';

    let view = $state('list');
</script>

<ToggleGroup.Root type="single" bind:value={view}>
    <ToggleGroup.Item value="list" aria-label="List view">
        <Icon icon={ListIcon} size={14} />
    </ToggleGroup.Item>
    <ToggleGroup.Item value="grid" aria-label="Grid view">
        <Icon icon={LayoutGridIcon} size={14} />
    </ToggleGroup.Item>
</ToggleGroup.Root>
