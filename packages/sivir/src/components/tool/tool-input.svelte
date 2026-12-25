<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolInputProps } from '.';

    let { label, children, class: className, ...rest }: ToolInputProps = $props();
</script>

<div data-ui="tool-input" class={cn(className, 'flex min-w-0 flex-col gap-1')} {...rest}>
    {#if label}
        <span class="text-xs text-foreground-muted">{label}</span>
    {/if}
    <div class="max-h-72 overflow-auto rounded-[var(--radius-md)] bg-secondary/60 px-3 py-2.5">
        <pre
            class="m-0 bg-transparent p-0 font-mono text-xs leading-5 whitespace-pre-wrap break-all text-foreground"
        ><code
                >{@render children?.()}</code
            ></pre>
    </div>
</div>
