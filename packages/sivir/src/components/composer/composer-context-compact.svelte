<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextCompactProps } from '.';
    import { getComposerUsageContext } from './context.svelte';

    let {
        children,
        disabled = false,
        class: className,
        ...rest
    }: ComposerContextCompactProps = $props();
    const usage = getComposerUsageContext();
</script>

{#if usage.compactable}
    <Button
        size="sm"
        variant="secondary"
        {...rest}
        type="button"
        data-ui="composer-context-compact"
        {disabled}
        aria-disabled={usage.compacting}
        class={cn(
            className,
            'shrink-0 aria-disabled:pointer-events-none aria-disabled:opacity-[var(--opacity-disabled)]'
        )}
        onclick={usage.compact}
    >
        {#if children}
            {@render children()}
        {:else}
            Compact
        {/if}
    </Button>
{/if}
