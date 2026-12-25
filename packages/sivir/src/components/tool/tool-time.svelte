<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolTimeProps } from '.';
    import { formatSeconds, getToolContext } from './context.svelte';

    let { class: className, ...rest }: ToolTimeProps = $props();

    const tool = getToolContext();
</script>

{#if tool.seconds >= 1}
    <li
        {...rest}
        data-ui="tool-time"
        class={cn(
            className,
            'shrink-0 ps-2 text-[length:var(--font-size-label)] leading-label tabular-nums text-foreground-muted'
        )}
    >
        <span class="sr-only">{tool.running ? 'Running for' : 'Worked for'}</span>
        {formatSeconds(tool.seconds)}
    </li>
{/if}
