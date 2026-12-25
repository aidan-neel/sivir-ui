<script lang="ts">
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';
    import ChevronRight from '@lucide/svelte/icons/chevron-right';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import { onMount } from 'svelte';
    import type { SourcePagerProps } from '.';
    import { getSourceContext } from './context.svelte';

    let {
        previousLabel = 'Previous source',
        nextLabel = 'Next source',
        class: className,
        ...rest
    }: SourcePagerProps = $props();

    const source = getSourceContext();

    onMount(() => {
        return source.page();
    });
</script>

{#if source.count > 1}
    <div
        {...rest}
        data-ui="source-pager"
        class={cn(
            className,
            'absolute end-0 top-0 z-1 flex h-6 items-center text-[length:var(--font-size-label)] text-foreground-muted'
        )}
    >
        <span aria-live="polite" class="me-1 tabular-nums">
            {source.index + 1}
            of {source.count}
        </span>
        <Button
            variant="ghost"
            size="icon"
            aria-label={previousLabel}
            class="size-6 rounded-[var(--radius-sm)] text-foreground-muted"
            onclick={() => {
                source.move(-1);
            }}
        >
            <ChevronLeft aria-hidden="true" class="size-3.5" />
        </Button>
        <Button
            variant="ghost"
            size="icon"
            aria-label={nextLabel}
            class="size-6 rounded-[var(--radius-sm)] text-foreground-muted"
            onclick={() => {
                source.move(1);
            }}
        >
            <ChevronRight aria-hidden="true" class="size-3.5" />
        </Button>
    </div>
{/if}
