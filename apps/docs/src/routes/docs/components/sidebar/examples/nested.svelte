<script lang="ts">
    import BellIcon from '@hugeicons/core-free-icons/BellIcon';
    import Clock01Icon from '@hugeicons/core-free-icons/Clock01Icon';
    import InboxIcon from '@hugeicons/core-free-icons/InboxIcon';
    import UserRoundIcon from '@hugeicons/core-free-icons/UserRoundIcon';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
</script>

<Sidebar.Root collapsible="none" class="h-72 rounded-[var(--radius-xl)] border border-border">
    <Sidebar.Panel>
        <Sidebar.Content>
            <Sidebar.Group>
                <Sidebar.GroupContent>
                    <Sidebar.Menu>
                        <Sidebar.Item>
                            <Sidebar.ItemButton href="#open" active>
                                <Icon icon={InboxIcon} aria-hidden="true" />
                                <Sidebar.ItemLabel>Open</Sidebar.ItemLabel>
                            </Sidebar.ItemButton>
                            <Sidebar.ItemBadge>3</Sidebar.ItemBadge>
                            <Sidebar.Menu>
                                <Sidebar.Item>
                                    <Sidebar.ItemButton href="#assigned">
                                        <Icon icon={UserRoundIcon} aria-hidden="true" />
                                        <Sidebar.ItemLabel>Assigned to me</Sidebar.ItemLabel>
                                    </Sidebar.ItemButton>
                                    <Sidebar.ItemBadge>1</Sidebar.ItemBadge>
                                </Sidebar.Item>
                                <Sidebar.Item>
                                    <Sidebar.ItemButton href="#subscribed">
                                        <Icon icon={BellIcon} aria-hidden="true" />
                                        <Sidebar.ItemLabel>Subscribed</Sidebar.ItemLabel>
                                    </Sidebar.ItemButton>
                                    <Sidebar.ItemBadge>2</Sidebar.ItemBadge>
                                </Sidebar.Item>
                            </Sidebar.Menu>
                        </Sidebar.Item>
                        <Sidebar.Item>
                            <Sidebar.ItemButton href="#later">
                                <Icon icon={Clock01Icon} aria-hidden="true" />
                                <Sidebar.ItemLabel>Later</Sidebar.ItemLabel>
                            </Sidebar.ItemButton>
                        </Sidebar.Item>
                    </Sidebar.Menu>
                </Sidebar.GroupContent>
            </Sidebar.Group>
        </Sidebar.Content>
    </Sidebar.Panel>
    <Sidebar.Inset>
        <p class="p-5 text-foreground-muted">
            A menu inside an item becomes its indented sub-list.
        </p>
    </Sidebar.Inset>
</Sidebar.Root>
