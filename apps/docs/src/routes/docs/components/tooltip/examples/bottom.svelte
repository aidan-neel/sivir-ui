<script lang="ts">
    import HelpCircleIcon from '@hugeicons/core-free-icons/HelpCircleIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Tooltip from '@sivir-ui/svelte/components/tooltip';
</script>

<Tooltip.Root placement="bottom">
    <Tooltip.Trigger>
        <button
            type="button"
            class="inline-flex size-8 items-center justify-center rounded-[var(--radius-md)] text-foreground-muted transition-colors hover:bg-secondary hover:text-foreground"
            aria-label="Help"
        >
            <Icon icon={HelpCircleIcon} size={16} />
        </button>
    </Tooltip.Trigger>
    <Tooltip.Content>Learn more about this setting</Tooltip.Content>
</Tooltip.Root>
