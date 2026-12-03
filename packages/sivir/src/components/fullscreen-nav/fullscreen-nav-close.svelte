<script lang="ts">
    import XIcon from '@hugeicons/core-free-icons/XIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { FullscreenNavCloseProps } from '.';
    import { getFullscreenNavContext } from './context.svelte';

    let {
        class: className,
        children,
        onclick: userOnclick,
        ...rest
    }: FullscreenNavCloseProps = $props();
    const { state } = getFullscreenNavContext();
</script>

<Button
    variant="ghost"
    size="icon"
    aria-label="Close navigation menu"
    onclick={(event: MouseEvent) => {
        state.open = false;
        userOnclick?.(event);
    }}
    class={cn(className, 'min-h-[var(--size-touch)] min-w-[var(--size-touch)] touch-manipulation')}
    {...rest}
>
    {#if children}
        {@render children()}
    {:else}
        <Icon icon={XIcon} aria-hidden="true" />
    {/if}
</Button>
