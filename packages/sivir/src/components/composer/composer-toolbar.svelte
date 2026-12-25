<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerToolbarProps } from '.';
    import { getComposerContext } from './context.svelte';

    let {
        children,
        class: className,
        'aria-label': ariaLabel = 'Message actions',
        ...rest
    }: ComposerToolbarProps = $props();

    const context = getComposerContext();
</script>

<div
    {...rest}
    data-ui="composer-toolbar"
    data-state={context.status}
    role="toolbar"
    aria-label={ariaLabel}
    class={cn(
        className,
        'flex w-full min-w-0 flex-wrap items-center justify-between gap-1 px-2 pb-2'
    )}
>
    {@render children?.()}
</div>
