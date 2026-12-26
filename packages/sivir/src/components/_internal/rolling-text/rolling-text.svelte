<script lang="ts">
    import { getCssDuration } from '@sivir-ui/svelte/transition';
    import { cn } from '@sivir-ui/svelte/utils';
    import { cubicOut } from 'svelte/easing';

    let {
        text,
        class: className
    }: {
        text: string;
        class?: string;
    } = $props();

    function roll(node: Element, { from }: { from: number }) {
        return {
            duration: getCssDuration(node, '--motion-duration-sheet', 320),
            easing: cubicOut,
            css: (t: number, u: number) => {
                return `opacity: ${t}; transform: translateY(${u * from}%);`;
            }
        };
    }
</script>

<!-- The line needs room above and below for the fade, without moving its neighbours. -->
<span
    data-ui="rolling-text"
    class={cn(
        className,
        '-my-2 grid min-w-0 grid-cols-[minmax(0,1fr)] overflow-hidden py-2 [mask-image:linear-gradient(to_bottom,transparent,black_calc(var(--spacing)*2),black_calc(100%-var(--spacing)*2),transparent)]'
    )}
>
    {#key text}
        <span in:roll={{ from: 100 }} out:roll={{ from: -100 }} class="truncate [grid-area:1/1]">
            {text}
        </span>
    {/key}
</span>
