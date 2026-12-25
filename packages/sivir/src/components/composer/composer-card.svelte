<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ComposerCardProps } from '.';
    import ContextEdge from './composer-context-edge.svelte';
    import { getComposerContext } from './context.svelte';

    let { children, class: className, ...rest }: ComposerCardProps = $props();
    const context = getComposerContext();

    function register(node: HTMLElement) {
        context.card = node;

        return () => {
            context.card = undefined;
        };
    }
</script>

<div
    {...rest}
    {@attach register}
    data-ui="composer-card"
    data-state={context.status}
    class={cn(
        className,
        'relative z-10 flex w-full min-w-0 flex-col rounded-[calc(var(--radius-md)+var(--spacing)*2)] border-[length:var(--border-size)] border-border bg-card text-foreground transition-[border-color,box-shadow] [transition-duration:var(--motion-duration-press)] ease-[var(--ease-out)] motion-reduce:transition-none focus-within:border-border-strong has-[>[data-ui=attachment-list]:not([hidden])]:flex-row has-[>[data-ui=attachment-list]:not([hidden])]:flex-wrap data-[state=error]:border-[color-mix(in_srgb,var(--color-error)_70%,transparent)] data-[state=error]:shadow-[0_0_0_calc(var(--border-size)*2)_color-mix(in_srgb,var(--color-error)_25%,transparent)]'
    )}
>
    {@render children?.()}
    {#if context.usage?.variant === 'edge'}
        <ContextEdge usage={context.usage} />
    {/if}
</div>
