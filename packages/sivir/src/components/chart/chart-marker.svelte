<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import type { ChartMarkerProps } from './types';

    let { series, class: className, ...rest }: ChartMarkerProps = $props();

    const canvas = getCanvasContext();
    canvas.registerInteraction();
    const entries = $derived(
        series == null
            ? [...canvas.marks('line'), ...canvas.marks('area')]
            : canvas.marks('line', series)
    );

    function marker(node: HTMLElement, key: string) {
        canvas.markerEls.set(key, node);

        return {
            destroy() {
                canvas.markerEls.delete(key);
            }
        };
    }
</script>

{#each entries as entry (entry.key)}
    <div
        use:marker={entry.key}
        data-ui="chart-marker"
        data-series={entry.key}
        aria-hidden="true"
        class="pointer-events-none absolute left-0 top-0 col-start-2 row-start-1 z-30 -m-1 size-2 opacity-0 forced-color-adjust-none transition-opacity duration-100 will-change-transform [print-color-adjust:exact] data-[visible=true]:opacity-100 motion-reduce:transition-none"
        {...rest}
    >
        <span
            class={cn(className, canvas.chart.activeSeries === entry.key && 'scale-125', 'block size-full rounded-full ring-2 ring-card forced-color-adjust-none transition-transform duration-100 [print-color-adjust:exact] motion-reduce:transition-none')}
            style:background-color={entry.colors[canvas.chart.effectiveIndex ?? 0] ?? entry.color}
        ></span>
    </div>
{/each}
