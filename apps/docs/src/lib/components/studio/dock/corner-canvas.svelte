<script lang="ts">
    let {
        radius,
        max,
        color,
        onChange
    }: {
        radius: number;
        max: number;
        /** Fill of the drag handle. */
        color: string;
        onChange: (radius: number) => void;
    } = $props();

    const ZOOM = 4;
    const INSET_X = 44;
    const INSET_Y = 36;
    /** How far a corner's arc sits from the square corner on each axis, as a share of its radius. */
    const ARC_OFFSET = 1 - Math.SQRT1_2;

    const offset = $derived(radius * ZOOM * ARC_OFFSET);

    function drag(event: PointerEvent & { currentTarget: HTMLElement }) {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - bounds.left - INSET_X;
        const y = event.clientY - bounds.top - INSET_Y;
        const next = Math.round((x + y) / 2 / ARC_OFFSET / ZOOM);

        onChange(Math.min(max, Math.max(0, next)));
    }
</script>

<div
    aria-hidden="true"
    class="relative h-[148px] w-full cursor-nwse-resize touch-none overflow-hidden rounded-xl bg-foreground/[0.045]"
    onpointerdown={(event) => {
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        drag(event);
    }}
    onpointermove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            drag(event);
        }
    }}
>
    <div
        class="absolute h-60 w-[30rem] bg-background shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--color-foreground)_28%,transparent)]"
        style:left={`${INSET_X}px`}
        style:top={`${INSET_Y}px`}
        style:border-top-left-radius={`${radius * ZOOM}px`}
    ></div>
    <span
        class="absolute size-3.5 -translate-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.2),0_1px_3px_rgb(0_0_0/0.25)]"
        style:left={`${INSET_X + offset}px`}
        style:top={`${INSET_Y + offset}px`}
        style:background-color={color}
    ></span>
</div>
