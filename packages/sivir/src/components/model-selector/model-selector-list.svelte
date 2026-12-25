<script lang="ts">
    import { cn, travelingHighlight } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorListProps } from '.';
    import { getModelSelectorContext } from './context.svelte';
    import Empty from './model-selector-empty.svelte';
    import Group from './model-selector-group.svelte';
    import Item from './model-selector-item.svelte';
    import { groupModels } from './models';

    let {
        favoritesLabel = 'Favorites',
        children,
        class: className,
        'aria-label': ariaLabel = 'Models',
        ...rest
    }: ModelSelectorListProps = $props();

    const context = getModelSelectorContext();
    const groups = $derived(
        groupModels({
            models: context.results,
            favorites: context.favorites,
            provider: context.provider,
            favoritesLabel
        })
    );

    function connect(node: HTMLElement) {
        context.list = node;

        return () => {
            context.list = undefined;
        };
    }

    /** Holds the opening height, so the panel does not resize while the search narrows it. */
    function holdHeight(node: HTMLElement) {
        node.style.minHeight = `${node.offsetHeight}px`;
    }

    function releaseKeyboard() {
        context.keyboard = false;
    }
</script>

<div
    {...rest}
    {@attach connect}
    {@attach holdHeight}
    use:travelingHighlight
    id={`${context.id}-list`}
    role="listbox"
    tabindex="-1"
    aria-label={ariaLabel}
    data-ui="model-selector-list"
    data-keyboard={context.keyboard || undefined}
    onpointermove={releaseKeyboard}
    class={cn(
        className,
        'max-h-[min(calc(var(--spacing)*80),calc(var(--popover-available-height,100dvh)-var(--spacing)*30))] scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none max-sm:max-h-[min(calc(var(--spacing)*64),calc(var(--popover-available-height,100dvh)-var(--spacing)*76))] data-[keyboard]:[&_[role=option]]:pointer-events-none'
    )}
>
    {#if children}
        {@render children({ groups })}
    {:else}
        {#each groups as group (group.favorites ? '' : group.label)}
            <Group heading={context.provider ? undefined : group.label} aria-label={group.label}>
                {#each group.models as model (model.value)}
                    <Item value={model.value} showProvider={group.favorites} />
                {/each}
            </Group>
        {/each}
        <Empty />
    {/if}
</div>
