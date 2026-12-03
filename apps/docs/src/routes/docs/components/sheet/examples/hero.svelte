<script lang="ts">
    import AlertCircleIcon from '@hugeicons/core-free-icons/AlertCircleIcon';
    import CircleCheckIcon from '@hugeicons/core-free-icons/CircleCheckIcon';
    import CircleDotIcon from '@hugeicons/core-free-icons/CircleDotIcon';
    import CircleIcon from '@hugeicons/core-free-icons/CircleIcon';
    import MinusIcon from '@hugeicons/core-free-icons/MinusIcon';
    import SignalFull02Icon from '@hugeicons/core-free-icons/SignalFull02Icon';
    import SignalLow02Icon from '@hugeicons/core-free-icons/SignalLow02Icon';
    import SignalMedium02Icon from '@hugeicons/core-free-icons/SignalMedium02Icon';
    import SquarePenIcon from '@hugeicons/core-free-icons/SquarePenIcon';
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import { Input } from '@sivir-ui/svelte/components/input';
    import { Label } from '@sivir-ui/svelte/components/label';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Sheet from '@sivir-ui/svelte/components/sheet';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import { Textarea } from '@sivir-ui/svelte/components/textarea';

    let {
        side = 'right',
        allowClickOutside = true
    }: {
        side?: 'left' | 'right';
        allowClickOutside?: boolean;
    } = $props();

    let open = $state(false);
    let title = $state('');
    let description = $state('');
    let status = $state('todo');
    let priority = $state('none');
    let assignee = $state('unassigned');

    const statuses = [
        { value: 'todo', label: 'Todo', icon: CircleIcon },
        { value: 'in-progress', label: 'In progress', icon: CircleDotIcon },
        { value: 'done', label: 'Done', icon: CircleCheckIcon }
    ];

    const priorities = [
        { value: 'none', label: 'No priority', icon: MinusIcon },
        { value: 'urgent', label: 'Urgent', icon: AlertCircleIcon },
        { value: 'high', label: 'High', icon: SignalFull02Icon },
        { value: 'medium', label: 'Medium', icon: SignalMedium02Icon },
        { value: 'low', label: 'Low', icon: SignalLow02Icon }
    ];

    const assignees = [
        { value: 'unassigned', label: 'Unassigned', initials: '?' },
        { value: 'an', label: 'Aidan N.', initials: 'AN' },
        { value: 'sk', label: 'Sam K.', initials: 'SK' }
    ];

    const statusMeta = $derived(statuses.find((item) => item.value === status));
    const priorityMeta = $derived(priorities.find((item) => item.value === priority));
    const assigneeMeta = $derived(assignees.find((item) => item.value === assignee));
    const canCreate = $derived(title.trim().length > 0);

    function reset() {
        title = '';
        description = '';
        status = 'todo';
        priority = 'none';
        assignee = 'unassigned';
    }

    function close() {
        reset();
        open = false;
    }

    function createIssue() {
        if (canCreate) {
            close();
        }
    }
</script>

<Sheet.Root bind:open>
    <Sheet.Trigger>
        <Icon icon={SquarePenIcon} size={14} />
        New issue
    </Sheet.Trigger>
    <Sheet.Content {side} {allowClickOutside}>
        <Sheet.Header>
            <Sheet.Title>New issue</Sheet.Title>
            <Sheet.Description>Create a new issue in Engineering.</Sheet.Description>
        </Sheet.Header>

        <div class="flex flex-col gap-4">
            <Input bind:value={title} label="Title" placeholder="Issue title" />
            <Textarea
                bind:value={description}
                label="Description"
                placeholder="Add a description…"
                class="min-h-28"
            />

            <div class="grid grid-cols-2 gap-3">
                <div class="flex min-w-0 flex-col gap-1.5">
                    <Label>Status</Label>
                    <Select.Root bind:value={status}>
                        <Select.Trigger class="w-full" variant="outline" size="md">
                            <span class="flex min-w-0 items-center gap-2">
                                {#if statusMeta}
                                    <Icon
                                        icon={statusMeta.icon}
                                        size={14}
                                        class="shrink-0 text-foreground-muted"
                                    />
                                {/if}
                                {statusMeta?.label}
                            </span>
                        </Select.Trigger>
                        <Select.Content>
                            {#each statuses as item (item.value)}
                                <Select.Item value={item.value} label={item.label}>
                                    <span class="flex items-center gap-2">
                                        <Icon
                                            icon={item.icon}
                                            size={14}
                                            class="text-foreground-muted"
                                        />
                                        {item.label}
                                    </span>
                                </Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>

                <div class="flex min-w-0 flex-col gap-1.5">
                    <Label>Priority</Label>
                    <Select.Root bind:value={priority}>
                        <Select.Trigger class="w-full" variant="outline" size="md">
                            <span class="flex min-w-0 items-center gap-2">
                                {#if priorityMeta}
                                    <Icon
                                        icon={priorityMeta.icon}
                                        size={14}
                                        class="shrink-0 text-foreground-muted"
                                    />
                                {/if}
                                {priorityMeta?.label}
                            </span>
                        </Select.Trigger>
                        <Select.Content>
                            {#each priorities as item (item.value)}
                                <Select.Item value={item.value} label={item.label}>
                                    <span class="flex items-center gap-2">
                                        <Icon
                                            icon={item.icon}
                                            size={14}
                                            class="text-foreground-muted"
                                        />
                                        {item.label}
                                    </span>
                                </Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>
            </div>

            <div class="flex flex-col gap-1.5">
                <Label>Assignee</Label>
                <Select.Root bind:value={assignee}>
                    <Select.Trigger class="w-full" variant="outline" size="md">
                        <span class="flex min-w-0 items-center gap-2">
                            {#if assigneeMeta}
                                <Avatar.Root size="sm" class="size-5 shrink-0 text-[10px]">
                                    <Avatar.Fallback>{assigneeMeta.initials}</Avatar.Fallback>
                                </Avatar.Root>
                            {/if}
                            {assigneeMeta?.label}
                        </span>
                    </Select.Trigger>
                    <Select.Content>
                        {#each assignees as person (person.value)}
                            <Select.Item value={person.value} label={person.label}>
                                <span class="flex items-center gap-2">
                                    <Avatar.Root size="sm" class="size-5 text-[10px]">
                                        <Avatar.Fallback>{person.initials}</Avatar.Fallback>
                                    </Avatar.Root>
                                    {person.label}
                                </span>
                            </Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </div>
        </div>

        <Sheet.Footer>
            <Sheet.Close onclick={close}>
                Cancel
                <Shortcut shortcut="esc" />
            </Sheet.Close>
            <Button onclick={createIssue}>
                Create issue
                <Shortcut shortcut="enter" />
            </Button>
        </Sheet.Footer>
    </Sheet.Content>
</Sheet.Root>
