<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextTotalProps } from '.';
    import { getComposerUsageContext } from './context.svelte';
    import { formatTokens } from './tokens';

    let { children, class: className, ...rest }: ComposerContextTotalProps = $props();
    const usage = getComposerUsageContext();
</script>

<span
    {...rest}
    data-ui="composer-context-total"
    class={cn(
        className,
        'shrink-0 text-[length:var(--font-size-label)] text-foreground tabular-nums'
    )}
>
    {#if children}
        {@render children()}
    {:else}
        {formatTokens(usage.used)}
        of {formatTokens(usage.limit)}
    {/if}
</span>
