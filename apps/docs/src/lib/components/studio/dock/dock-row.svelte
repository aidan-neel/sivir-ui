<script lang="ts">
    import type { Snippet } from 'svelte';
    import DockReset from './dock-reset.svelte';

    let {
        label,
        name,
        changed = false,
        onReset,
        children,
        class: className
    }: {
        label: string;
        /** The CSS variable behind the row, for lists where people look tokens up by name. */
        name?: string;
        changed?: boolean;
        onReset?: () => void;
        children: Snippet;
        class?: string;
    } = $props();
</script>

<div
    class={[
        'grid min-h-[34px] min-w-0 items-center gap-3',
        name
            ? 'grid-cols-[minmax(0,1fr)_minmax(0,1fr)]'
            : 'grid-cols-[minmax(6.5rem,8rem)_minmax(0,1fr)]',
        className
    ]}
>
    <span class="flex min-w-0 items-center gap-1">
        <span
            class={['min-w-0 truncate', changed ? 'text-foreground' : 'text-foreground-muted']}
            title={name}
        >
            {label}
        </span>
        {#if changed && onReset}
            <DockReset {label} onclick={onReset} />
        {/if}
        {#if name}
            <span
                class="min-w-0 truncate ps-1 font-mono text-xs text-foreground-muted max-sm:hidden"
            >
                {name}
            </span>
        {/if}
    </span>
    {@render children()}
</div>
