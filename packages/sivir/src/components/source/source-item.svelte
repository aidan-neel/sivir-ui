<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { onMount } from 'svelte';
    import type { SourceItemProps } from '.';
    import { getSourceContext } from './context.svelte';

    let { href, target, rel, class: className, children, ...rest }: SourceItemProps = $props();

    const id = $props.id();
    const source = getSourceContext();
    const external = $derived(/^https?:\/\//.test(href));
    const hidden = $derived(source.isHidden(id));

    onMount(() => {
        return source.register({ id, href });
    });
</script>

<a
    {...rest}
    {href}
    target={target ?? (external ? '_blank' : undefined)}
    rel={rel ?? (external ? 'noreferrer noopener' : undefined)}
    inert={hidden}
    data-ui="source-item"
    data-state={hidden ? 'hidden' : 'visible'}
    class={cn(
        className,
        source.paged && 'col-start-1 row-start-1',
        'group/source-item grid grid-cols-[auto_minmax(0,1fr)] content-start items-center gap-x-2 gap-y-1.5 rounded-sm leading-body text-foreground-muted no-underline transition-opacity [transition-duration:var(--motion-duration-hover)] data-[state=hidden]:opacity-0 data-[state=hidden]:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ring)]'
    )}
>
    {@render children?.()}
</a>
