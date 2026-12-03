<script lang="ts">
    import CheckIcon from '@hugeicons/core-free-icons/CheckIcon';
    import PencilIcon from '@hugeicons/core-free-icons/PencilIcon';
    import Share08Icon from '@hugeicons/core-free-icons/Share08Icon';
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
</script>

<div class="flex items-center justify-center">
    <ContextMenu.Root>
        <ContextMenu.Trigger>
            <div
                class="flex h-20 w-56 items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-border bg-secondary/30 text-sm text-foreground-muted"
            >
                Right-click a task
            </div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2"
                    ><Icon icon={PencilIcon} size={14} />
                    Edit</span
                >
            </ContextMenu.Item>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2"
                    ><Icon icon={Share08Icon} size={14} />
                    Share</span
                >
            </ContextMenu.Item>
            <ContextMenu.Item callback={() => {}}>
                <span class="flex items-center gap-2"
                    ><Icon icon={CheckIcon} size={14} />
                    Mark complete</span
                >
            </ContextMenu.Item>
        </ContextMenu.Content>
    </ContextMenu.Root>
</div>
