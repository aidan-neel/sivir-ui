<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerFooterProps } from '.';
    import ContextNotice from './composer-context-notice.svelte';
    import ContextPanel from './composer-context-panel.svelte';
    import { getComposerContext } from './context.svelte';

    let { children, class: className, ...rest }: ComposerFooterProps = $props();

    const context = getComposerContext();
    const edge = $derived(context.usage?.variant === 'edge' ? context.usage : undefined);
</script>

<div
    {...rest}
    data-ui="composer-footer"
    class={cn(
        edge?.reveal.revealed && '[&>*:not([data-ui=composer-context-panel])]:invisible',
        className,
        'relative mt-1.5 flex min-h-7 w-full min-w-0 items-center gap-0.5 px-2.5 text-label leading-label text-foreground-muted [&_[data-variant=ghost]]:h-7 [&_[data-variant=ghost]]:min-w-0 [&_[data-variant=ghost]]:shrink [&_[data-variant=ghost]]:gap-1.5 [&_[data-variant=ghost]]:rounded-[var(--radius-sm)] [&_[data-variant=ghost]]:px-1.5 [&_[data-variant=ghost]]:text-label [&_[data-variant=ghost]]:[font-weight:var(--font-weight-body)] [&_[data-variant=ghost]]:text-foreground-muted [&_[data-variant=ghost]:hover]:text-foreground [&_[data-variant=ghost][data-state=open]]:text-foreground [&_[data-variant=ghost]>div]:gap-1.5 [&_[data-variant=ghost]>div]:p-0 [&_[data-variant=ghost]>div]:text-inherit [&_[data-variant=ghost]_svg]:size-3.5 [&_[data-variant=ghost]_svg]:text-current'
    )}
>
    {#if edge}
        {#key edge}
            <ContextPanel usage={edge} />
            {#if edge.nearlyFull || edge.compacting}
                <ContextNotice usage={edge} />
            {/if}
        {/key}
    {/if}
    {@render children?.()}
</div>
