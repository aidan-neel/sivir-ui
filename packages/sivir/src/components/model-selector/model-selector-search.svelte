<script lang="ts">
    import Search from '@lucide/svelte/icons/search';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ModelSelectorSearchProps } from '.';
    import { getModelSelectorContext } from './context.svelte';

    let {
        class: className,
        placeholder = 'Search models',
        'aria-label': ariaLabel = 'Search models',
        onkeydown,
        ...rest
    }: ModelSelectorSearchProps = $props();

    const context = getModelSelectorContext();
    let spoken = $state('');

    function handleKeydown(event: KeyboardEvent & { currentTarget: HTMLInputElement }) {
        onkeydown?.(event);
        if (event.defaultPrevented || event.isComposing) {
            return;
        }

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                context.move(1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                context.move(-1);
                break;
            case 'Enter':
                event.preventDefault();
                context.selectActive();
                break;
        }
    }

    $effect(() => {
        const count = context.results.length;
        const timer = setTimeout(() => {
            spoken = `${count} ${count === 1 ? 'model' : 'models'} available`;
        }, 400);

        return () => {
            clearTimeout(timer);
        };
    });
</script>

<div
    data-ui="model-selector-search"
    class="flex h-10.5 shrink-0 items-center gap-2 border-b-[length:var(--border-size)] border-border px-3"
>
    <Search aria-hidden="true" class="size-4 shrink-0 text-foreground-muted" />
    <input
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        spellcheck="false"
        {...rest}
        type="text"
        role="combobox"
        aria-label={ariaLabel}
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls={`${context.id}-list`}
        aria-activedescendant={context.active ? context.optionId(context.active.value) : undefined}
        {placeholder}
        value={context.query}
        oninput={(event) => {
            context.query = event.currentTarget.value;
        }}
        onkeydown={handleKeydown}
        class={cn(
            className,
            'min-w-0 flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground-muted focus-visible:outline-none'
        )}
    />
    <span role="status" class="sr-only">{spoken}</span>
</div>
