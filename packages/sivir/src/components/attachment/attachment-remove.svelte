<script lang="ts">
    import X from '@lucide/svelte/icons/x';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentRemoveProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';

    let {
        class: className,
        'aria-label': ariaLabel,
        onclick,
        ...rest
    }: AttachmentRemoveProps = $props();

    const item = getAttachmentItemContext();

    function nextFocusTarget(button: HTMLElement) {
        const list = button.closest('[data-ui="attachment-list"]');
        const peers = Array.from(
            list?.querySelectorAll<HTMLElement>('[data-ui="attachment-remove"]') ?? []
        ).filter((peer) => {
            return !peer.closest('[inert]');
        });
        const index = peers.indexOf(button);
        const neighbor = index === -1 ? undefined : (peers[index + 1] ?? peers[index - 1]);

        if (neighbor) {
            return neighbor;
        }

        return button
            .closest('[data-ui="attachment"]')
            ?.querySelector<HTMLElement>('[data-ui="attachment-trigger"]:not(:disabled)');
    }

    function handleClick(event: MouseEvent) {
        onclick?.(event);
        if (event.defaultPrevented || !(event.currentTarget instanceof HTMLElement)) {
            return;
        }

        const button = event.currentTarget;
        const focused = document.activeElement === button;
        const target = focused ? nextFocusTarget(button) : undefined;

        item.remove();
        target?.focus();
    }
</script>

{#if item.removable}
    <Button
        {...rest}
        type="button"
        variant="ghost"
        size="icon"
        data-ui="attachment-remove"
        aria-label={ariaLabel ?? `Remove ${item.file.name}`}
        onclick={handleClick}
        class={cn(
            className,
            'relative z-1 size-5 min-w-5 self-start justify-self-end rounded-full bg-foreground/80 text-background opacity-0 transition-opacity [grid-area:1/1] [transition-duration:var(--motion-duration-hover)] after:absolute after:-inset-1.5 motion-reduce:transition-none hover:bg-foreground hover:text-background focus-visible:opacity-100 group-hover/attachment:opacity-100 dark:bg-background/80 dark:text-foreground dark:hover:bg-background dark:hover:text-foreground [@media(hover:none)]:opacity-100',
            item.variant === 'tuck' ? 'm-2 [@media(hover:none)]:justify-self-start' : 'm-1.5'
        )}
    >
        <X size={12} strokeWidth={2.5} aria-hidden="true" />
    </Button>
{/if}
