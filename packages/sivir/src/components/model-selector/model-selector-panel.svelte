<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorPanelProps } from '.';
    import List from './model-selector-list.svelte';
    import Providers from './model-selector-providers.svelte';
    import Search from './model-selector-search.svelte';

    let { children, class: className, ...rest }: ModelSelectorPanelProps = $props();
</script>

<div
    {...rest}
    data-ui="model-selector-panel"
    class={cn(
        className,
        'sivir-modal-frame flex w-84 max-w-full flex-col overflow-hidden shadow-[var(--elevation-float)]'
    )}
>
    {#if children}
        {@render children()}
    {:else}
        <Search />
        <Providers />
        <List />
    {/if}
</div>
