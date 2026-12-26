<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolOutputProps } from '.';

    let { label, children, class: className, ...rest }: ToolOutputProps = $props();
</script>

<div data-ui="tool-output" class={cn(className, 'flex min-w-0 flex-col gap-1')} {...rest}>
    {#if label}
        <span class="text-xs text-foreground-muted">{label}</span>
    {/if}
    <div
        class="max-h-72 overflow-auto rounded-[var(--radius-md)] bg-secondary/60 px-3 py-2.5 text-sm leading-5 text-foreground"
    >
        {@render children?.()}
    </div>
</div>
