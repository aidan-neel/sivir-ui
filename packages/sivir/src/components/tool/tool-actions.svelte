<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolActionsProps } from '.';

    let { class: className, children, ...rest }: ToolActionsProps = $props();
</script>

<li
    {...rest}
    data-ui="tool-actions"
    class={cn(
        className,
        'flex shrink-0 items-center gap-1 ps-1 [&_[data-ui=button]]:h-8 [&_[data-ui=button]]:rounded-[var(--radius-md)] [&_[data-ui=button]]:px-3 [&_[data-ui=button]]:text-label [&_[data-variant=ghost]]:text-foreground-muted [&_[data-variant=ghost]:hover]:text-foreground'
    )}
>
    {@render children?.()}
</li>
