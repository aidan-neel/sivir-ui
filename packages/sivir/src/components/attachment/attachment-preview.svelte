<script lang="ts">
    import FileIcon from '@lucide/svelte/icons/file';
    import FileArchive from '@lucide/svelte/icons/file-archive';
    import FileCode from '@lucide/svelte/icons/file-code';
    import FileImage from '@lucide/svelte/icons/file-image';
    import FileMusic from '@lucide/svelte/icons/file-music';
    import FilePlay from '@lucide/svelte/icons/file-play';
    import FileSpreadsheet from '@lucide/svelte/icons/file-spreadsheet';
    import FileText from '@lucide/svelte/icons/file-text';
    import { Spinner } from '@sivir-ui/svelte/components/spinner';
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentPreviewProps } from '.';
    import { getAttachmentItemContext } from './context.svelte';
    import { type FileExcerpt, fileKind, readExcerpt } from './format';

    let { children, class: className, ...rest }: AttachmentPreviewProps = $props();

    const item = getAttachmentItemContext();
    const icons = {
        image: FileImage,
        video: FilePlay,
        audio: FileMusic,
        archive: FileArchive,
        code: FileCode,
        sheet: FileSpreadsheet,
        text: FileText,
        other: FileIcon
    };

    let loaded = $state(false);
    let excerpt = $state.raw<FileExcerpt>();

    const kind = $derived(fileKind(item.file));
    const Icon = $derived(icons[kind]);
    const washed = $derived.by(() => {
        if (item.status === 'error') {
            return 100;
        }

        return item.status === 'uploading' ? 100 - (item.progress ?? 0) : 0;
    });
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

    $effect(() => {
        let active = true;

        excerpt = undefined;
        readExcerpt(item.file).then(
            (next) => {
                if (active) {
                    excerpt = next;
                }
            },
            () => undefined
        );

        return () => {
            active = false;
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
        'relative grid place-items-center overflow-hidden text-foreground-muted [grid-area:1/1] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:ring-1 after:ring-inset after:ring-[color-mix(in_srgb,var(--color-foreground)_12%,transparent)]',
        excerpt || kind === 'image'
            ? 'bg-card dark:bg-foreground dark:text-background/75'
            : 'bg-secondary',
        item.variant === 'tuck'
            ? 'h-35 w-32 rotate-[var(--attachment-tilt,0deg)] rounded-[var(--radius-lg)] shadow-[var(--elevation-1)] transition-[rotate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none'
            : 'aspect-square w-full rounded-[var(--radius-md)] in-data-[ui=message]:size-30 in-data-[ui=message]:rounded-[var(--radius-lg)] in-data-[ui=message]:data-[kind=image]:w-54'
    )}
>
    {#if children}
        {@render children()}
    {:else if excerpt?.kind === 'text'}
        <div
            aria-hidden="true"
            class="absolute inset-0 overflow-hidden p-2 font-mono text-[length:calc(var(--font-size-badge)*0.54)] leading-normal whitespace-pre"
        >
            {excerpt.text}
        </div>
    {:else if excerpt?.kind === 'table'}
        <table
            aria-hidden="true"
            role="presentation"
            class="absolute start-2 top-2 border-separate border-spacing-0 text-start text-[length:calc(var(--font-size-badge)*0.58)] leading-relaxed whitespace-nowrap tabular-nums [&_td]:pe-2 [&_tr:first-child]:font-heading"
        >
            <tbody>
                {#each excerpt.rows as row, index (index)}
                    <tr>
                        {#each row as cell, column (column)}
                            <td>{cell}</td>
                        {/each}
                    </tr>
                {/each}
            </tbody>
        </table>
    {:else}
        <Icon
            size={22}
            strokeWidth={1.75}
            aria-hidden="true"
            class={cn(
                loaded && 'opacity-0',
                'transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none'
            )}
        />
        {#if kind === 'image'}
            <img
                {@attach preview}
                alt=""
                draggable="false"
                decoding="async"
                data-loaded={loaded || undefined}
                class="absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none data-loaded:opacity-100"
            />
        {/if}
    {/if}
    {#if item.variant === 'tuck'}
        {#if item.status === 'error'}
            <span
                class="absolute inset-0 bg-[color-mix(in_srgb,var(--color-error)_16%,var(--color-card))]"
            ></span>
        {/if}
    {:else}
        <span
            data-ui="attachment-wash"
            style:height="{washed}%"
            class="absolute inset-x-0 top-0 bg-secondary/75 transition-[height] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] motion-reduce:transition-none"
        ></span>
    {/if}
    {#if item.status === 'uploading' && item.progress === undefined}
        <Spinner size={16} aria-hidden="true" class="absolute text-foreground-muted" />
    {/if}
</div>
