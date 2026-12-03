<script lang="ts">
    import ArchiveIcon from '@hugeicons/core-free-icons/ArchiveIcon';
    import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
    import EllipsisIcon from '@hugeicons/core-free-icons/EllipsisIcon';
    import Files01Icon from '@hugeicons/core-free-icons/Files01Icon';
    import PencilIcon from '@hugeicons/core-free-icons/PencilIcon';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
</script>

<DropdownMenu.Root>
    <DropdownMenu.Trigger variant="ghost" size="icon" aria-label="Row actions">
        <Icon icon={EllipsisIcon} size={14} />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-[12rem]">
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Icon icon={PencilIcon} size={13} /> Rename</span>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={Files01Icon} size={13} />
                Duplicate</span
            >
            <Shortcut shortcut="cmd+D" />
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"
                ><Icon icon={ArchiveIcon} size={13} />
                Archive</span
            >
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2 text-[var(--color-error)]">
                <Icon icon={Delete02Icon} size={13} />
                Delete
            </span>
            <Shortcut shortcut="backspace" />
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
