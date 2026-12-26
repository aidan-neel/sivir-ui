<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { SourceClaimProps } from '.';

    let { class: className, children, ...rest }: SourceClaimProps = $props();
</script>

<span
    {...rest}
    data-ui="source-claim"
    class={cn(
        className,
        'rounded-[calc(var(--radius-sm)/2)] box-decoration-clone whitespace-normal underline decoration-foreground/25 decoration-2 underline-offset-4 transition-[background-color,text-decoration-color] [text-decoration-skip-ink:none] [transition-duration:var(--motion-duration-hover)] group-hover/source:bg-primary/12 group-hover/source:decoration-primary group-focus-visible/source:bg-primary/12 group-focus-visible/source:decoration-primary group-data-[state=open]/source:bg-primary/12 group-data-[state=open]/source:decoration-primary'
    )}
    >{@render children?.()}</span
>
