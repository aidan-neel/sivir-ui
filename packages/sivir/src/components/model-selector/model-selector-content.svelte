<script lang="ts">
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorContentProps } from '.';
    import { getModelSelectorContext } from './context.svelte';
    import Detail from './model-selector-detail.svelte';
    import Panel from './model-selector-panel.svelte';

    let {
        children,
        class: className,
        'aria-label': ariaLabel = 'Choose a model',
        ...rest
    }: ModelSelectorContentProps = $props();

    const context = getModelSelectorContext();

    function closeFromGap(event: PointerEvent & { currentTarget: HTMLElement }) {
        if (event.target === event.currentTarget) {
            context.close();
        }
    }
</script>

<Popover.Content
    aria-label={ariaLabel}
    class="overflow-visible rounded-none border-0 bg-transparent shadow-none"
    surfaceClass="overflow-visible rounded-none bg-transparent p-0"
>
    <div
        {...rest}
        role="presentation"
        data-ui="model-selector-content"
        class={cn(
            className,
            'flex flex-col gap-2 sm:flex-row sm:items-start sm:[[data-placement$=-end]_&]:flex-row-reverse sm:[[data-placement^=top]_&]:items-end'
        )}
        onpointerdown={closeFromGap}
    >
        {#if children}
            {@render children()}
        {:else}
            <Panel />
            <Detail />
        {/if}
    </div>
</Popover.Content>
