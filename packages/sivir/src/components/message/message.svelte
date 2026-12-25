<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { MessageRootProps } from '.';
    import { type MessageContext, setMessageContext } from './context.svelte';

    let {
        from = 'assistant',
        status = 'idle',
        children,
        class: className,
        ...rest
    }: MessageRootProps = $props();

    const message: MessageContext = {
        get from() {
            return from;
        },
        get status() {
            return status;
        }
    };

    setMessageContext(message);
</script>

<article
    {...rest}
    data-ui="message"
    data-from={from}
    data-state={status}
    aria-busy={status === 'streaming'}
    class={cn(
        className,
        'group/message relative flex w-full min-w-0',
        from === 'user'
            ? 'flex-col items-end gap-2'
            : from === 'system'
              ? 'items-center gap-2.5'
              : 'flex-col items-start gap-2'
    )}
>
    {@render children?.()}
</article>
