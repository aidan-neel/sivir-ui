<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import type { ChartGridProps } from './types';

    let { class: className, ...rest }: ChartGridProps = $props();

    const canvas = getCanvasContext();
</script>

<div
    data-ui="chart-grid"
    aria-hidden="true"
    class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-0')}
    {...rest}
>
    {#each canvas.yTicks as tick}
        {@const at = canvas.fraction(tick) * 100}
        {@const zero = tick === 0 && canvas.domain.min < 0 && canvas.domain.max > 0}
        <div
            class={cn(zero ? 'bg-border-strong' : 'bg-border/70', canvas.horizontal ? 'inset-y-0 w-px' : 'inset-x-0 h-px', 'absolute forced-color-adjust-none [print-color-adjust:exact]')}
            style:left={canvas.horizontal ? `${at}%` : undefined}
            style:bottom={!canvas.horizontal ? `${at}%` : undefined}
        ></div>
    {/each}
</div>
