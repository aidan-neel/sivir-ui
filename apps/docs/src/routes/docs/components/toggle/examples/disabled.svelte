<script lang="ts">
    import SquarePenIcon from '@hugeicons/core-free-icons/SquarePenIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Toggle } from '@sivir-ui/svelte/components/toggle';
</script>

<div class="flex items-center gap-2">
    <Toggle aria-label="Edit">
        <Icon icon={SquarePenIcon} size={14} />
    </Toggle>
    <Toggle disabled aria-label="More options (upgrade required)">
        <Icon icon={SquarePenIcon} size={14} />
    </Toggle>
</div>
