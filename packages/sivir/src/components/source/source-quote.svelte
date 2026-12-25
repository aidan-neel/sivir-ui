<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { SourceQuoteProps } from '.';

    let { class: className, children, ...rest }: SourceQuoteProps = $props();
</script>

<span
    {...rest}
    data-ui="source-quote"
    class={cn(className, 'col-span-full block text-[length:var(--font-size-label)] text-foreground')}
>
    <q
        class="rounded-[calc(var(--radius-sm)/2)] bg-primary/12 box-decoration-clone px-0.5 py-px [quotes:none]"
        >{@render children?.()}</q
    >
</span>
