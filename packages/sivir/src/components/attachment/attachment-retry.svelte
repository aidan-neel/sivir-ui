<script lang="ts">
    import RotateCw from '@lucide/svelte/icons/rotate-cw';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentRetryProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';

    let {
        class: className,
        'aria-label': ariaLabel,
        onclick,
        ...rest
    }: AttachmentRetryProps = $props();

    const item = getAttachmentItemContext();

    function handleClick(event: MouseEvent) {
        onclick?.(event);

        if (!event.defaultPrevented) {
            item.retry();
        }
    }
</script>

{#if item.retryable}
    <Button
        {...rest}
        type="button"
        variant="ghost"
        size="icon"
        data-ui="attachment-retry"
        aria-label={ariaLabel ?? `Retry ${item.file.name}`}
        onclick={handleClick}
        class={cn(
            className,
            'relative z-1 size-8 min-w-8 rounded-full text-error [grid-area:1/1] after:absolute after:-inset-1.5 hover:bg-error/20 hover:text-error',
            item.variant === 'tuck' ? 'mt-2 self-start justify-self-center' : 'place-self-center bg-[color-mix(in_srgb,var(--color-error)_18%,var(--color-card))] hover:bg-[color-mix(in_srgb,var(--color-error)_28%,var(--color-card))]'
        )}
    >
        <RotateCw size={16} strokeWidth={2} aria-hidden="true" />
    </Button>
{/if}
