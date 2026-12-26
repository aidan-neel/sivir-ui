<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { SourceLabelProps } from '.';

    let { class: className, children, ...rest }: SourceLabelProps = $props();
</script>

<span
    {...rest}
    data-ui="source-label"
    class={cn(
        className,
        'min-w-0 truncate text-[length:var(--font-size-label)] group-has-[[data-ui=source-pager]]/source-content:pe-28'
    )}
>
    {@render children?.()}
</span>
