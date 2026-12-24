<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { FileDiffTopBarProps } from '.';
    import Filename from './file-diff-filename.svelte';
    import PlusMinus from './file-diff-plus-minus.svelte';

    let {
        children,
        class: className,
        file,
        additions,
        deletions,
        ...rest
    }: FileDiffTopBarProps = $props();
</script>

<div
    data-ui="file-diff-top-bar"
    class={cn(
        className,
        'flex w-full items-center gap-2 border-b-[length:var(--border-size)] border-border bg-[color-mix(in_oklab,var(--color-foreground)_3%,var(--color-card))] px-3 py-2 last:border-b-0'
    )}
    {...rest}
>
    {#if children}
        {@render children?.()}
    {:else}
        <Filename {file} />
        <PlusMinus {additions} {deletions} />
    {/if}
</div>
