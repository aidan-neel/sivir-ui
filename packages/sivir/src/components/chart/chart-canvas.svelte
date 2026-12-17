<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy } from 'svelte';
    import { CanvasState } from './canvas-state.svelte';
    import ChartArea from './chart-area.svelte';
    import ChartBar from './chart-bar.svelte';
    import ChartCrosshair from './chart-crosshair.svelte';
    import ChartEmpty from './chart-empty.svelte';
    import ChartGrid from './chart-grid.svelte';
    import ChartLine from './chart-line.svelte';
    import ChartMarker from './chart-marker.svelte';
    import ChartPie from './chart-pie.svelte';
    import ChartTable from './chart-table.svelte';
    import ChartTooltip from './chart-tooltip.svelte';
    import ChartXAxis from './chart-x-axis.svelte';
    import ChartYAxis from './chart-y-axis.svelte';
    import { getChartContext, setCanvasContext } from './context.svelte';
    import { formatNumber } from './engine/format';
    import { createTouchGestureState, HOLD_MS } from './engine/touch';
    import { createPointer } from './pointer.svelte';
    import type { ChartCanvasProps } from './types';

    let {
        orientation,
        domain,
        series,
        children,
        class: className,
        ...rest
    }: ChartCanvasProps = $props();

    const chart = getChartContext();
    const canvas = setCanvasContext(
        new CanvasState(chart, () => {
            return { orientation, domain, series };
        })
    );
    const interactive = $derived(canvas.isInteractive(!children));
    const pointer = createPointer(canvas, () => {
        return interactive;
    });
    const rangeIndex = $derived(chart.effectiveIndex ?? 0);
    const valueText = $derived.by(() => {
        const values = canvas.series.map((entry) => {
            const value = entry.values[rangeIndex];
            const text =
                value == null ? 'no data' : formatNumber(value, entry.format, chart.locale);

            return `${entry.label} ${text}`;
        });

        return [chart.xLabels[rangeIndex], ...values].join(', ');
    });

    let element: HTMLDivElement;
    let hold: ReturnType<typeof setTimeout>;
    let touch = createTouchGestureState();
    let finger: number | null = null;
    let scrollOrigin = 0;

    function connect(node: HTMLDivElement) {
        element = node;
        pointer.element = node;
    }

    function connectPlot(node: HTMLDivElement) {
        pointer.plot = node;
    }

    function down(event: PointerEvent) {
        if (!interactive || event.pointerType !== 'touch' || !event.isPrimary) {
            return;
        }

        touch = createTouchGestureState(canvas.isPie || canvas.horizontal);
        finger = event.pointerId;
        scrollOrigin = window.scrollY;
        touch.onTouchDown(event.clientX, event.clientY, event.timeStamp, scrollOrigin);
        hold = setTimeout(() => {
            if (touch.onTouchHoldTimeout() === 'hold') {
                pointer.move(event);
            }
        }, HOLD_MS);
    }

    function cancel() {
        clearTimeout(hold);
        finger = null;
        touch.onTouchCancel();
        pointer.reset();
    }

    function move(event: PointerEvent) {
        if (event.pointerType !== 'touch') {
            pointer.move(event);
            return;
        }

        if (finger !== event.pointerId) {
            return;
        }

        const phase = touch.onTouchMove(event.clientX, event.clientY);

        if (phase === 'yield') {
            cancel();
        } else if (phase === 'scrub') {
            if (!element.hasPointerCapture(event.pointerId)) {
                element.setPointerCapture(event.pointerId);
            }

            pointer.move(event);
        }
    }

    function up(event: PointerEvent) {
        if (event.pointerType !== 'touch') {
            if (event.button === 0 && chart.selectable) {
                pointer.move(event, 'pin');
            }

            return;
        }

        if (finger !== event.pointerId) {
            return;
        }

        clearTimeout(hold);
        finger = null;

        if (touch.onTouchUp(event.clientX, event.clientY, event.timeStamp) === 'tap') {
            pointer.move(event, chart.selectable ? 'pin' : 'tap');
        }
    }

    function leave(event: PointerEvent) {
        if (event.pointerType !== 'touch' && chart.interactionSource !== 'keyboard') {
            pointer.leave();
        }
    }

    function focus() {
        pointer.keyboard(rangeIndex);
    }

    function blur() {
        if (chart.interactionSource === 'keyboard') {
            pointer.leave();
        }
    }

    function input(event: Event & { currentTarget: HTMLInputElement }) {
        pointer.keyboard(event.currentTarget.valueAsNumber);
    }

    function keydown(event: KeyboardEvent) {
        if (!chart.selectable || (event.key !== 'Enter' && event.key !== ' ')) {
            return;
        }

        event.preventDefault();

        if (!event.repeat) {
            pointer.keyboard(rangeIndex);
            chart.selectedIndex = chart.selectedIndex === rangeIndex ? null : rangeIndex;
        }
    }

    $effect(() => {
        if (chart.activeCanvasId !== canvas.id) {
            return;
        }

        function scroll() {
            touch.onWindowScroll(window.scrollY);

            if (
                chart.interactionSource === 'touch' &&
                Math.abs(window.scrollY - scrollOrigin) >= 48
            ) {
                cancel();
                return;
            }

            pointer.scroll();
        }

        function outside(event: PointerEvent) {
            if (chart.interactionSource === 'touch' && !event.composedPath().includes(element)) {
                cancel();
            }
        }

        window.addEventListener('scroll', scroll, { passive: true, capture: true });
        window.addEventListener('pointerdown', outside, true);

        return () => {
            window.removeEventListener('scroll', scroll, true);
            window.removeEventListener('pointerdown', outside, true);
        };
    });

    onDestroy(() => {
        clearTimeout(hold);
    });
</script>

<div
    {@attach connect}
    data-ui="chart-canvas"
    data-orientation={canvas.orientation}
    data-interactive={interactive}
    data-reduced={canvas.reduced}
    class={cn(className, interactive && 'touch-pan-y', 'relative @container grid h-64 w-full select-none grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[minmax(0,1fr)_auto] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring data-[reduced=true]:**:transition-none')}
    onpointerdown={down}
    onpointermove={move}
    onpointerleave={leave}
    onpointercancel={cancel}
    onpointerup={up}
    {...rest}
>
    <div
        aria-hidden="true"
        class="pointer-events-none col-start-2 row-start-1"
        {@attach connectPlot}
    ></div>
    {#if children}
        {@render children()}
    {:else if !chart.count}
        <ChartEmpty />
    {:else}
        {#if !canvas.isPie}
            <ChartGrid />
            <ChartYAxis />
            <ChartXAxis />
            <ChartCrosshair />
        {/if}
        {#if canvas.hasAreas}
            <ChartArea />
        {/if}
        {#if canvas.hasBars}
            <ChartBar />
        {/if}
        {#if canvas.hasLines || canvas.hasAreas}
            <ChartLine />
        {/if}
        {#if canvas.isPie}
            <ChartPie />
        {/if}
        {#if canvas.hasLines || canvas.hasAreas}
            <ChartMarker />
        {/if}
        <ChartTooltip />
        <ChartTable />
    {/if}

    {#if canvas.isInteractive(!children)}
        <input
            class="sr-only"
            type="range"
            min={0}
            max={Math.max(0, chart.count - 1)}
            value={rangeIndex}
            aria-label={chart.label}
            aria-valuetext={valueText}
            onfocus={focus}
            oninput={input}
            onblur={blur}
            onkeydown={keydown}
        />
    {/if}
</div>
