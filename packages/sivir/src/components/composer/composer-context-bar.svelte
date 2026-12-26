<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerContextBarProps } from '.';
    import { getComposerUsageContext } from './context.svelte';

    let { class: className, ...rest }: ComposerContextBarProps = $props();
    const usage = getComposerUsageContext();
</script>

<div
    {...rest}
    aria-hidden="true"
    data-ui="composer-context-bar"
    class={cn(
        className,
        'flex h-1.5 w-full gap-0.5 overflow-hidden rounded-full bg-foreground/10'
    )}
>
    {#each usage.spans as span, index (index)}
        <span
            style:width="{span.end - span.start}%"
            style:background-color={span.color}
            class="h-full shrink-0 transition-[width] [transition-duration:var(--motion-duration-gauge)] ease-[var(--ease-out)] motion-reduce:transition-none"
        ></span>
    {/each}
</div>
