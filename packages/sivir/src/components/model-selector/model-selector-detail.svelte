<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorDetailProps } from '.';
    import { getModelSelectorContext } from './context.svelte';
    import Effort from './model-selector-effort.svelte';
    import Facts from './model-selector-facts.svelte';
    import Favorite from './model-selector-favorite.svelte';
    import Title from './model-selector-title.svelte';

    let { children, class: className, ...rest }: ModelSelectorDetailProps = $props();

    const context = getModelSelectorContext();
</script>

{#if context.active}
    <div
        {...rest}
        data-ui="model-selector-detail"
        class={cn(
            className,
            'sivir-modal-frame flex w-66 max-w-full shrink-0 flex-col gap-2 p-3 shadow-[var(--elevation-float)] max-sm:w-84'
        )}
    >
        {#if children}
            {@render children({ model: context.active })}
        {:else}
            <Title>
                <Favorite />
            </Title>
            <Facts />
            <Effort class="mt-1" />
        {/if}
    </div>
{/if}
