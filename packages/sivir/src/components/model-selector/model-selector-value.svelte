<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorValueProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let {
        placeholder = 'Select a model',
        children,
        class: className,
        ...rest
    }: ModelSelectorValueProps = $props();

    const context = getModelSelectorContext();
    const model = $derived(context.selected);
    const effort = $derived(context.effortFor(model));
    const Icon = $derived(model?.icon);
</script>

<span
    {...rest}
    data-ui="model-selector-value"
    class={cn(className, 'inline-flex min-w-0 items-center gap-1.5')}
>
    {#if children}
        {@render children({ model, effort })}
    {:else if model}
        {#if Icon}
            <Icon class="size-4 shrink-0" />
        {/if}
        <span class="truncate">{model.name}</span>
        {#if effort}
            <span class="shrink-0 truncate text-foreground-muted">{effort.label}</span>
        {/if}
    {:else}
        <span class="truncate text-foreground-muted">{placeholder}</span>
    {/if}
</span>
