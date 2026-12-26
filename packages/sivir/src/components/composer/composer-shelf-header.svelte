<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerShelfHeaderProps } from '.';

    let { children, class: className, ...rest }: ComposerShelfHeaderProps = $props();
</script>

<div
    {...rest}
    data-ui="composer-shelf-header"
    class={cn(
        className,
        'flex min-h-8 shrink-0 items-center gap-1.5 px-2.5 text-label leading-label text-foreground-muted'
    )}
>
    {@render children?.()}
</div>
