<script lang="ts">
    import ArchiveIcon from '@hugeicons/core-free-icons/ArchiveIcon';
    import CopyIcon from '@hugeicons/core-free-icons/CopyIcon';
    import Download01Icon from '@hugeicons/core-free-icons/Download01Icon';
    import PenLineIcon from '@hugeicons/core-free-icons/PenLineIcon';
    import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
    import Share08Icon from '@hugeicons/core-free-icons/Share08Icon';
    import * as Command from '@sivir-ui/svelte/components/command';
    import { Icon, type IconData } from '@sivir-ui/svelte/components/icon';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';

    type Action = {
        name: string;
        icon: IconData;
        shortcut: string;
    };

    type ActionGroup = {
        heading: string;
        actions: Action[];
    };

    const groups: ActionGroup[] = [
        {
            heading: 'Project',
            actions: [
                {
                    name: 'Rename project',
                    icon: PenLineIcon,
                    shortcut: 'R'
                },
                {
                    name: 'Duplicate project',
                    icon: CopyIcon,
                    shortcut: 'D'
                }
            ]
        },
        {
            heading: 'Workspace',
            actions: [
                {
                    name: 'Share with the team',
                    icon: Share08Icon,
                    shortcut: 'S'
                },
                {
                    name: 'Download brief',
                    icon: Download01Icon,
                    shortcut: 'E'
                },
                {
                    name: 'Archive project',
                    icon: ArchiveIcon,
                    shortcut: 'A'
                }
            ]
        }
    ];

    let lastAction = $state<string>();
</script>

<div class="flex w-full max-w-xs flex-col items-center gap-3">
    <Command.Root>
        <Command.Trigger
            variant="outline"
            class="w-full justify-between gap-2 px-3 text-foreground-muted"
        >
            <span class="flex min-w-0 items-center gap-2">
                <Icon icon={Search01Icon} size={15} aria-hidden="true" />
                <span class="truncate">Search Q3 launch plan</span>
            </span>
            <Shortcut shortcut="cmd+K" class="shrink-0" />
        </Command.Trigger>
        <Command.Content>
            <Command.Search placeholder="Type a command…" />
            <Command.Results>
                {#each groups as group, index (group.heading)}
                    {#if index > 0}
                    {/if}
                    <Command.Group heading={group.heading}>
                        {#each group.actions as action (action.name)}
                            <Command.Item
                                name={action.name}
                                callback={() => {
                                    lastAction = action.name;
                                }}
                            >
                                <Icon icon={action.icon} size={16} aria-hidden="true" />
                                <span class="flex-1">{action.name}</span>
                                <Shortcut shortcut={action.shortcut} />
                            </Command.Item>
                        {/each}
                    </Command.Group>
                {/each}
            </Command.Results>
            <Command.Footer class="max-sm:hidden">
                <span class="flex items-center gap-1.5">
                    <Shortcut shortcut="up" />
                    <Shortcut shortcut="down" />
                    navigate
                </span>
                <span class="flex items-center gap-1.5">
                    <Shortcut shortcut="enter" />
                    run
                </span>
                <span class="ml-auto flex items-center gap-1.5">
                    <Shortcut shortcut="esc" />
                    close
                </span>
            </Command.Footer>
        </Command.Content>
    </Command.Root>
    <p
        aria-live="polite"
        class="m-0 min-h-[1lh] [font-size:var(--font-size-label)] text-foreground-muted"
    >
        {lastAction ? `Ran “${lastAction}”` : 'Open the palette and pick a command.'}
    </p>
</div>
