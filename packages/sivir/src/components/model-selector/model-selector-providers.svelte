<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorProvidersProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let {
        allLabel = 'All',
        class: className,
        'aria-label': ariaLabel = 'Filter by provider',
        ...rest
    }: ModelSelectorProvidersProps = $props();

    const context = getModelSelectorContext();
    const filters = $derived([
        {
            label: allLabel,
            provider: undefined
        },
        ...context.providers.map((provider) => {
            return {
                label: provider,
                provider
            };
        })
    ]);

    function keepSearchFocus(event: MouseEvent) {
        event.preventDefault();
    }
</script>

{#if context.providers.length > 1}
    <div
        {...rest}
        role="group"
        aria-label={ariaLabel}
        data-ui="model-selector-providers"
        class={cn(
            className,
            'flex shrink-0 items-center gap-0.5 overflow-x-auto border-b-[length:var(--border-size)] border-border p-1.5 [scrollbar-width:none]'
        )}
    >
        {#each filters as filter (filter.provider)}
            <button
                type="button"
                aria-pressed={context.provider === filter.provider}
                onmousedown={keepSearchFocus}
                onclick={(event) => {
                    context.provider = filter.provider;
                    event.currentTarget.scrollIntoView?.({
                        block: 'nearest',
                        inline: 'nearest'
                    });
                }}
                class="h-7 shrink-0 rounded-[var(--radius-md)] px-2 text-[length:var(--font-size-label)] [font-weight:var(--font-weight-label)] text-foreground-muted transition-[background-color,color] [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-pressed:bg-foreground/[0.08] aria-pressed:text-foreground motion-reduce:transition-none"
            >
                {filter.label}
            </button>
        {/each}
    </div>
{/if}
