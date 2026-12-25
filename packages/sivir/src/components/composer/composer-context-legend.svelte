<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextLegendProps } from '.';
    import { getComposerUsageContext } from './context.svelte';
    import { formatTokens } from './tokens';

    let {
        orientation = 'vertical',
        class: className,
        ...rest
    }: ComposerContextLegendProps = $props();
    const usage = getComposerUsageContext();
    const horizontal = $derived(orientation === 'horizontal');
</script>

<ul
    {...rest}
    data-ui="composer-context-legend"
    class={cn(
        className,
        'flex min-w-0 text-[length:var(--font-size-label)] text-foreground',
        horizontal ? 'items-center gap-4' : 'flex-col gap-3'
    )}
>
    {#each usage.spans as span, index (index)}
        <li class="flex shrink-0 items-center gap-2 leading-none whitespace-nowrap">
            <span
                aria-hidden="true"
                style:background-color={span.color}
                class="size-2 shrink-0 rounded-full"
            ></span>
            {span.label}
            <span class={cn('text-foreground-muted tabular-nums', !horizontal && 'ms-auto')}>
                {formatTokens(span.tokens)}
            </span>
        </li>
    {/each}
</ul>
