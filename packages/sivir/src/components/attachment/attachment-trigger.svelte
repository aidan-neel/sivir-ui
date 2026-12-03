<script lang="ts">
    import PaperclipIcon from '@hugeicons/core-free-icons/PaperclipIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentTriggerProps } from '.';
    import { getAttachmentContext } from './context.svelte';

    let {
        children,
        element = $bindable(),
        disabled = false,
        class: className,
        'aria-label': ariaLabel,
        variant = 'ghost',
        size = children ? 'md' : 'icon',
        onclick,
        ...rest
    }: AttachmentTriggerProps = $props();

    const context = getAttachmentContext();
</script>

<Button
    bind:element
    {...rest}
    type="button"
    {variant}
    {size}
    data-ui="attachment-trigger"
    data-state={context.disabled || disabled ? 'disabled' : 'idle'}
    aria-label={ariaLabel ?? (children ? undefined : 'Add attachments')}
    disabled={context.disabled || disabled}
    onclick={(event: MouseEvent) => {
        onclick?.(event);
        if (!event.defaultPrevented) {
            context.open();
        }
    }}
    class={cn(
        className,
        size === 'icon' && 'rounded-[var(--radius-md)]',
        (variant === 'ghost' || variant === 'quiet') && 'text-foreground-muted hover:text-foreground'
    )}
>
    <Icon icon={PaperclipIcon} size={17} aria-hidden="true" />
    {@render children?.()}
</Button>
