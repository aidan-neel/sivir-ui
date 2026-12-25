<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy, onMount } from 'svelte';
    import { getPopoverContext } from '../popover/context.svelte';
    import type { SourceRootProps } from '.';
    import { getSourceContext } from './context.svelte';

    let {
        href,
        target,
        rel,
        class: className,
        children,
        onkeydown,
        ...rest
    }: Omit<SourceRootProps, 'open' | 'openDelay' | 'closeDelay'> = $props();

    const { state: popoverState } = getPopoverContext();
    const source = getSourceContext();
    const currentHref = $derived(source.activeHref ?? href);
    const external = $derived(/^https?:\/\//.test(currentHref));

    let element = $state<HTMLAnchorElement>();

    function clearTimers() {
        if (popoverState.hoverTimeout) {
            clearTimeout(popoverState.hoverTimeout);
            popoverState.hoverTimeout = undefined;
        }
        if (popoverState.closeTimeout) {
            clearTimeout(popoverState.closeTimeout);
            popoverState.closeTimeout = undefined;
        }
    }

    function show() {
        clearTimers();
        popoverState.hoverTimeout = setTimeout(() => {
            popoverState.open = true;
            popoverState.hovering = true;
        }, popoverState.delay ?? 0);
    }

    function hide() {
        clearTimers();
        popoverState.closeTimeout = setTimeout(() => {
            popoverState.open = false;
            popoverState.hovering = false;
        }, popoverState.closeDelay ?? 180);
    }

    function handleBlur(event: FocusEvent) {
        const next = event.relatedTarget;

        if (next instanceof Node && popoverState.popoverRef?.contains(next)) {
            return;
        }

        hide();
    }

    function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLAnchorElement }) {
        onkeydown?.(event);

        if (event.defaultPrevented || !popoverState.open || !source.paged) {
            return;
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            source.move(1);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            source.move(-1);
        }
    }

    onMount(() => {
        popoverState.buttonRef = element ?? null;
    });

    onDestroy(clearTimers);
</script>

<a
    {...rest}
    bind:this={element}
    href={currentHref}
    target={target ?? (external ? '_blank' : undefined)}
    rel={rel ?? (external ? 'noreferrer noopener' : undefined)}
    data-ui="source"
    data-state={popoverState.open ? 'open' : 'closed'}
    onmouseenter={show}
    onmouseleave={hide}
    onfocus={show}
    onblur={handleBlur}
    onkeydown={handleKeydown}
    class={cn(
        className,
'group/source inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-sm align-bottom leading-body text-foreground-muted no-underline transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground has-[[data-ui=source-claim]]:inline has-[[data-ui=source-claim]]:whitespace-nowrap has-[[data-ui=source-claim]]:text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ring)]'
    )}
    >{@render children?.()}</a
>
