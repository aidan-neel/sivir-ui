<script lang="ts">
    import { type MotionKind, playSurface } from '#lib/studio/motion-preview.js';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import { parseDurationMs, parsePxLength } from '#lib/studio-advanced-tokens.js';
    import DockIcon from './dock-icon.svelte';

    let {
        kind
    }: {
        kind: MotionKind;
    } = $props();

    const REPLAY_DELAY = 260;

    const studio = getStudio();
    const values = getTokenValues();

    let surface = $state<HTMLElement>();
    let on = $state(true);
    let pressed = $state(false);
    let pressTimer: ReturnType<typeof setTimeout> | undefined;

    const brand = $derived(studio.draft.brandColors[studio.mode]);
    const hover = $derived(parseDurationMs(values.resolve('--motion-duration-hover')));
    const swap = $derived(parseDurationMs(values.resolve('--motion-duration-swap')));
    const slide = $derived(parseDurationMs(values.resolve('--motion-duration-switch')));
    const depth = $derived(parsePxLength(values.resolve('--motion-press-px'), values.resolve));

    function play() {
        if (kind !== 'controls') {
            if (surface) {
                void playSurface(surface, values, kind);
            }

            return;
        }

        on = !on;
        pressed = true;
        clearTimeout(pressTimer);
        pressTimer = setTimeout(() => {
            pressed = false;
        }, hover + 80);
    }

    let playedMotion = '';

    $effect(() => {
        const motion = JSON.stringify([kind, studio.draft.advancedTokens.animation]);

        if (playedMotion === '' || motion === playedMotion) {
            playedMotion = motion;
            return;
        }

        const timer = setTimeout(() => {
            playedMotion = motion;
            play();
        }, REPLAY_DELAY);

        return () => {
            clearTimeout(timer);
        };
    });

    $effect(() => {
        return () => {
            clearTimeout(pressTimer);
        };
    });
</script>

<button
    type="button"
    aria-label={`Play ${kind} motion`}
    class="group relative grid h-[148px] w-full cursor-[var(--ui-cursor-interactive)] place-items-center overflow-hidden rounded-xl bg-foreground/[0.045] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
    onclick={play}
>
    {#if kind === 'menu'}
        <span
            bind:this={surface}
            class="flex w-32 flex-col rounded-[10px] bg-background p-1 shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_8%,transparent),0_8px_18px_-6px_rgb(0_0_0/0.18)]"
            style:transform-origin={values.resolve('--motion-menu-origin')}
        >
            <span class="flex h-6 items-center rounded-md bg-foreground/[0.06] px-2">
                <span class="h-2 w-[70%] rounded-full bg-foreground/[0.16]"></span>
            </span>
            <span class="flex h-6 items-center px-2">
                <span class="h-2 w-[52%] rounded-full bg-foreground/[0.12]"></span>
            </span>
            <span class="flex h-6 items-center px-2">
                <span class="h-2 w-[62%] rounded-full bg-foreground/[0.12]"></span>
            </span>
        </span>
    {:else if kind === 'modal'}
        <span
            bind:this={surface}
            class="flex w-36 flex-col gap-2 rounded-xl bg-background p-3 shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_8%,transparent),0_12px_24px_-8px_rgb(0_0_0/0.22)]"
        >
            <span class="h-2 w-1/2 rounded-full bg-foreground/[0.2]"></span>
            <span class="h-2 w-[88%] rounded-full bg-foreground/[0.1]"></span>
            <span class="mt-2 flex justify-end gap-1.5">
                <span class="h-5 w-9 rounded-md bg-foreground/[0.07]"></span>
                <span class="h-5 w-11 rounded-md" style:background-color={brand}></span>
            </span>
        </span>
    {:else}
        <span class="flex items-center gap-4">
            <span
                class="grid h-8 w-[4.5rem] place-items-center overflow-hidden rounded-lg text-white transition-transform ease-out"
                style:background-color={brand}
                style:color={studio.draft.foundationColors[studio.mode].onPrimary}
                style:transition-duration={`${hover}ms`}
                style:transform={pressed ? `translateY(${depth}px)` : 'none'}
            >
                {#each ['Saved', 'Save'] as text, index (text)}
                    {@const visible = on === (index === 0)}
                    <span
                        class="col-start-1 row-start-1 transition-[opacity,translate,filter] ease-out"
                        style:transition-duration={`${swap}ms`}
                        style:opacity={visible ? 1 : 0}
                        style:translate={visible || !studio.draft.chrome.fancySwap ? '0 0' : `0 ${index === 0 ? -6 : 6}px`}
                        style:filter={visible || !studio.draft.chrome.fancySwap ? 'none' : 'blur(2px)'}
                    >
                        {text}
                    </span>
                {/each}
            </span>
            <span
                class={[
                    'flex h-5 w-8 items-center rounded-full p-0.5 transition-colors',
                    !on && 'bg-foreground/[0.16]'
                ]}
                style:background-color={on ? brand : undefined}
                style:transition-duration={`${slide}ms`}
            >
                <span
                    class="size-4 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.2)] transition-transform ease-out"
                    style:transition-duration={`${slide}ms`}
                    style:transform={on ? 'translateX(12px)' : 'none'}
                ></span>
            </span>
        </span>
    {/if}
    <span
        class="absolute right-2.5 bottom-2.5 text-foreground-muted transition-colors duration-100 group-hover:text-foreground"
    >
        <DockIcon name="play" size={14} />
    </span>
</button>
