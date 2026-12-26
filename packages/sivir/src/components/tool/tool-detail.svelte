<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolDetailProps } from '.';
    import { getToolContext } from './context.svelte';

    let { value, class: className, children, ...rest }: ToolDetailProps = $props();

    const tool = getToolContext();
    const open = $derived(tool.value === value);
    let opened = false;
    const mounted = $derived.by(() => {
        if (open) {
            opened = true;
        }

        return opened;
    });

    $effect.pre(() => {
        return tool.registerDetail(value);
    });
</script>

<div
    {...rest}
    id={tool.detailId(value)}
    role="group"
    aria-labelledby={tool.callId(value)}
    data-ui="tool-detail"
    data-state={open ? 'open' : 'closed'}
    inert={!open || undefined}
    class="grid w-full grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] [transition-duration:calc(var(--motion-duration-panel)*1.5),var(--motion-duration-panel)] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none data-[state=open]:grid-rows-[1fr] data-[state=open]:opacity-100"
>
    <div class="min-h-0 overflow-hidden">
        <div
            class={cn(
                className,
                'flex min-w-0 flex-col gap-2 pt-2 leading-body [&_[data-ui=file-diff]]:rounded-[var(--radius-md)] [&_[data-ui=file-diff]]:border-0 [&_[data-ui=file-diff]]:bg-secondary/60 [&_[data-ui=file-diff-content]]:bg-transparent'
            )}
        >
            {#if mounted}
                {@render children?.()}
            {/if}
        </div>
    </div>
</div>
