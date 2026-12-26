<script lang="ts">
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';

    let {
        streaming = false,
        stopped = false,
        duration,
        name,
        status,
        open = $bindable(false),
        onOpenChange,
        onRetry
    }: {
        streaming?: boolean;
        stopped?: boolean;
        duration?: number;
        name?: string;
        status?: string;
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        onRetry?: () => void;
    } = $props();
</script>

<Reasoning.Root {streaming} {stopped} {duration} bind:open {onOpenChange}>
    <Reasoning.Trigger {name} {status}>
        {#snippet action(state)}
            {#if state.stopped}
                <button type="button" onclick={onRetry}>Try again</button>
            {/if}
        {/snippet}
    </Reasoning.Trigger>
    <Reasoning.Content>
        <p>Codes cannot stack at checkout.</p>
    </Reasoning.Content>
</Reasoning.Root>
