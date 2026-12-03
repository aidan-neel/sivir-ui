<script lang="ts">
    import ChartLineIcon from '@hugeicons/core-free-icons/ChartLineIcon';
    import FolderKanbanIcon from '@hugeicons/core-free-icons/FolderKanbanIcon';
    import Home01Icon from '@hugeicons/core-free-icons/Home01Icon';
    import InboxIcon from '@hugeicons/core-free-icons/InboxIcon';
    import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
    import { Icon, type IconData } from '@sivir-ui/svelte/components/icon';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';

    type RailItem = {
        label: string;
        icon: IconData;
        count?: number;
    };

    const items: RailItem[] = [
        { label: 'Home', icon: Home01Icon },
        { label: 'Inbox', icon: InboxIcon, count: 12 },
        { label: 'Projects', icon: FolderKanbanIcon },
        { label: 'Analytics', icon: ChartLineIcon }
    ];
    let open = $state(false);
    let active = $state('Home');
</script>

<Sidebar.Root
    bind:open
    collapsible="icon"
    variant="inset"
    class="h-96 rounded-[var(--radius-xl)] border border-border"
>
    <Sidebar.Panel>
        <Sidebar.Content>
            <Sidebar.Group>
                <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
                <Sidebar.GroupContent>
                    <Sidebar.Menu>
                        {#each items as item (item.label)}
                            <Sidebar.Item>
                                <Sidebar.ItemButton
                                    active={active === item.label}
                                    tooltip={item.label}
                                    onclick={() => (active = item.label)}
                                >
                                    <Icon icon={item.icon} aria-hidden="true" />
                                    <Sidebar.ItemLabel>{item.label}</Sidebar.ItemLabel>
                                </Sidebar.ItemButton>
                                {#if item.count}
                                    <Sidebar.ItemBadge>{item.count}</Sidebar.ItemBadge>
                                {/if}
                            </Sidebar.Item>
                        {/each}
                    </Sidebar.Menu>
                </Sidebar.GroupContent>
            </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
            <Sidebar.Menu>
                <Sidebar.Item>
                    <Sidebar.ItemButton tooltip="Settings">
                        <Icon icon={Settings01Icon} aria-hidden="true" />
                        <Sidebar.ItemLabel>Settings</Sidebar.ItemLabel>
                    </Sidebar.ItemButton>
                </Sidebar.Item>
            </Sidebar.Menu>
        </Sidebar.Footer>
    </Sidebar.Panel>
    <Sidebar.Inset>
        <header class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
            <Sidebar.Trigger />
            <span class="[font-weight:var(--font-weight-header)]">{active}</span>
        </header>
    </Sidebar.Inset>
</Sidebar.Root>
