<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextStatusProps } from '.';
    import { getComposerUsageContext } from './context.svelte';
    import { formatTokens } from './tokens';

    let { children, class: className, ...rest }: ComposerContextStatusProps = $props();
    const usage = getComposerUsageContext();
    const text = $derived.by(() => {
        if (usage.compacting) {
            return 'Compacting';
        }
        if (usage.compactAt === undefined) {
            return `${formatTokens(usage.limit - usage.used)} left`;
        }
        return usage.nearlyFull
            ? 'Compacts next turn'
            : `Compacts at ${formatTokens(usage.compactAt)}`;
    });
</script>

<span
    {...rest}
    data-ui="composer-context-status"
    class={cn(
        className,
        'min-w-0 text-[length:var(--font-size-label)] tabular-nums',
        usage.nearlyFull && !usage.compacting ? 'text-warning' : 'text-foreground-muted'
    )}
>
    {#if children}
        {@render children()}
    {:else}
        {text}
    {/if}
</span>
