<script lang="ts">
    import FileArchiveIcon from '@hugeicons/core-free-icons/FileArchiveIcon';
    import FileCodeIcon from '@hugeicons/core-free-icons/FileCodeIcon';
    import FileEmpty02Icon from '@hugeicons/core-free-icons/FileEmpty02Icon';
    import FileImageIcon from '@hugeicons/core-free-icons/FileImageIcon';
    import FileMusicIcon from '@hugeicons/core-free-icons/FileMusicIcon';
    import FilePlayIcon from '@hugeicons/core-free-icons/FilePlayIcon';
    import FileSpreadsheetIcon from '@hugeicons/core-free-icons/FileSpreadsheetIcon';
    import FileTextIcon from '@hugeicons/core-free-icons/FileTextIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentPreviewProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';
    import { fileKind } from './format';

    let { class: className, ...rest }: AttachmentPreviewProps = $props();

    const item = getAttachmentItemContext();
    const icons = {
        image: FileImageIcon,
        video: FilePlayIcon,
        audio: FileMusicIcon,
        archive: FileArchiveIcon,
        code: FileCodeIcon,
        sheet: FileSpreadsheetIcon,
        text: FileTextIcon,
        other: FileEmpty02Icon
    };

    let loaded = $state(false);

    const kind = $derived(fileKind(item.file));
    const glyph = $derived(icons[kind]);
    const preview = $derived.by(() => {
        const previewFile = item.file;

        return (node: HTMLImageElement) => {
            const url = URL.createObjectURL(previewFile);
            let active = true;

            function reveal() {
                if (active) {
                    loaded = true;
                }
            }

            loaded = false;
            node.src = url;

            if (typeof node.decode === 'function') {
                node.decode().then(reveal, () => undefined);
            } else {
                node.addEventListener('load', reveal, {
                    once: true
                });
            }

            return () => {
                active = false;
                URL.revokeObjectURL(url);
            };
        };
    });
</script>

<div
    {...rest}
    data-ui="attachment-preview"
    data-kind={kind}
    data-state={item.status}
    class={cn(
        className,
        'relative col-start-1 row-span-2 row-start-1 me-2.5 grid size-10 shrink-0 place-items-center overflow-hidden rounded-[var(--radius-sm)] bg-secondary text-foreground-muted after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-[color-mix(in_srgb,var(--color-foreground)_8%,transparent)] in-data-[ui=composer-form]:size-5 in-data-[ui=composer-form]:me-0 in-data-[ui=composer-form]:bg-card in-data-[ui=composer-form]:[&>svg]:size-3'
    )}
>
    <Icon
        icon={glyph}
        size={17}
        aria-hidden="true"
        class={cn(
            'transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none',
            loaded && 'opacity-0'
        )}
    />
    {#if kind === 'image'}
        <img
            {@attach preview}
            alt=""
            draggable="false"
            decoding="async"
            data-loaded={loaded || undefined}
            class={cn(
                'absolute inset-0 size-full object-cover opacity-0 transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none',
                item.status === 'uploading' ? 'data-loaded:opacity-60' : 'data-loaded:opacity-100'
            )}
        />
    {/if}
</div>
