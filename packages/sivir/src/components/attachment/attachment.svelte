<script lang="ts">
    import { cn } from '@sivir-ui/svelte/utils';
    import type { AttachmentProps, AttachmentRejection } from '.';
    import { type AttachmentDrag, setAttachmentContext } from './context.svelte';
    import { formatBytes } from './format';

    let {
        files = $bindable([]),
        variant = 'tiles',
        accept,
        multiple = true,
        maxFiles,
        maxSize,
        disabled = false,
        addOnPaste = true,
        onReject,
        children,
        class: className,
        ondragenter,
        ondragover,
        ondragleave,
        ondrop,
        onpaste,
        ...rest
    }: AttachmentProps = $props();

    let input: HTMLInputElement | undefined;
    let dragDepth = 0;
    let drag = $state.raw<AttachmentDrag>();
    let announcement = $state('');

    const limit = $derived(Math.max(0, Math.min(multiple ? Infinity : 1, maxFiles ?? Infinity)));
    const rules = $derived(
        accept
            ?.split(',')
            .map((rule) => rule.trim().toLowerCase())
            .filter(Boolean) ?? []
    );

    function fileKey(file: File) {
        return `${file.name}\u0000${file.size}\u0000${file.lastModified}`;
    }

    function limitReason() {
        return `Only ${limit} ${limit === 1 ? 'attachment is' : 'attachments are'} allowed.`;
    }

    function typeReason() {
        return `This file type is not accepted${accept ? ` (${accept})` : ''}.`;
    }

    function matchesType(rule: string, type: string) {
        if (rule.endsWith('/*')) {
            return type.startsWith(rule.slice(0, -1));
        }

        return type === rule;
    }

    function acceptsFile(file: File) {
        if (!rules.length) {
            return true;
        }

        const name = file.name.toLowerCase();
        const type = file.type.toLowerCase();

        return rules.some((rule) => {
            if (rule.startsWith('.')) {
                return name.endsWith(rule);
            }

            return matchesType(rule, type);
        });
    }

    function describeCount(count: number, fallback: string) {
        return count === 1 ? fallback : `${count} files`;
    }

    function addFiles(incoming: Iterable<File>) {
        if (disabled) {
            return;
        }

        const accepted: File[] = [];
        const rejections: AttachmentRejection[] = [];
        const keys = new Set(files.map(fileKey));

        for (const file of incoming) {
            const key = fileKey(file);
            if (keys.has(key)) {
                rejections.push({
                    file,
                    code: 'duplicate-file',
                    reason: 'A file with the same name, size, and modified date is already attached.'
                });
                continue;
            }
            if (!acceptsFile(file)) {
                rejections.push({
                    file,
                    code: 'file-invalid-type',
                    reason: typeReason()
                });
                continue;
            }
            if (maxSize !== undefined && file.size > maxSize) {
                rejections.push({
                    file,
                    code: 'file-too-large',
                    reason: `This file is larger than the ${formatBytes(maxSize)} limit.`
                });
                continue;
            }
            if (files.length + accepted.length >= limit) {
                rejections.push({
                    file,
                    code: 'too-many-files',
                    reason: limitReason()
                });
                continue;
            }

            keys.add(key);
            accepted.push(file);
        }

        const messages: string[] = [];

        if (accepted.length) {
            files = [...files, ...accepted];
            messages.push(`${describeCount(accepted.length, accepted[0].name)} attached.`);
        }
        if (rejections.length) {
            const [first] = rejections;
            messages.push(
                rejections.length === 1
                    ? `${first.file.name} not attached. ${first.reason}`
                    : `${rejections.length} files not attached.`
            );
            onReject?.(rejections);
        }

        announcement = messages.join(' ');
    }

    function hasDraggedFiles(event: DragEvent) {
        return Array.from(event.dataTransfer?.types ?? []).includes('Files');
    }

    function previewRejection(transfer: DataTransfer | null) {
        if (files.length >= limit) {
            return limitReason();
        }
        if (!transfer || !rules.length || rules.some((rule) => rule.startsWith('.'))) {
            return undefined;
        }

        const types = Array.from(transfer.items)
            .filter((item) => item.kind === 'file')
            .map((item) => item.type.toLowerCase());
        const known = types.length > 0 && types.every(Boolean);
        const matched = types.some((type) => {
            return rules.some((rule) => matchesType(rule, type));
        });

        return known && !matched ? typeReason() : undefined;
    }

    function startDrag(transfer: DataTransfer | null) {
        const items = Array.from(transfer?.items ?? []).filter((item) => {
            return item.kind === 'file';
        });

        drag = {
            count: items.length,
            rejection: previewRejection(transfer)
        };
    }

    function endDrag() {
        dragDepth = 0;
        drag = undefined;
    }

    setAttachmentContext({
        get files() {
            return files;
        },
        set files(next: File[]) {
            files = next;
        },
        get disabled() {
            return disabled;
        },
        get variant() {
            return variant;
        },
        get drag() {
            return drag;
        },
        open() {
            if (!disabled) {
                input?.click();
            }
        },
        remove(file: File) {
            if (disabled || !files.includes(file)) {
                return;
            }

            files = files.filter((candidate) => candidate !== file);
            announcement = `${file.name} removed.`;
        }
    });
</script>

<div
    {...rest}
    data-ui="attachment"
    data-variant={variant}
    data-state={drag ? 'dragging' : 'idle'}
    data-disabled={disabled || undefined}
    data-invalid={drag?.rejection !== undefined || undefined}
    ondragenter={(event) => {
        ondragenter?.(event);
        if (event.defaultPrevented || !hasDraggedFiles(event)) {
            return;
        }
        event.preventDefault();
        if (disabled) {
            return;
        }
        if (!drag) {
            startDrag(event.dataTransfer);
        }
        dragDepth += 1;
    }}
    ondragover={(event) => {
        ondragover?.(event);
        if (event.defaultPrevented || !hasDraggedFiles(event)) {
            return;
        }
        event.preventDefault();
        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = disabled ? 'none' : 'copy';
        }
    }}
    ondragleave={(event) => {
        ondragleave?.(event);
        if (disabled || !drag) {
            return;
        }
        dragDepth = Math.max(0, dragDepth - 1);
        const next = event.relatedTarget;
        const inside = next instanceof Node ? event.currentTarget.contains(next) : dragDepth > 0;
        if (!inside) {
            endDrag();
        }
    }}
    ondrop={(event) => {
        ondrop?.(event);
        const hasFiles = hasDraggedFiles(event);
        const handled = event.defaultPrevented;
        event.preventDefault();
        endDrag();
        if (!handled && hasFiles && !disabled && event.dataTransfer) {
            addFiles(event.dataTransfer.files);
        }
    }}
    onpaste={(event) => {
        onpaste?.(event);
        const pasted = event.clipboardData?.files;
        if (event.defaultPrevented || !addOnPaste || disabled || !pasted?.length) {
            return;
        }
        event.preventDefault();
        addFiles(pasted);
    }}
    class={cn(className, 'relative min-w-0')}
>
    <input
        bind:this={input}
        class="hidden"
        type="file"
        tabindex={-1}
        {accept}
        {multiple}
        {disabled}
        onchange={(event) => {
            if (event.currentTarget.files) {
                addFiles(event.currentTarget.files);
            }
            event.currentTarget.value = '';
        }}
    />

    {@render children?.()}

    <span role="status" aria-live="polite" class="sr-only">{announcement}</span>
</div>
