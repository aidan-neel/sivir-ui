<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onMount } from 'svelte';
    import type { ComposerMenuItemProps } from '.';
    import { getComposerMenuContext } from './context.svelte';

    let {
        value,
        keywords = [],
        insert = true,
        disabled = false,
        onSelect,
        children,
        class: className,
        ...rest
    }: ComposerMenuItemProps = $props();

    const menu = getComposerMenuContext();
    const uid = $props.id();
    const id = `composer-option-${uid}`;
    const visible = $derived(
        !menu.filter ||
            [value, ...keywords].some((candidate) => {
                return candidate.toLowerCase().includes(menu.query.toLowerCase());
            })
    );

    function select() {
        menu.select(value, insert);
        onSelect?.(value);
    }

    onMount(() => {
        menu.sync();
    });
</script>

{#if visible}
    <Button
        {...rest}
        {id}
        unstyled
        role="option"
        tabindex={-1}
        {disabled}
        data-ui="composer-menu-item"
        data-item-highlighted={menu.activeId === id}
        aria-selected={menu.activeId === id}
        onpointerdown={(event: PointerEvent) => event.preventDefault()}
        onmousedown={(event: MouseEvent) => event.preventDefault()}
        onpointermove={() => {
            menu.activeId = id;
        }}
        onclick={select}
        class={cn(
            className,
            'flex min-h-9 w-full min-w-0 shrink-0 items-center gap-2 rounded-[var(--radius-md)] px-2.5 text-start text-sm leading-body text-foreground disabled:opacity-[var(--opacity-disabled)] [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-foreground-muted'
        )}
    >
        {#if children}
            {@render children()}
        {:else}
            {value}
        {/if}
        {#if menu.activeId === id}
            <span aria-hidden="true" class="ml-auto shrink-0 ps-2 text-label text-foreground-muted">
                Enter
            </span>
        {/if}
    </Button>
{/if}
