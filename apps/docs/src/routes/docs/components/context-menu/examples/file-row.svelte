<script lang="ts">
    import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
    import FolderOpenIcon from '@hugeicons/core-free-icons/FolderOpenIcon';
    import PencilIcon from '@hugeicons/core-free-icons/PencilIcon';
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center justify-center">
    <ContextMenu.Root>
        <ContextMenu.Trigger>
            <div
                class="flex h-20 w-56 items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border bg-secondary/30 text-sm text-foreground-muted"
            >
                Right-click a file
            </div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2"
                    ><Icon icon={FolderOpenIcon} size={14} />
                    Open</span
                >
            </ContextMenu.Item>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2"
                    ><Icon icon={PencilIcon} size={14} />
                    Rename</span
                >
            </ContextMenu.Item>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2 text-[var(--color-error)]">
                    <Icon icon={Delete02Icon} size={14} />
                    Delete
                </span>
            </ContextMenu.Item>
        </ContextMenu.Content>
    </ContextMenu.Root>
</div>
