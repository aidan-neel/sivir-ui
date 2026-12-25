<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { ToolStripProps } from '.';

    let { class: className, children, ...rest }: ToolStripProps = $props();
</script>

<ol
    aria-label="Steps"
    {...rest}
    data-ui="tool-strip"
    class={cn(className, 'm-0 flex min-w-0 list-none flex-wrap items-center gap-1 p-0')}
>
    {@render children?.()}
</ol>
