<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import Folder from '@lucide/svelte/icons/folder';
    import Plus from '@lucide/svelte/icons/plus';
    import Upload from '@lucide/svelte/icons/upload';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
</script>

<DropdownMenu.Root placement="top-start">
    <DropdownMenu.Trigger variant="secondary" size="icon" aria-label="Add">
        <Plus aria-hidden="true" />
    </DropdownMenu.Trigger>
    <DropdownMenu.Content class="min-w-44">
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><FileText size={13} /> Document</span>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Folder size={13} /> Folder</span>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
            <span class="flex items-center gap-2"><Upload size={13} /> Upload files</span>
        </DropdownMenu.Item>
    </DropdownMenu.Content>
</DropdownMenu.Root>
