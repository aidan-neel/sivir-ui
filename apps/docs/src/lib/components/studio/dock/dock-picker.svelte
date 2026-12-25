<script lang="ts">
    import {
        hexToHsv,
        hsvToHex,
        isValidHex
    } from '@sivir-ui/svelte/components/color-picker/conversions';
    import { onMount } from 'svelte';
    import DockIcon from './dock-icon.svelte';

    type Hsv = [number, number, number];

    type EyeDropperConstructor = new () => {
        open: () => Promise<{ sRGBHex: string }>;
    };

    let {
        label,
        hex,
        alpha,
        onChange,
        class: className
    }: {
        label: string;
        hex: string;
        /** Set to show an opacity control. */
        alpha?: number;
        onChange: (hex: string, alpha: number) => void;
        class?: string;
    } = $props();

    const railClass =
        'h-3 w-full cursor-[var(--ui-cursor-interactive)] appearance-none rounded-full focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[2.5px] [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-transparent [&::-moz-range-thumb]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.3),0_1px_3px_rgb(0_0_0/0.3)] [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[2.5px] [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-transparent [&::-webkit-slider-thumb]:shadow-[0_0_0_0.5px_rgb(0_0_0/0.3),0_1px_3px_rgb(0_0_0/0.3)]';

    let picked = $state.raw<{ hex: string; hsv: Hsv }>({
        hex: '',
        hsv: [0, 0, 0]
    });
    let dropperSupported = $state(false);
    let area = $state<HTMLElement>();

    /** Gray and black have no hue of their own, so the last picked one is kept for the controls. */
    const hsv = $derived.by((): Hsv => {
        if (picked.hex === hex.toLowerCase()) {
            return picked.hsv;
        }

        const next = hexToHsv(hex);

        if (next[1] === 0 || next[2] === 0) {
            return [picked.hsv[0], next[1], next[2]];
        }

        return next;
    });
    const opacity = $derived(alpha ?? 1);

    onMount(() => {
        dropperSupported = 'EyeDropper' in window;
    });

    function pick(next: Hsv) {
        const nextHex = hsvToHex(...next).toLowerCase();

        picked = {
            hex: nextHex,
            hsv: next
        };
        onChange(nextHex, opacity);
    }

    function pickFromPointer(event: PointerEvent) {
        if (!area) {
            return;
        }

        const bounds = area.getBoundingClientRect();
        const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
        const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));

        pick([hsv[0], x * 100, (1 - y) * 100]);
    }

    function handleAreaKeydown(event: KeyboardEvent) {
        const amount = event.shiftKey ? 10 : 1;
        const moves: Record<string, [number, number]> = {
            ArrowLeft: [-amount, 0],
            ArrowRight: [amount, 0],
            ArrowUp: [0, amount],
            ArrowDown: [0, -amount]
        };
        const move = moves[event.key];

        if (!move) {
            return;
        }

        event.preventDefault();
        pick([
            hsv[0],
            Math.min(100, Math.max(0, hsv[1] + move[0])),
            Math.min(100, Math.max(0, hsv[2] + move[1]))
        ]);
    }

    function commitHex(input: HTMLInputElement) {
        const raw = input.value.trim().replace(/^#/, '');
        const full = raw.length === 3 ? [...raw].map((digit) => digit + digit).join('') : raw;
        const next = `#${full}`.toLowerCase();

        if (isValidHex(next)) {
            onChange(next, opacity);
        }

        input.value = (isValidHex(next) ? next : hex).slice(1).toUpperCase();
    }

    async function dropColor() {
        const { EyeDropper } = window as unknown as { EyeDropper: EyeDropperConstructor };

        try {
            const result = await new EyeDropper().open();

            onChange(result.sRGBHex.toLowerCase(), opacity);
        } catch {
            return;
        }
    }
</script>

<div role="group" aria-label={label} class={['flex w-full flex-col gap-3', className]}>
    <div
        bind:this={area}
        role="slider"
        tabindex="0"
        aria-label="Saturation and brightness"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(hsv[1])}
        aria-valuetext={`Saturation ${Math.round(hsv[1])}%, brightness ${Math.round(hsv[2])}%`}
        class="relative h-44 w-full cursor-crosshair touch-none rounded-[10px] bg-[linear-gradient(to_top,#000,transparent),linear-gradient(to_right,#fff,transparent)] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
        style:background-color={`hsl(${hsv[0]} 100% 50%)`}
        onpointerdown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pickFromPointer(event);
        }}
        onpointermove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                pickFromPointer(event);
            }
        }}
        onkeydown={handleAreaKeydown}
    >
        <span
            aria-hidden="true"
            class="pointer-events-none absolute size-3.5 -translate-1/2 rounded-full border-[2.5px] border-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.3),0_1px_3px_rgb(0_0_0/0.3)]"
            style:left={`clamp(7px, ${hsv[1]}%, calc(100% - 7px))`}
            style:top={`clamp(7px, ${100 - hsv[2]}%, calc(100% - 7px))`}
            style:background-color={hex}
        ></span>
    </div>

    <input
        type="range"
        aria-label="Hue"
        min="0"
        max="359"
        step="1"
        value={hsv[0]}
        class={[
            railClass,
            'bg-[linear-gradient(to_right,#f00,#ff0_17%,#0f0_33%,#0ff_50%,#00f_67%,#f0f_83%,#f00)]'
        ]}
        oninput={(event) => {
            pick([event.currentTarget.valueAsNumber, hsv[1], hsv[2]]);
        }}
    />

    {#if alpha !== undefined}
        <input
            type="range"
            aria-label="Opacity"
            aria-valuetext={`${Math.round(alpha * 100)}%`}
            min="0"
            max="100"
            step="1"
            value={Math.round(alpha * 100)}
            style:--picked={hex}
            class={[
                railClass,
                'bg-[linear-gradient(to_right,transparent,var(--picked)),repeating-conic-gradient(#d4d4d4_0_25%,#fff_0_50%)] bg-[length:auto,8px_8px]'
            ]}
            oninput={(event) => {
                onChange(hex, event.currentTarget.valueAsNumber / 100);
            }}
        />
    {/if}

    <div class="flex items-center gap-2">
        <label
            class="flex h-8 min-w-0 flex-1 cursor-text items-center gap-1 rounded-[10px] bg-foreground/[0.05] px-2.5 transition-shadow duration-100 focus-within:shadow-[var(--focus-ring)]"
        >
            <span aria-hidden="true" class="text-foreground-muted">#</span>
            <input
                type="text"
                aria-label="Hex"
                spellcheck="false"
                maxlength="7"
                value={hex.slice(1).toUpperCase()}
                class="w-full min-w-0 bg-transparent tabular-nums focus:outline-none"
                onfocus={(event) => {
                    event.currentTarget.select();
                }}
                onchange={(event) => {
                    commitHex(event.currentTarget);
                }}
                onkeydown={(event) => {
                    if (event.key === 'Enter') {
                        commitHex(event.currentTarget);
                    }
                }}
            />
            {#if alpha !== undefined}
                <span class="shrink-0 text-foreground-muted tabular-nums">
                    {Math.round(alpha * 100)}%
                </span>
            {/if}
        </label>
        {#if dropperSupported}
            <button
                type="button"
                aria-label="Pick a color from the screen"
                title="Pick from screen"
                class="grid size-8 shrink-0 cursor-[var(--ui-cursor-interactive)] place-items-center rounded-[10px] text-foreground-muted transition-colors duration-100 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                onclick={dropColor}
            >
                <DockIcon name="eyedropper" />
            </button>
        {/if}
    </div>
</div>
