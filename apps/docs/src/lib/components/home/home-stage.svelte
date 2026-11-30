<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { onMount, tick } from 'svelte';
    import {
        openingScene,
        playStage,
        posterScene,
        restAim,
        type StageAim,
        type StagePoint,
        type StageScene,
        type StageTarget
    } from './stage-loop';
    import { registerStageTokens } from './stage-theme';
    import StageWindow from './stage-window.svelte';

    let { class: className }: { class?: string } = $props();

    const hoverSelectors = {
        theme: '[data-target^="theme-"]:not([data-target$="-trigger"])',
        status: '[data-target^="status-"]:not([data-target$="-trigger"])',
        none: '[data-target="focal-row"], [data-target$="-trigger"]'
    };

    let stage: HTMLDivElement;
    let scene = $state<StageScene>({ ...openingScene });
    let cursor = $state<StagePoint>({
        x: 0,
        y: 0
    });
    let cursorShown = $state(false);

    onMount(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let run: AbortController | undefined;
        let onScreen = false;
        let size = '';

        registerStageTokens();

        function restart() {
            run?.abort();
            run = undefined;

            if (reducedMotion.matches) {
                cursorShown = false;
                Object.assign(scene, posterScene);
                return;
            }

            if (document.hidden || !onScreen) {
                return;
            }

            run = new AbortController();
            void play(run.signal);
        }

        const intersection = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting !== onScreen) {
                onScreen = entry.isIntersecting;
                restart();
            }
        });
        const resize = new ResizeObserver(([entry]) => {
            const next = `${entry.contentRect.width}x${entry.contentRect.height}`;

            if (size && size !== next) {
                restart();
            }

            size = next;
        });

        intersection.observe(stage);
        resize.observe(stage);
        document.addEventListener('visibilitychange', restart);
        reducedMotion.addEventListener('change', restart);

        return () => {
            run?.abort();
            intersection.disconnect();
            resize.disconnect();
            document.removeEventListener('visibilitychange', restart);
            reducedMotion.removeEventListener('change', restart);
        };
    });

    function locate(aim: StageAim): StagePoint {
        const target = stage.querySelector(`[data-target="${aim.target}"]`);

        if (!target) {
            throw new Error(
                `The homepage stage has no data-target="${aim.target}". Add it to the element the cursor should reach.`
            );
        }

        const origin = stage.getBoundingClientRect();
        const rect = target.getBoundingClientRect();

        return {
            x: rect.left - origin.left + rect.width * aim.x,
            y: rect.top - origin.top + rect.height * aim.y
        };
    }

    function targetAt(point: StagePoint): StageTarget | null {
        const origin = stage.getBoundingClientRect();
        const x = origin.left + point.x;
        const y = origin.top + point.y;
        const targets = [
            ...stage.querySelectorAll<HTMLElement>(hoverSelectors[scene.menu ?? 'none'])
        ];
        const hit = targets.findLast((target) => {
            const rect = target.getBoundingClientRect();

            return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        });

        return (hit?.dataset.target as StageTarget | undefined) ?? null;
    }

    async function play(signal: AbortSignal) {
        Object.assign(scene, openingScene);
        await tick();

        if (signal.aborted) {
            return;
        }

        cursor = locate(restAim);
        cursorShown = true;

        try {
            for (;;) {
                await playStage({
                    signal,
                    locate,
                    cursor: () => cursor,
                    place: (point) => {
                        cursor = point;
                        scene.hovered = targetAt(point);
                    },
                    set: (patch) => {
                        Object.assign(scene, patch);
                    }
                });
            }
        } catch (error) {
            if (!signal.aborted) {
                throw error;
            }
        }
    }
</script>

<div
    role="img"
    aria-label="An issue tracker built with Sivir. Choosing a theme updates its buttons, badges, menus, and corners together, then an issue is marked done."
    class={cn('relative min-h-0 overflow-hidden', className)}
>
    <div bind:this={stage} aria-hidden="true" inert class="absolute inset-0 select-none">
        <div
            class="isolate mx-auto flex h-full w-full max-w-[70rem] flex-col px-6 pt-2.5 pb-6 sm:px-8 sm:pb-8"
        >
            <StageWindow {scene} class="my-auto h-full max-h-[37.5rem]" />
        </div>
        <span
            class={cn(
                'absolute top-0 left-0 z-10 transition-opacity duration-300',
                cursorShown ? 'opacity-100' : 'opacity-0'
            )}
            style:translate={`${cursor.x}px ${cursor.y}px`}
        >
            <svg
                width="24"
                height="24"
                viewBox="0 0 32 32"
                fill="none"
                class={cn(
                    'block origin-[10px_7px] -translate-x-[7.5px] -translate-y-[5.25px] transition-[scale] duration-100',
                    scene.pressed && 'scale-[0.88]'
                )}
            >
                <g transform="translate(10 7)">
                    <path
                        d="m6.148 18.473 1.863-1.003 1.615-.839-2.568-4.816h4.332l-11.379-11.408v16.015l3.316-3.221z"
                        fill="#fff"
                    />
                    <path
                        d="m6.431 17 1.765-.941-2.775-5.202h3.604l-8.025-8.043v11.188l2.53-2.442z"
                        fill="#000"
                    />
                </g>
            </svg>
        </span>
    </div>
</div>
