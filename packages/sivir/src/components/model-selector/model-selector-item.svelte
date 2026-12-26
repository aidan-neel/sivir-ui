<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onDestroy } from 'svelte';
    import type { ModelSelectorItemProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let {
        value,
        showProvider = false,
        children,
        class: className,
        ...rest
    }: ModelSelectorItemProps = $props();

    const context = getModelSelectorContext();
    const HOVER_INTENT = 50;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const model = $derived(
        context.results.find((candidate) => {
            return candidate.value === value;
        })
    );
    const active = $derived(context.active?.value === value);
    const selected = $derived(context.selected?.value === value);
    const Icon = $derived(model?.icon);

    function cancelActivation() {
        clearTimeout(timer);
        timer = undefined;
    }

    /** Waits a moment, so crossing rows on the way to Detail does not change what it shows. */
    function scheduleActivation(event: PointerEvent) {
        if (event.pointerType === 'touch' || active || model?.disabled || timer) {
            return;
        }

        timer = setTimeout(() => {
            timer = undefined;
            context.activate(value);
        }, HOVER_INTENT);
    }

    function keepSearchFocus(event: MouseEvent) {
        event.preventDefault();
    }

    onDestroy(cancelActivation);
</script>

{#if model}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <div
        {...rest}
        id={context.optionId(value)}
        role="option"
        tabindex="-1"
        aria-selected={active}
        aria-checked={selected}
        aria-disabled={model.disabled ? 'true' : undefined}
        data-ui="model-selector-item"
        data-value={value}
        data-collection-item
        data-collection-active={active}
        onmousedown={keepSearchFocus}
        onpointermove={scheduleActivation}
        onpointerleave={cancelActivation}
        onclick={() => context.select(value)}
        class={cn(className, 'sivir-menu-item justify-start gap-2 text-sm')}
    >
        {#if children}
            {@render children({ model, selected })}
        {:else}
            {#if Icon}
                <Icon class="size-4 text-foreground-muted" />
            {/if}
            <span class="min-w-0 truncate">{model.name}</span>
            <span class="ml-auto flex shrink-0 items-center gap-2">
                {#if showProvider}
                    <span class="text-[length:var(--font-size-label)] text-foreground-muted">
                        {model.provider}
                    </span>
                {/if}
                {#if selected}
                    <Check aria-hidden="true" />
                {/if}
            </span>
        {/if}
    </div>
{/if}
