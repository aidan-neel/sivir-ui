<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentNameProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';
    import { splitFileName } from './format';

    let { class: className, ...rest }: AttachmentNameProps = $props();

    const item = getAttachmentItemContext();
    const parts = $derived(splitFileName(item.file.name));
</script>

<span
    {...rest}
    data-ui="attachment-name"
    data-state={item.status}
    class={cn(
        className,
        'flex min-w-0 text-[length:var(--font-size-label)] leading-tight',
        item.variant === 'tuck'
            ? 'pointer-events-none absolute start-2 bottom-full max-w-48 pb-2 text-foreground opacity-0 transition-opacity [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none group-focus-within/attachment:opacity-100 group-hover/attachment:opacity-100'
            : 'text-foreground-muted [grid-area:2/1] group-has-data-[state=error]/attachment:sr-only group-has-data-[state=uploading]/attachment:sr-only in-data-[ui=message]:sr-only'
    )}
>
    <span class="truncate">{parts.base}</span><span class="shrink-0">{parts.extension}</span>
</span>
