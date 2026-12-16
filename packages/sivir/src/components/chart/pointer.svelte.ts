import { pushEscapeLayer } from '@sivir-ui/svelte/utils';
import { onDestroy, untrack } from 'svelte';
import type { CanvasState } from './canvas-state.svelte';
import {
    CROSSHAIR_TAU,
    readChartMotionDuration,
    SIDE_FLIP_TAU,
    snapToDevicePixel,
    stepFollow,
    TOOLTIP_TAU
} from './engine/follow';
import { computeTooltipPlacement, updateSessionWidth } from './engine/placement';

type Point = {
    clientX: number;
    clientY: number;
    pointerType: string;
};

function translate(element: HTMLElement, x: number, y: number) {
    element.style.transform = `translate3d(${x}px,${y}px,0)`;
}

function visible(element: HTMLElement | undefined, show: boolean) {
    if (element && element.dataset.visible !== String(show)) {
        element.dataset.visible = String(show);
    }
}

export function createPointer(canvas: CanvasState, enabled: () => boolean) {
    const { chart, id } = canvas;
    let element = $state.raw<HTMLElement>();
    let plot = $state.raw<HTMLElement>();
    let point: Point | null = null;
    let pending = false;
    let tap = false;
    let pin = false;
    let raf = 0;
    let last = 0;
    let fade: ReturnType<typeof setTimeout> | undefined;
    let hole: ReturnType<typeof setTimeout> | undefined;
    let cx: number | null = null;
    let anchor: number | null = null;
    let offset = 0;
    let vertical = 0;
    let side: 1 | -1 = 1;
    let tip: HTMLElement | undefined;
    let observer: ResizeObserver | undefined;
    let width = 0;
    let height = 0;

    function clearTimers() {
        clearTimeout(fade);
        clearTimeout(hole);
        fade = hole = undefined;
    }

    function wake() {
        if (!raf && typeof requestAnimationFrame === 'function') {
            raf = requestAnimationFrame(draw);
        }
    }

    function hideTip() {
        observer?.disconnect();
        visible(tip, false);

        if (tip) {
            tip.style.removeProperty('min-width');

            if (
                tip.isConnected &&
                typeof tip.hidePopover === 'function' &&
                tip.matches(':popover-open')
            ) {
                tip.hidePopover();
            }
        }

        tip = undefined;
        anchor = null;
        width = height = 0;
        side = 1;
    }

    function openTip(node: HTMLElement) {
        hideTip();
        tip = node;
        node.showPopover?.();

        if (typeof ResizeObserver === 'undefined') {
            const rect = node.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            return;
        }

        observer = new ResizeObserver(([entry]) => {
            if (tip !== node) {
                return;
            }

            const box = entry.borderBoxSize[0];
            width = updateSessionWidth(width, box.inlineSize);
            height = box.blockSize;
            node.style.minWidth = `${width}px`;
            wake();
        });
        observer.observe(node, { box: 'border-box' });
    }

    function drawTip(
        rect: DOMRect,
        bounds: DOMRect,
        index: number,
        goal: number,
        step: number,
        dt: number
    ) {
        const node = canvas.tooltipEl;

        if (!node || chart.activeCanvasId !== id || chart.interactionSource === 'external') {
            hideTip();
            return false;
        }

        if (tip !== node) {
            openTip(node);
        }

        if (!width) {
            return false;
        }

        let x = rect.left + goal;
        let y = point?.clientY ?? rect.top + rect.height / 2;

        if (canvas.isPie) {
            const center = canvas.pieSlices[index].centroid;
            const scale = Math.min(rect.width, rect.height) / 1000;
            x = rect.left + rect.width / 2 + (center.x - 500) * scale;
            y = rect.top + rect.height / 2 + (center.y - 500) * scale;
        } else if (canvas.horizontal) {
            x = point?.clientX ?? rect.left + rect.width / 2;
            y = rect.top + goal;
        }

        const placement = computeTooltipPlacement({
            anchorX: x,
            anchorY: y,
            plotRect: rect,
            canvasRect: bounds,
            viewportWidth: document.documentElement.clientWidth,
            viewportHeight: window.innerHeight,
            tooltipWidth: width,
            tooltipHeight: height,
            currentSide: side,
            hasBars: canvas.hasBars && !canvas.horizontal,
            bandWidthPx: step,
            isTouch: chart.interactionSource === 'touch',
            isNarrow: window.innerWidth < 360
        });
        const { offsetGoalX, goalY } = placement;
        side = placement.side;
        const lag = Math.max(40, step);

        if (anchor == null || canvas.reduced) {
            anchor = x;
            offset = offsetGoalX;
            vertical = goalY;
        } else {
            anchor = stepFollow(anchor, x, dt, TOOLTIP_TAU, lag);
            offset = stepFollow(offset, offsetGoalX, dt, SIDE_FLIP_TAU, Infinity, 0.25);
            vertical = stepFollow(vertical, goalY, dt, TOOLTIP_TAU, lag);
        }

        const topLayer = typeof node.showPopover === 'function';
        const tx = anchor + offset + (topLayer ? window.scrollX : -bounds.left);
        const ty = vertical + (topLayer ? window.scrollY : -bounds.top);
        translate(
            node,
            snapToDevicePixel(tx, window.devicePixelRatio),
            snapToDevicePixel(ty, window.devicePixelRatio)
        );
        visible(node, true);

        return anchor !== x || offset !== offsetGoalX || vertical !== goalY;
    }

    function hideMarks() {
        visible(canvas.crosshairEl, false);

        for (const marker of canvas.markerEls.values()) {
            visible(marker, false);
        }
    }

    function finishLeave() {
        fade = undefined;
        hideTip();

        if (chart.effectiveIndex == null) {
            hideMarks();
            cx = null;
        }

        wake();
    }

    function reset() {
        clearTimers();
        point = null;
        pending = pin = tap = false;

        if (chart.activeCanvasId === id) {
            chart.clearInspection();
        }

        finishLeave();
    }

    function leave() {
        point = null;
        pending = false;
        clearTimeout(hole);
        hole = undefined;

        if (fade || chart.activeCanvasId !== id) {
            return;
        }

        chart.clearInspection();

        if (chart.selectedIndex == null) {
            hideMarks();
        }

        visible(tip, false);

        if (canvas.reduced) {
            finishLeave();
        } else {
            fade = setTimeout(finishLeave, 100);
        }
    }

    function move(event: Point, action?: 'tap' | 'pin') {
        if (!enabled()) {
            return;
        }

        clearTimeout(fade);
        fade = undefined;
        point = event;
        pending = true;
        tap = action === 'tap';
        pin = action === 'pin';
        wake();
    }

    function inspect(rect: DOMRect, bounds: DOMRect, event: Point) {
        pending = false;
        const { clientX, clientY } = event;

        if (
            clientX < bounds.left ||
            clientX > bounds.right ||
            clientY < bounds.top ||
            clientY > bounds.bottom
        ) {
            leave();
            return;
        }

        const hit = canvas.hit(clientX - rect.left, clientY - rect.top, rect);

        if (hit.kind === 'hole') {
            hole ??= setTimeout(reset, 120);
            return;
        }

        if (!('index' in hit)) {
            leave();
            return;
        }

        clearTimeout(hole);
        hole = undefined;
        const { index } = hit;
        const source = event.pointerType === 'touch' ? 'touch' : 'pointer';
        const key = hit.kind === 'slice' ? chart.pieSliceKey(index) : hit.key;
        const pieSeries = hit.kind === 'slice' ? canvas.pieSeriesKey : undefined;

        if (tap && chart.activeCanvasId === id && chart.activeIndex === index) {
            reset();
            return;
        }

        if (
            chart.activeCanvasId !== id ||
            chart.activeIndex !== index ||
            chart.activeSeries !== key ||
            chart.activePieSeries !== pieSeries ||
            chart.interactionSource !== source
        ) {
            chart.inspect(id, source, index, key, pieSeries);
        }

        if (pin && chart.selectable) {
            const unpinning = chart.selectedIndex === index;
            chart.selectedIndex = unpinning ? null : index;

            if (unpinning && source === 'touch') {
                reset();
                return;
            }
        }

        pin = tap = false;
    }

    function drawMarks(
        rect: DOMRect,
        position: number,
        fraction: number,
        index: number,
        step: number
    ) {
        const cross = canvas.crosshairEl;
        const origin = canvas.horizontal ? rect.top : rect.left;
        const start = position - (canvas.hasBars ? step / 2 : 0.5);
        const snapped = snapToDevicePixel(origin + start, window.devicePixelRatio) - origin;

        if (cross) {
            translate(cross, canvas.horizontal ? 0 : snapped, canvas.horizontal ? snapped : 0);
            visible(cross, true);
        }

        for (const [key, marker] of canvas.markerEls) {
            const y = canvas.evalSeriesYFraction(key, fraction);
            const show = y != null && canvas.displayValues.get(key)?.[index] != null;

            if (show) {
                translate(marker, position, y * rect.height);
            }

            visible(marker, show);
        }
    }

    function draw(now: number) {
        raf = 0;
        const moving = canvas.advance(now);

        if (moving) {
            wake();
        }

        if (!plot || !element || fade) {
            return;
        }

        const rect = plot.getBoundingClientRect();
        const bounds = element.getBoundingClientRect();

        if (pending && point) {
            inspect(rect, bounds, point);
        }

        const index = chart.effectiveIndex;

        if (fade || index == null || !rect.width || !rect.height) {
            if (!fade) {
                hideTip();
                hideMarks();
                cx = null;
            }

            return;
        }

        const dt = last ? now - last : 1000 / 60;
        const length = canvas.horizontal ? rect.height : rect.width;
        const { positions } = canvas.xPositions;
        const step = length / Math.max(1, positions.length - (canvas.hasBars ? 0 : 1));
        const goal = positions[index] * length;
        const jump = canvas.reduced || step <= 8 || chart.interactionSource === 'external';
        cx =
            cx == null || jump ? goal : stepFollow(cx, goal, dt, CROSSHAIR_TAU, Math.max(16, step));

        if (!canvas.isPie) {
            drawMarks(rect, cx, cx === goal ? positions[index] : cx / length, index, step);
        }

        const following = drawTip(rect, bounds, index, goal, step, dt);
        last = following || cx !== goal ? now : 0;

        if (last) {
            wake();
        }
    }

    function keyboard(index: number) {
        clearTimers();
        point = null;
        pending = false;
        chart.inspect(
            id,
            'keyboard',
            index,
            canvas.isPie ? chart.pieSliceKey(index) : null,
            canvas.isPie ? canvas.pieSeriesKey : undefined
        );
        wake();
    }

    canvas.trackData(wake);

    $effect(() => {
        if (!element) {
            return;
        }

        const node = element;
        const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');

        function motion() {
            canvas.duration = readChartMotionDuration(node, Boolean(media?.matches));
        }

        motion();
        media?.addEventListener('change', motion);
        window.addEventListener('resize', wake);

        return () => {
            media?.removeEventListener('change', motion);
            window.removeEventListener('resize', wake);
        };
    });

    $effect(() => {
        void chart.effectiveIndex;
        void chart.activeCanvasId;
        void canvas.markerEls.size;
        void canvas.crosshairEl;
        void canvas.tooltipEl;
        void canvas.orientation;
        void plot;
        wake();
    });

    $effect(() => {
        if (!enabled() || (chart.activeIndex == null && chart.selectedIndex == null)) {
            return;
        }

        if (chart.activeIndex != null && chart.activeCanvasId !== id) {
            return;
        }

        return pushEscapeLayer(() => {
            chart.selectedIndex = null;
            reset();
        }, element);
    });

    $effect(() => {
        if (!enabled()) {
            untrack(reset);
        }
    });

    onDestroy(() => {
        clearTimers();
        hideTip();

        if (chart.activeCanvasId === id) {
            chart.clearInspection();
        }

        if (raf) {
            cancelAnimationFrame(raf);
        }
    });

    return {
        set element(node: HTMLElement) {
            element = node;
        },
        set plot(node: HTMLElement) {
            plot = node;
        },
        move,
        leave,
        reset,
        keyboard,
        scroll() {
            if (point && chart.activeCanvasId === id) {
                pending = chart.interactionSource === 'pointer';
                wake();
            }
        }
    };
}
