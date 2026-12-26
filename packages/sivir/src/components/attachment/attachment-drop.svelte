<script lang="ts">
    import CircleAlert from '@lucide/svelte/icons/circle-alert';
    import Plus from '@lucide/svelte/icons/plus';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentDropProps } from '.';
    import { findAttachmentListContext, getAttachmentContext } from './context.svelte';

    let { class: className, ...rest }: AttachmentDropProps = $props();

    const root = getAttachmentContext();
    const list = findAttachmentListContext();
    const variant = $derived(list?.variant ?? root.variant);
    const rejection = $derived(root.drag?.rejection);
    const label = $derived.by(() => {
        const count = root.drag?.count ?? 0;

        if (rejection !== undefined) {
            return rejection;
        }
        if (count === 0) {
            return 'Drop files';
        }

        return count === 1 ? 'Drop 1 file' : `Drop ${count} files`;
    });
    const Icon = $derived(rejection === undefined ? Plus : CircleAlert);
</script>

<div
    {...rest}
    data-ui="attachment-drop"
    data-variant={variant}
    data-state={rejection === undefined ? 'valid' : 'invalid'}
    class={cn(
        className,
        'flex whitespace-nowrap text-[length:var(--font-size-label)] leading-tight text-primary data-[state=invalid]:text-error',
        variant === 'tuck' ? 'w-max' : 'flex-col gap-1.5'
    )}
>
    <span
        class={cn(
            'grid shrink-0 bg-[color-mix(in_srgb,currentColor_14%,var(--color-card))]',
            variant === 'tuck'
                ? 'h-35 w-32 rotate-[var(--attachment-tilt,0deg)] justify-center rounded-[var(--radius-lg)] pt-4'
                : 'size-24 place-items-center rounded-[var(--radius-md)]'
        )}
    >
        <Icon size={20} strokeWidth={2} aria-hidden="true" />
    </span>
    {#if variant === 'tiles' || rejection !== undefined}
        <span class={variant === 'tuck' ? 'ps-3.5 pt-8' : undefined}>{label}</span>
    {/if}
</div>
