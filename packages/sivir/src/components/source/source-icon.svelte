<script lang="ts">
    import Globe from '@lucide/svelte/icons/globe';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { SourceIconProps } from '.';

    let { src, class: className, ...rest }: SourceIconProps = $props();

    let failedSrc = $state<string>();
    const showImage = $derived(Boolean(src) && failedSrc !== src);
</script>

<span
    {...rest}
    aria-hidden="true"
    data-ui="source-icon"
    class={cn(
        className,
        !showImage && 'bg-foreground/8 text-foreground-muted',
        'inline-flex size-4 shrink-0 items-center justify-center overflow-hidden outline outline-foreground/10 -outline-offset-1 rounded-[calc(var(--radius-sm)/2)] group-has-[[data-ui=source-claim]]/source:align-[calc(var(--spacing)*-0.6)]'
    )}
>
    {#if showImage}
        <img
            {src}
            alt=""
            loading="lazy"
            decoding="async"
            class="size-full object-contain"
            onerror={() => {
                failedSrc = src;
            }}
        />
    {:else}
        <Globe class="size-[70%]" />
    {/if}
</span>
