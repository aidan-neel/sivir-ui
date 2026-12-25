<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerFooterProps } from '.';

    let { children, class: className, ...rest }: ComposerFooterProps = $props();
</script>

<div
    {...rest}
    data-ui="composer-footer"
    class={cn(
        className,
        'mt-1.5 flex min-h-7 w-full min-w-0 items-center gap-0.5 px-2.5 text-label leading-label text-foreground-muted [&_[data-variant=ghost]]:h-7 [&_[data-variant=ghost]]:min-w-0 [&_[data-variant=ghost]]:shrink [&_[data-variant=ghost]]:gap-1.5 [&_[data-variant=ghost]]:rounded-[var(--radius-sm)] [&_[data-variant=ghost]]:px-1.5 [&_[data-variant=ghost]]:text-label [&_[data-variant=ghost]]:[font-weight:var(--font-weight-body)] [&_[data-variant=ghost]]:text-foreground-muted [&_[data-variant=ghost]:hover]:text-foreground [&_[data-variant=ghost][data-state=open]]:text-foreground [&_[data-variant=ghost]>div]:gap-1.5 [&_[data-variant=ghost]>div]:p-0 [&_[data-variant=ghost]>div]:text-inherit [&_[data-variant=ghost]_svg]:size-3.5 [&_[data-variant=ghost]_svg]:text-current'
    )}
>
    {@render children?.()}
</div>
