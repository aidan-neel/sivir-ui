<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ChartHeaderProps } from './types';

    let { children, class: className, ...rest }: ChartHeaderProps = $props();
</script>

<div
    data-ui="chart-header"
    class={cn(className, 'flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2')}
    {...rest}
>
    {#if children}
        {@render children()}
    {/if}
</div>
