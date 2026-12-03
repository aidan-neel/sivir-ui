<script lang="ts">
    import ArchiveIcon from '@hugeicons/core-free-icons/ArchiveIcon';
    import EllipsisIcon from '@hugeicons/core-free-icons/EllipsisIcon';
    import FilePenIcon from '@hugeicons/core-free-icons/FilePenIcon';
    import InboxIcon from '@hugeicons/core-free-icons/InboxIcon';
    import SendIcon from '@hugeicons/core-free-icons/SendIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';

    const folders = [
        { label: 'Inbox', icon: InboxIcon, count: 12 },
        { label: 'Drafts', icon: FilePenIcon, count: 2 },
        { label: 'Sent', icon: SendIcon, count: 0 },
        { label: 'Archive', icon: ArchiveIcon, count: 0 }
    ];
    let active = $state('Inbox');
</script>

<Sidebar.Root collapsible="none" class="h-80 rounded-[var(--radius-xl)] border border-border">
    <Sidebar.Panel>
        <Sidebar.Content>
            <Sidebar.Group>
                <Sidebar.GroupLabel>Mail</Sidebar.GroupLabel>
                <Sidebar.GroupContent>
                    <Sidebar.Menu>
                        {#each folders as folder (folder.label)}
                            <Sidebar.Item>
                                <Sidebar.ItemButton
                                    active={active === folder.label}
                                    onclick={() => (active = folder.label)}
                                >
                                    <Icon icon={folder.icon} aria-hidden="true" />
                                    <Sidebar.ItemLabel>{folder.label}</Sidebar.ItemLabel>
                                </Sidebar.ItemButton>
                                {#if folder.count > 0}
                                    <Sidebar.ItemBadge>{folder.count}</Sidebar.ItemBadge>
                                {/if}
                                <Sidebar.ItemAction aria-label={`${folder.label} options`}>
                                    <Icon icon={EllipsisIcon} aria-hidden="true" />
                                </Sidebar.ItemAction>
                            </Sidebar.Item>
                        {/each}
                    </Sidebar.Menu>
                </Sidebar.GroupContent>
            </Sidebar.Group>
        </Sidebar.Content>
    </Sidebar.Panel>
    <Sidebar.Inset>
        <p class="p-5 text-foreground-muted">Hover a folder to reveal its options.</p>
    </Sidebar.Inset>
</Sidebar.Root>
