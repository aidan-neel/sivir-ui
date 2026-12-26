<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { MessageActionsProps } from '.';
    import { getMessageContext } from './context.svelte';

    let {
        children,
        class: className,
        'aria-label': ariaLabel = 'Message actions',
        ...rest
    }: MessageActionsProps = $props();
    const message = getMessageContext();

    const hoverClass =
        '[@media(hover:hover)]:not-in-data-[ui=message-signature]:absolute [@media(hover:hover)]:top-full [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:transition-opacity [@media(hover:hover)]:[transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none group-hover/message:opacity-100 focus-within:opacity-100 has-data-[state=open]:opacity-100';
</script>

<div
    {...rest}
    data-ui="message-actions"
    data-from={message.from}
    data-state={message.status}
    role="toolbar"
    aria-label={ariaLabel}
    class={cn(
        className,
        'z-10 flex h-8 items-center [&_button]:text-foreground-muted [&_button:hover]:text-foreground [&_button[aria-pressed=true]]:text-foreground',
        hoverClass,
        message.from === 'user' ? 'right-0 -me-1.5' : 'left-0 -ms-1.5'
    )}
>
    {@render children?.()}
</div>
