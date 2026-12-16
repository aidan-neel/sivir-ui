<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import type { ChartReferenceLineProps } from './types';

    let { x, y, label, class: className, ...rest }: ChartReferenceLineProps = $props();

    const canvas = getCanvasContext();
    const vertical = $derived((x != null) !== canvas.horizontal);
    const fraction = $derived.by(() => {
        if (y != null) {
            return canvas.fraction(y);
        }

        const index = canvas.chart.xValues.findIndex((value) => {
            return value.valueOf() === x?.valueOf();
        });

        return canvas.xPositions.positions[index];
    });
    const at = $derived((!vertical && y != null ? 1 - fraction : fraction) * 100);
</script>

{#if fraction != null}
    <div
        data-ui="chart-reference-line"
        aria-hidden="true"
        class={cn(className, 'pointer-events-none relative col-start-2 row-start-1 z-20')}
        {...rest}
    >
        <div
            class={cn(vertical ? 'inset-y-0 border-l' : 'inset-x-0 border-t', 'absolute border-dashed border-foreground-muted/60 forced-color-adjust-none [print-color-adjust:exact]')}
            style:left={vertical ? `${at}%` : undefined}
            style:top={!vertical ? `${at}%` : undefined}
        >
            {#if label}
                <span
                    class={cn(vertical ? 'top-1' : 'right-1', vertical && at > 50 && 'right-0', !vertical && at > 50 && 'bottom-0', 'absolute w-max rounded-sm bg-card/90 px-1.5 text-xs font-medium text-foreground-muted')}
                    >{label}</span
                >
            {/if}
        </div>
    </div>
{/if}
