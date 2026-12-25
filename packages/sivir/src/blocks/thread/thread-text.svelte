<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';

    let {
        text,
        live,
        streaming,
        as = 'span',
        class: className,
        onComplete
    }: {
        text: string;
        live: boolean;
        streaming: boolean;
        as?: 'span' | 'p';
        class?: string;
        onComplete?: () => void;
    } = $props();

    const animated = untrack(() => live);
</script>

{#if animated}
    <ResponseStream
        {as}
        class={cn(className, 'font-normal')}
        textStream={text}
        {streaming}
        speed={60}
        {onComplete}
    />
{:else}
    <svelte:element
        this={as}
        class={cn(
            className,
            'text-[length:var(--font-size-body)] leading-body font-normal whitespace-pre-wrap text-foreground'
        )}
        >{text}</svelte:element
    >
{/if}
