<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorTitleProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let { children, class: className, ...rest }: ModelSelectorTitleProps = $props();

    const context = getModelSelectorContext();
    const Icon = $derived(context.active?.icon);
</script>

<div
    {...rest}
    data-ui="model-selector-title"
    class={cn(className, 'flex min-h-7 items-center gap-2 text-sm')}
>
    {#if Icon}
        <Icon class="size-4 shrink-0" />
    {/if}
    <span class="min-w-0 flex-1 truncate [font-weight:var(--font-weight-label)]">
        {context.active?.name}
    </span>
    {@render children?.()}
</div>
