<script lang="ts">
    import { ResponseStream } from '@sivir-ui/svelte/components/response-stream';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';

    let {
        text,
        live,
        streaming,
        class: className,
        onComplete
    }: {
        text: string;
        live: boolean;
        streaming: boolean;
        class?: string;
        onComplete?: () => void;
    } = $props();

    const animated = untrack(() => live);
</script>

{#if animated}
    <ResponseStream
        as="p"
        class={cn(className, 'm-0')}
        textStream={text}
        {streaming}
        speed={60}
        {onComplete}
    />
{:else}
    <p
        class={cn(
            className,
            'm-0 text-[length:var(--font-size-body)] leading-body [font-weight:var(--font-weight-body)] whitespace-pre-wrap text-foreground'
        )}
    >
        {text}
    </p>
{/if}
