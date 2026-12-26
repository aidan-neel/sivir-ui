<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { QuestionProgressProps } from '.';

    let {
        value,
        max,
        class: className,
        'aria-label': ariaLabel = 'Questions',
        ...rest
    }: QuestionProgressProps = $props();

    const MAX_MARKS = 5;
    const text = $derived(`Question ${value} of ${max}`);

    function markState(index: number) {
        if (index + 1 === value) {
            return 'current';
        }

        return index + 1 < value ? 'done' : 'upcoming';
    }
</script>

<div
    {...rest}
    data-ui="question-progress"
    role="progressbar"
    aria-label={ariaLabel}
    aria-valuemin={1}
    aria-valuemax={max}
    aria-valuenow={value}
    aria-valuetext={text}
    class={cn(
        className,
        'absolute end-4.5 top-4 z-1 flex h-6 items-center gap-1 text-[length:var(--font-size-label)] tabular-nums text-foreground-muted'
    )}
>
    {#if max > MAX_MARKS}
        {value}
        of {max}
    {:else}
        {#each { length: max } as _, index (index)}
            <span
                data-state={markState(index)}
                class="h-[calc(var(--spacing)*0.8)] w-4.5 rounded-full bg-foreground/15 transition-[background-color] [transition-duration:var(--motion-duration-panel)] motion-reduce:transition-none data-[state=current]:bg-primary data-[state=done]:bg-foreground/75"
            ></span>
        {/each}
    {/if}
</div>
