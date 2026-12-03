<script lang="ts">
    import InfoIcon from '@hugeicons/core-free-icons/InfoIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
</script>

<Tooltip.Root placement="top">
    <Tooltip.Trigger>
        <button
            type="button"
            class="inline-flex size-8 items-center justify-center rounded-[var(--radius-md)] text-foreground-muted transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="More info"
        >
            <Icon icon={InfoIcon} size={16} />
        </button>
    </Tooltip.Trigger>
    <Tooltip.Content>Required for team accounts</Tooltip.Content>
</Tooltip.Root>
