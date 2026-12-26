<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorFactsProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let {
        providerLabel = 'Provider',
        class: className,
        ...rest
    }: ModelSelectorFactsProps = $props();

    const context = getModelSelectorContext();
    const facts = $derived([
        {
            label: providerLabel,
            value: context.active?.provider
        },
        ...(context.active?.facts ?? [])
    ]);
</script>

<dl
    {...rest}
    data-ui="model-selector-facts"
    class={cn(className, 'flex flex-col gap-1.5 text-[length:var(--font-size-label)]')}
>
    {#each facts as fact (fact.label)}
        <div class="flex items-baseline justify-between gap-3">
            <dt class="shrink-0 text-foreground-muted">{fact.label}</dt>
            <dd class="min-w-0 truncate tabular-nums">{fact.value}</dd>
        </div>
    {/each}
</dl>
