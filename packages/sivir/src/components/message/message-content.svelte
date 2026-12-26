<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { MessageContentProps } from '.';
    import { getMessageContext } from './context.svelte';

    let { children, class: className, ...rest }: MessageContentProps = $props();
    const message = getMessageContext();
</script>

<div
    {...rest}
    data-ui="message-content"
    data-from={message.from}
    data-state={message.status}
    class={cn(
        className,
        'min-w-0 max-w-full select-text [overflow-wrap:anywhere]',
        message.from === 'user'
            ? 'max-w-[min(90%,var(--container-lg,32rem))] rounded-[var(--radius-xl)] bg-secondary px-3.5 py-2.5 leading-relaxed text-foreground'
            : message.from === 'system'
              ? 'leading-body text-foreground-muted'
              : 'w-full leading-relaxed text-foreground'
    )}
>
    {@render children?.()}
</div>
