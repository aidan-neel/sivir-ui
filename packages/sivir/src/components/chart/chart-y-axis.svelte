<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import { formatCompactTick } from './engine/format';
    import type { ChartYAxisProps } from './types';

    let { ticks, format, side = 'start', class: className, ...rest }: ChartYAxisProps = $props();

    const canvas = getCanvasContext();
    const labels = $derived(
        canvas.ticks(ticks).map((tick) => {
            return {
                at: canvas.fraction(tick) * 100,
                text: formatCompactTick(tick, format ?? canvas.chart.format, canvas.chart.locale)
            };
        })
    );

    $effect(() => {
        canvas.tickCount = ticks;

        return () => {
            canvas.tickCount = undefined;
        };
    });
</script>

<div
    data-ui="chart-y-axis"
    data-side={side}
    aria-hidden="true"
    class={cn(className, canvas.horizontal ? 'col-start-2 row-start-2 h-6' : side === 'start' ? 'col-start-1 row-start-1 pr-3 text-right' : 'col-start-3 row-start-1 pl-3', 'relative min-h-0 whitespace-nowrap text-xs leading-none text-foreground-muted tabular-nums')}
    {...rest}
>
    {#each labels as label}
        {#if canvas.horizontal}
            <span
                class="absolute bottom-0"
                style:left={`${label.at}%`}
                style:translate={label.at === 0 ? '0' : label.at === 100 ? '-100% 0' : '-50% 0'}
                >{label.text}</span
            >
        {:else}
            <span class="invisible block h-0 select-none">{label.text}</span>
            <span
                class={cn(side === 'start' ? 'right-3' : 'left-3', 'absolute translate-y-1/2')}
                style:bottom={`clamp(0.5em, ${label.at}%, 100% - 0.5em)`}
                >{label.text}</span
            >
        {/if}
    {/each}
</div>
