<script lang="ts">
    import CircleDotIcon from '@hugeicons/core-free-icons/CircleDotIcon';
    import FolderPlusIcon from '@hugeicons/core-free-icons/FolderPlusIcon';
    import InboxIcon from '@hugeicons/core-free-icons/InboxIcon';
    import MapIcon from '@hugeicons/core-free-icons/MapIcon';
    import MoonIcon from '@hugeicons/core-free-icons/MoonIcon';
    import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
    import SquarePenIcon from '@hugeicons/core-free-icons/SquarePenIcon';
    import UsersIcon from '@hugeicons/core-free-icons/UsersIcon';
    import * as Command from '@sivir-ui/svelte/components/command';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
</script>

<div class="flex w-full items-center justify-center">
    <Command.Root>
        <Command.Trigger
            variant="outline"
            class="w-[16rem] max-w-full justify-between gap-2 px-3 py-2 text-muted-foreground"
        >
            <div class="flex min-w-0 items-center gap-2">
                <Icon icon={Search01Icon} size={16} />
                <span class="truncate">Search or jump to…</span>
            </div>
            <Shortcut shortcut="cmd+K" class="shrink-0" />
        </Command.Trigger>
        <Command.Content>
            <Command.Search placeholder="Type a command or search…" />
            <Command.Results>
                <Command.Group heading="Jump to">
                    <Command.Item name="Inbox">
                        <Icon icon={InboxIcon} size={16} />
                        Inbox
                    </Command.Item>
                    <Command.Item name="My Issues">
                        <Icon icon={CircleDotIcon} size={16} />
                        My Issues
                    </Command.Item>
                    <Command.Item name="Roadmap">
                        <Icon icon={MapIcon} size={16} />
                        Roadmap
                    </Command.Item>
                </Command.Group>
                <Command.Group heading="Create">
                    <Command.Item name="New issue">
                        <Icon icon={SquarePenIcon} size={16} />
                        <span class="flex-1">New issue</span>
                        <Shortcut shortcut="C" />
                    </Command.Item>
                    <Command.Item name="New project">
                        <Icon icon={FolderPlusIcon} size={16} />
                        New project
                    </Command.Item>
                </Command.Group>
                <Command.Group heading="Settings">
                    <Command.Item name="Switch team">
                        <Icon icon={UsersIcon} size={16} />
                        Switch team
                    </Command.Item>
                    <Command.Item name="Theme">
                        <Icon icon={MoonIcon} size={16} />
                        Theme
                    </Command.Item>
                </Command.Group>
            </Command.Results>
            <Command.Footer class="max-sm:hidden">
                <span class="flex items-center gap-1.5">
                    <Shortcut shortcut="up" />
                    <Shortcut shortcut="down" />
                    navigate
                </span>
                <span class="flex items-center gap-1.5">
                    <Shortcut shortcut="enter" />
                    open
                </span>
                <span class="ml-auto flex items-center gap-1.5">
                    <Shortcut shortcut="esc" />
                    close
                </span>
            </Command.Footer>
        </Command.Content>
    </Command.Root>
</div>
