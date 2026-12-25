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
        context.voice && 'hidden',
        className,
        'flex w-full min-w-0 flex-wrap items-center justify-between gap-1 px-2 pb-2 transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none starting:opacity-0'
    )}
>
    {@render children?.()}
</div>
