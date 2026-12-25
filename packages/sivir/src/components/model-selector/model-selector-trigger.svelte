<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorTriggerProps } from '.';
    import { getModelSelectorContext } from './context.svelte';
    import Value from './model-selector-value.svelte';

    let {
        children,
        class: className,
        variant = 'outline',
        'aria-label': ariaLabel,
        ...rest
    }: ModelSelectorTriggerProps = $props();

    const context = getModelSelectorContext();
    const label = $derived.by(() => {
        if (ariaLabel || !context.selected) {
            return ariaLabel;
        }

        const effort = context.effortFor(context.selected);

        return ['Model:', context.selected.name, effort?.label].filter(Boolean).join(' ');
    });
</script>

<Popover.Trigger
    {...rest}
    {variant}
    aria-label={label}
    data-ui="model-selector-trigger"
    class={cn(className, 'min-w-0 max-w-full')}
>
    {#if children}
        {@render children()}
    {:else}
        <Value />
        <ChevronDown aria-hidden="true" class="text-foreground-muted" />
    {/if}
</Popover.Trigger>
