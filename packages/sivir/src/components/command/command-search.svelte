<script lang="ts">
    import Search from '@lucide/svelte/icons/search';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onMount } from 'svelte';
    import type { HTMLInputAttributes } from 'svelte/elements';
    import { getCommandContext, getCommandResults } from './context.svelte';
    import { DEFAULT_COMMAND_SEARCH_THRESHOLD, searchCommandItems } from './search';

    const command = getCommandContext();

    type Props = {
        threshold?: number;
    } & HTMLInputAttributes;

    let searchInput = $state<HTMLInputElement | undefined>();
    let searchTimeout: ReturnType<typeof setTimeout> | undefined;
    let spoken = $state('');

    const {
        class: classProp,
        threshold = DEFAULT_COMMAND_SEARCH_THRESHOLD,
        ...rest
    }: Props = $props();

    onMount(() => {
        if (searchInput) {
            searchInput.focus();
        }

        return () => {
            if (searchTimeout) {
                clearTimeout(searchTimeout);
            }
        };
    });

    function updateResults(query: string) {
        searchTimeout = undefined;

        const q = query.trim();
        if (q === '') {
            command.results = [...command.items];
        } else {
            command.results = searchCommandItems(command.items, q, threshold);
        }
        command.activeId = getCommandResults(command)[0]?.id;
    }

    function handleInput() {
        if (searchTimeout) {
            clearTimeout(searchTimeout);
        }
        searchTimeout = setTimeout(() => void updateResults(command.searchContent), 50);
    }

    function flushSearch() {
        if (!searchTimeout) {
            return;
        }
        clearTimeout(searchTimeout);
        void updateResults(command.searchContent);
    }

    function setActive(index: number) {
        const results = getCommandResults(command);
        if (results.length === 0) {
            return;
        }

        const item = results[(index + results.length) % results.length];
        command.activeId = item.id;
        item.ref?.scrollIntoView?.({ block: 'nearest' });
    }

    function handleKeydown(event: KeyboardEvent) {
        if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter'].includes(event.key)) {
            flushSearch();
        }
        const results = getCommandResults(command);
        const activeIndex = results.findIndex((item) => item.id === command.activeId);

        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                setActive(activeIndex + 1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                setActive(activeIndex <= 0 ? results.length - 1 : activeIndex - 1);
                break;
            case 'Home':
                event.preventDefault();
                setActive(0);
                break;
            case 'End':
                event.preventDefault();
                setActive(results.length - 1);
                break;
            case 'Enter': {
                const active = results.find((item) => item.id === command.activeId) ?? results[0];
                if (!active) {
                    return;
                }
                event.preventDefault();
                event.stopPropagation();
                active.ref?.click();
                break;
            }
        }
    }

    $effect(() => {
        const count = getCommandResults(command).length;
        const timer = setTimeout(() => {
            spoken =
                count === 0
                    ? 'No command matches.'
                    : `${count} ${count === 1 ? 'command' : 'commands'} available.`;
        }, 400);
        return () => clearTimeout(timer);
    });
</script>

<div
    data-ui="command-search"
    class="flex h-13.5 w-full shrink-0 items-center gap-3 border-b-[length:var(--border-size)] border-border px-4.5"
>
    <Search size={16} strokeWidth={1.75} class="shrink-0 text-foreground-muted" />
    <input
        bind:this={searchInput}
        bind:value={command.searchContent}
        oninput={handleInput}
        onkeydown={handleKeydown}
        class={cn(
            classProp,
            'min-w-0 flex-1 bg-transparent text-[length:calc(var(--font-size-body)*1.1)] [font-weight:var(--font-weight-body)] [letter-spacing:var(--tracking-body)] text-foreground placeholder:text-[color-mix(in_oklab,var(--color-foreground-muted)_70%,transparent)] focus-visible:outline-none'
        )}
        placeholder="Type a command or search..."
        aria-label="Search commands"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls={`${command.id}-listbox`}
        aria-activedescendant={command.activeId}
        {...rest}
    />
    <span
        class="min-w-[3ch] text-right font-mono text-[length:var(--font-size-meta)] tabular-nums text-foreground-muted"
        aria-hidden="true"
    >
        {getCommandResults(command).length}
    </span>
    <span role="status" aria-live="polite" class="sr-only">{spoken}</span>
</div>
