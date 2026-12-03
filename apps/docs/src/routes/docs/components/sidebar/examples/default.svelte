<script lang="ts">
    import ChartLineIcon from '@hugeicons/core-free-icons/ChartLineIcon';
    import FolderKanbanIcon from '@hugeicons/core-free-icons/FolderKanbanIcon';
    import Home01Icon from '@hugeicons/core-free-icons/Home01Icon';
    import Settings01Icon from '@hugeicons/core-free-icons/Settings01Icon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';

    const items = [
        { label: 'Overview', icon: Home01Icon },
        { label: 'Projects', icon: FolderKanbanIcon },
        { label: 'Analytics', icon: ChartLineIcon },
        { label: 'Settings', icon: Settings01Icon }
    ];
    let active = $state('Overview');
</script>

<Sidebar.Root class="h-96 rounded-[var(--radius-xl)] border border-border">
    <Sidebar.Panel>
        <Sidebar.Header>
            <span class="px-2 pt-1 [font-weight:var(--font-weight-header)]">Acme</span>
        </Sidebar.Header>
        <Sidebar.Content>
            <Sidebar.Group>
                <Sidebar.GroupContent>
                    <Sidebar.Menu>
                        {#each items as item (item.label)}
                            <Sidebar.Item>
                                <Sidebar.ItemButton
                                    active={active === item.label}
                                    onclick={() => (active = item.label)}
                                >
                                    <Icon icon={item.icon} aria-hidden="true" />
                                    <Sidebar.ItemLabel>{item.label}</Sidebar.ItemLabel>
                                </Sidebar.ItemButton>
                            </Sidebar.Item>
                        {/each}
                    </Sidebar.Menu>
                </Sidebar.GroupContent>
            </Sidebar.Group>
        </Sidebar.Content>
    </Sidebar.Panel>
    <Sidebar.Inset>
        <header class="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
            <Sidebar.Trigger />
            <span class="[font-weight:var(--font-weight-header)]">{active}</span>
        </header>
    </Sidebar.Inset>
</Sidebar.Root>
