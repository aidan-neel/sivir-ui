<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { MessageIconProps } from '.';

    let { children, class: className, ...rest }: MessageIconProps = $props();
</script>

<span
    aria-hidden="true"
    {...rest}
    data-ui="message-icon"
    class={cn(
        className,
        "flex size-6 shrink-0 items-center justify-center text-foreground-muted [&_svg:not([class*='size-'])]:size-4"
    )}
>
    {@render children?.()}
</span>
