<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getCanvasContext } from './context.svelte';
    import type { ChartCrosshairProps } from './types';

    let { class: className, ...rest }: ChartCrosshairProps = $props();

    const canvas = getCanvasContext();
    canvas.registerInteraction();
    const band = $derived(`${canvas.xPositions.bandWidth * 100}%`);
</script>

<div
    bind:this={canvas.crosshairEl}
    data-ui="chart-crosshair"
    aria-hidden="true"
    class={cn(className, canvas.hasBars ? 'z-0 rounded-sm bg-foreground/5' : 'z-20 w-px bg-border-strong', canvas.horizontal ? 'w-full' : 'h-full', 'pointer-events-none relative col-start-2 row-start-1 origin-top-left opacity-0 forced-color-adjust-none transition-opacity duration-100 will-change-transform [print-color-adjust:exact] data-[visible=true]:opacity-100 motion-reduce:transition-none')}
    style:width={canvas.hasBars && !canvas.horizontal ? band : undefined}
    style:height={canvas.hasBars && canvas.horizontal ? band : undefined}
    {...rest}
></div>
