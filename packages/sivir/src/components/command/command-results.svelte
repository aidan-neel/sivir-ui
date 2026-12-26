<script lang="ts">
    import { travelingHighlight } from '@sivir-ui/svelte/utils';
    import type { Snippet } from 'svelte';
    import { getCommandContext } from './context.svelte';

    const command = getCommandContext();

    type Props = {
        children?: Snippet;
    };

    const { children }: Props = $props();
</script>

<div
    id={`${command.id}-listbox`}
    role="listbox"
    data-ui="command-results"
    aria-label="Command results"
    use:travelingHighlight
    class="max-h-full overflow-y-auto overscroll-contain px-2 pt-2 pb-1.5"
>
    {@render children?.()}
    {#if command.searchContent !== '' && command.results.length === 0}
        <div class="flex w-full items-center justify-center p-3">
            <p class="text-sm text-foreground-muted">No results found</p>
        </div>
    {/if}
</div>
