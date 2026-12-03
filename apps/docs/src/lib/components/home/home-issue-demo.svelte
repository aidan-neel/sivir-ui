<script lang="ts">
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Select from '@sivir-ui/svelte/components/select';
    import { Switch } from '@sivir-ui/svelte/components/switch';

    type Option = {
        value: string;
        label: string;
    };

    const statuses: Option[] = [
        {
            value: 'backlog',
            label: 'Backlog'
        },
        {
            value: 'todo',
            label: 'Todo'
        },
        {
            value: 'in-progress',
            label: 'In progress'
        },
        {
            value: 'in-review',
            label: 'In review'
        },
        {
            value: 'done',
            label: 'Done'
        }
    ];

    const people: Option[] = [
        {
            value: 'maya',
            label: 'Maya Reyes'
        },
        {
            value: 'daniel',
            label: 'Daniel Kim'
        },
        {
            value: 'emma',
            label: 'Emma Collins'
        },
        {
            value: 'olivia',
            label: 'Olivia Bennett'
        }
    ];

    const rowClass = 'flex min-h-[var(--size-control-md)] items-center justify-between gap-4';
    const labelClass = '[font-size:var(--font-size-body)] text-foreground-muted';

    let status = $state('in-progress');
    let assignee = $state('maya');
    let notify = $state(true);

    const statusLabel = $derived(labelFor(statuses, status));
    const assigneeLabel = $derived(labelFor(people, assignee));

    function labelFor(options: Option[], value: string) {
        const match = options.find((option) => {
            return option.value === value;
        });

        return match?.label ?? value;
    }

    function initialsOf(name: string) {
        return name
            .split(' ')
            .map((part) => {
                return part.charAt(0);
            })
            .join('');
    }
</script>

<section
    aria-labelledby="home-issue-title"
    class="flex w-full max-w-sm flex-col gap-5 rounded-[var(--radius-xl)] bg-card p-5 lg:max-w-[27rem] lg:gap-6 lg:p-6 shadow-[inset_0_0_0_var(--border-size)_var(--color-border),var(--elevation-float)] transition-[translate,box-shadow] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:shadow-[inset_0_0_0_var(--border-size)_var(--color-border),var(--elevation-modal)] motion-reduce:transition-none"
>
    <div class="flex flex-col gap-1.5">
        <h3
            id="home-issue-title"
            class="m-0 [font-size:var(--font-size-header)] [font-weight:var(--font-weight-header)] text-foreground"
        >
            Checkout stalls on Safari 17
        </h3>
        <p class="m-0 [font-size:var(--font-size-body)] text-foreground-muted text-pretty">
            Tapping Pay leaves the spinner running after the card is approved.
        </p>
    </div>

    <div class="flex flex-col gap-2">
        <div class={rowClass}>
            <span class={labelClass}>Status</span>
            <Select.Root bind:value={status}>
                <Select.Trigger variant="ghost" class="w-auto gap-1.5 px-2.5" aria-label="Status">
                    {statusLabel}
                </Select.Trigger>
                <Select.Content dynamic>
                    {#each statuses as option (option.value)}
                        <Select.Item value={option.value}>{option.label}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
        </div>

        <div class={rowClass}>
            <span class={labelClass}>Assignee</span>
            <Select.Root bind:value={assignee}>
                <Select.Trigger variant="ghost" class="w-auto gap-2 px-2.5" aria-label="Assignee">
                    <Avatar.Root size="sm" class="size-6.5">
                        <Avatar.Fallback>{initialsOf(assigneeLabel)}</Avatar.Fallback>
                    </Avatar.Root>
                    {assigneeLabel}
                </Select.Trigger>
                <Select.Content dynamic>
                    {#each people as option (option.value)}
                        <Select.Item value={option.value}>{option.label}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
        </div>
    </div>

    <Switch bind:checked={notify} label="Notify watchers" />

    <div
        class="-mx-5 -mb-5 flex justify-end gap-2 border-t-[length:var(--border-size)] border-border px-5 py-3.5 lg:-mx-6 lg:-mb-6 lg:px-6"
    >
        <Button variant="outline">Comment</Button>
        <Button>Resolve</Button>
    </div>
</section>
