<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { CodeBlockHeaderProps } from '.';

    let { children, class: className, ...rest }: CodeBlockHeaderProps = $props();
</script>

<!-- With only Actions inside, the header floats over the code instead of taking a row. -->
<div
    data-ui="code-block-header"
    class={cn(
        className,
        'flex w-full flex-row items-center border-b-[length:var(--border-size)] border-border bg-[color-mix(in_oklab,var(--color-foreground)_3%,var(--color-card))] px-2 py-1.5',
        'has-[>[data-ui=code-block-actions]:only-child]:absolute has-[>[data-ui=code-block-actions]:only-child]:top-1.5 has-[>[data-ui=code-block-actions]:only-child]:right-1.5 has-[>[data-ui=code-block-actions]:only-child]:z-10 has-[>[data-ui=code-block-actions]:only-child]:w-auto has-[>[data-ui=code-block-actions]:only-child]:border-b-0 has-[>[data-ui=code-block-actions]:only-child]:bg-transparent has-[>[data-ui=code-block-actions]:only-child]:p-0'
    )}
    {...rest}
>
    {@render children?.()}
</div>
