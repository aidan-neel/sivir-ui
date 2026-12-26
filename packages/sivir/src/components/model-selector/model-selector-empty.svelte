<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorEmptyProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let { children, class: className, ...rest }: ModelSelectorEmptyProps = $props();

    const context = getModelSelectorContext();
</script>

{#if context.results.length === 0}
    <div
        {...rest}
        data-ui="model-selector-empty"
        class={cn(className, 'px-2 py-6 text-center text-sm text-foreground-muted')}
    >
        {#if children}
            {@render children()}
        {:else}
            No matching models
        {/if}
    </div>
{/if}
