<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { getChartContext } from './context.svelte';
    import type { ChartKeyProps } from './types';

    let { name, class: className, ...rest }: ChartKeyProps = $props();

    const chart = getChartContext();
    const appearance = $derived(chart.getKeyAppearance(name));
    const line = $derived(appearance.type === 'line');
    const dashed = $derived(line && appearance.dashed);
    const area = $derived(appearance.type === 'area');
    const bar = $derived(appearance.type === 'bar');
    const swatchClass = $derived.by(() => {
        if (dashed) {
            return 'h-0 w-3 border-t-2 border-dashed';
        }

        if (line) {
            return 'h-0.5 w-3 rounded-full';
        }

        if (area) {
            return 'h-2.5 w-3 rounded-xs border-t-2';
        }

        if (bar) {
            return 'size-2.5 rounded-xs';
        }

        return 'size-2.5 rounded-full';
    });
    const fill = $derived.by(() => {
        if (dashed) {
            return undefined;
        }

        if (area) {
            return `color-mix(in srgb, ${appearance.color} 20%, transparent)`;
        }

        return appearance.color;
    });
    const stroke = $derived(dashed || area ? appearance.color : undefined);
</script>

<span
    data-ui="chart-key"
    data-series={name}
    data-type={appearance.type}
    aria-hidden="true"
    class={cn(
        className,
        swatchClass,
        'inline-block shrink-0 forced-color-adjust-none [print-color-adjust:exact]'
    )}
    style:background-color={fill}
    style:border-color={stroke}
    {...rest}
></span>
