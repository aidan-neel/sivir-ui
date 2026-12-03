<script lang="ts">
    import BoldIcon from '@hugeicons/core-free-icons/BoldIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Toggle } from '@sivir-ui/svelte/components/toggle';
</script>

<div class="flex gap-2">
    <Toggle size="sm" aria-label="Bold">
        <Icon icon={BoldIcon} size={12} />
    </Toggle>
    <Toggle aria-label="Bold">
        <Icon icon={BoldIcon} size={14} />
    </Toggle>
    <Toggle size="lg" aria-label="Bold">
        <Icon icon={BoldIcon} size={16} />
    </Toggle>
</div>
