<script lang="ts">
    import { RollingText } from '@sivir-ui/svelte/components/_internal/rolling-text';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { MessageSignatureProps } from '.';
    import { getMessageContext } from './context.svelte';

    let {
        name,
        timestamp,
        avatar,
        status,
        latest,
        action,
        children,
        class: className,
        ...rest
    }: MessageSignatureProps = $props();

    const message = getMessageContext();
    const streaming = $derived(message.status === 'streaming');
    const failed = $derived(message.status === 'error');
    const statusText = $derived(
        status ?? (streaming ? 'Writing' : failed ? 'Stopped early' : undefined)
    );

    /** Without `latest`, CSS hides the name as soon as another reply follows in the transcript. */
    const rowClass = $derived(
        latest === undefined
            ? 'group-has-[~[data-ui=message][data-from=assistant]]/message:mt-0 [@media(hover:hover)]:group-has-[~[data-ui=message][data-from=assistant]]/message:-mt-2 [@media(hover:hover)]:group-has-[~[data-ui=message][data-from=assistant]]/message:h-0'
            : latest
              ? undefined
              : 'mt-0 [@media(hover:hover)]:-mt-2 [@media(hover:hover)]:h-0'
    );
    const hiddenClass = $derived(
        latest === undefined
            ? 'group-has-[~[data-ui=message][data-from=assistant]]/message:hidden'
            : latest
              ? undefined
              : 'hidden'
    );
</script>

<footer
    {...rest}
    data-ui="message-signature"
    data-state={message.status}
    class={cn(
        className,
        rowClass,
        'mt-1 flex h-8 w-full min-w-0 items-start transition-[height,margin] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none'
    )}
>
    <div
        data-ui="message-byline"
        class={cn(hiddenClass, 'me-4 flex h-8 min-w-0 items-center gap-2.5')}
    >
        {#if avatar}
            <span
                data-ui="message-avatar"
                class="flex size-6 shrink-0 items-center justify-center *:size-full"
            >
                {@render avatar()}
            </span>
        {/if}
        {#if name}
            <span
                class={cn(
                    'truncate text-[length:var(--font-size-label)] font-label text-foreground',
                    streaming && 'sr-only'
                )}
            >
                {name}
            </span>
        {/if}
        {#if timestamp && !streaming}
            <time
                class="shrink-0 text-[length:var(--font-size-label)] text-foreground-muted tabular-nums"
            >
                {timestamp}
            </time>
        {/if}
        {#if statusText}
            <span
                data-ui="message-status"
                class={cn(
                    'min-w-0 text-[length:var(--font-size-label)]',
                    failed ? 'text-[var(--color-error)]' : 'text-foreground-muted'
                )}
            >
                <RollingText text={statusText} />
            </span>
        {/if}
    </div>
    {@render children?.()}
    {#if action}
        <div class={cn(hiddenClass, 'ms-auto flex h-8 shrink-0 items-center gap-1 ps-3')}>
            {@render action()}
        </div>
    {/if}
</footer>
