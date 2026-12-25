<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentItemProps } from '.';
    import Name from './attachment-name.svelte';
    import Preview from './attachment-preview.svelte';
    import Remove from './attachment-remove.svelte';
    import Retry from './attachment-retry.svelte';
    import Status from './attachment-status.svelte';
    import {
        findAttachmentContext,
        findAttachmentListContext,
        setAttachmentItemContext
    } from './context.svelte';

    let {
        file,
        status = 'ready',
        progress,
        error,
        onRemove,
        onRetry,
        removable = true,
        children,
        class: className,
        style,
        ...rest
    }: AttachmentItemProps = $props();

    const root = findAttachmentContext();
    const list = findAttachmentListContext();
    const variant = $derived(list?.variant ?? 'tiles');
    const percent = $derived(
        progress === undefined ? undefined : Math.min(100, Math.max(0, progress))
    );
    const sink = $derived(status === 'uploading' ? 1 - (percent ?? 0) / 100 : 0);
    const handleRemove = $derived(onRemove ?? root?.remove);
    const canRemove = $derived(removable && !root?.disabled && handleRemove !== undefined);

    setAttachmentItemContext({
        get variant() {
            return variant;
        },
        get file() {
            return file;
        },
        get status() {
            return status;
        },
        get progress() {
            return percent;
        },
        get error() {
            return error;
        },
        get removable() {
            return canRemove;
        },
        get retryable() {
            return status === 'error' && onRetry !== undefined;
        },
        remove() {
            if (canRemove) {
                handleRemove?.(file);
            }
        },
        retry() {
            onRetry?.(file);
        }
    });
</script>

<div
    title={file.name}
    {...rest}
    data-ui="attachment-item"
    data-variant={variant}
    data-state={status}
    style="{style ?? ''};--attachment-sink:{sink}"
    class={cn(
        className,
        'group/attachment relative grid content-start text-foreground',
        variant === 'tuck'
            ? 'w-max grid-cols-[auto_auto] translate-y-[calc(var(--spacing)*14*var(--attachment-sink,0))] transition-[translate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-[state=error]:translate-y-3 data-[state=ready]:hover:-translate-y-1.5 data-[state=complete]:hover:-translate-y-1.5'
            : 'w-24 grid-cols-[minmax(0,1fr)] gap-y-1.5 in-data-[ui=message]:w-auto'
    )}
>
    {#if children}
        {@render children()}
    {:else}
        <Preview />
        <Name />
        <Status />
        <Retry />
        <Remove />
    {/if}
</div>
