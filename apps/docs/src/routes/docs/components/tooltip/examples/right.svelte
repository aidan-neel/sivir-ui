<script lang="ts">
    import ChevronRightIcon from '@hugeicons/core-free-icons/ChevronRightIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
</script>

<Tooltip.Root placement="right">
    <Tooltip.Trigger>
        <button
            type="button"
            class="inline-flex size-8 items-center justify-center rounded-[var(--radius-md)] text-foreground-muted transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Next"
        >
            <Icon icon={ChevronRightIcon} size={16} />
        </button>
    </Tooltip.Trigger>
    <Tooltip.Content>Next item</Tooltip.Content>
</Tooltip.Root>
