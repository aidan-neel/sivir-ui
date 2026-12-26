<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentStatusProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';

    let { class: className, ...rest }: AttachmentStatusProps = $props();

    const item = getAttachmentItemContext();
    const message = $derived.by(() => {
        if (item.error) {
            return item.error;
        }

        return item.variant === 'tuck' ? `${item.file.name} didn’t upload` : 'Upload failed';
    });
    const percent = $derived(
        item.progress === undefined ? 'Uploading' : `${Math.round(item.progress)}%`
    );
</script>

{#if item.status !== 'ready'}
    <div
        {...rest}
        data-ui="attachment-status"
        data-state={item.status}
        class={cn(
            className,
            (item.status === 'complete' ||
                (item.variant === 'tuck' && item.status === 'uploading')) &&
                'sr-only',
            'min-w-0 truncate text-[length:var(--font-size-label)] leading-tight tabular-nums text-foreground-muted data-[state=error]:text-error',
            item.variant === 'tuck'
                ? 'max-w-48 self-start ps-3.5 pt-8 [grid-area:1/2] in-[[data-ui=attachment][data-state=dragging]]:hidden'
                : '[grid-area:2/1]'
        )}
    >
        {#if item.status === 'uploading'}
            <span
                role="progressbar"
                aria-label={`Upload progress for ${item.file.name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={item.progress}
            >
                {percent}
            </span>
        {:else if item.status === 'complete'}
            <span role="status">Uploaded</span>
        {:else}
            <span role="alert" title={message}>{message}</span>
        {/if}
    </div>
{/if}
