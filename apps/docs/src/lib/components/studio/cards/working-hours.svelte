<script lang="ts">
    import * as Card from '@sivir-ui/svelte/components/card';
    import * as Combobox from '@sivir-ui/svelte/components/combobox';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as ToggleGroup from '@sivir-ui/svelte/components/toggle-group';
    import * as Typography from '@sivir-ui/svelte/components/typography';

    const days = [
        { value: 'mon', short: 'M', label: 'Monday' },
        { value: 'tue', short: 'T', label: 'Tuesday' },
        { value: 'wed', short: 'W', label: 'Wednesday' },
        { value: 'thu', short: 'T', label: 'Thursday' },
        { value: 'fri', short: 'F', label: 'Friday' },
        { value: 'sat', short: 'S', label: 'Saturday' },
        { value: 'sun', short: 'S', label: 'Sunday' }
    ];
    const zones = ['Berlin', 'Lisbon', 'London', 'New York', 'Tokyo'];
    const hours = ['8:00 AM', '9:00 AM', '10:00 AM', '5:00 PM', '6:00 PM'];

    let activeDays = $state(['mon', 'tue', 'wed', 'thu', 'fri']);
    let zone = $state('');
    let start = $state('9:00 AM');
    let end = $state('5:00 PM');
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Working hours</Card.Title>
    </Card.Header>
    <Card.Content class="flex flex-col gap-4">
        <ToggleGroup.Root type="multiple" bind:value={activeDays} class="w-full">
            {#each days as day (day.value)}
                <ToggleGroup.Item value={day.value} aria-label={day.label} class="min-w-0 flex-1">
                    {day.short}
                </ToggleGroup.Item>
            {/each}
        </ToggleGroup.Root>
        <div class="flex items-center gap-2">
            <Select.Root bind:value={start}>
                <Select.Trigger variant="outline" class="flex-1" aria-label="Start">
                    {start}
                </Select.Trigger>
                <Select.Content>
                    {#each hours as hour (hour)}
                        <Select.Item value={hour} label={hour}>{hour}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
            <Typography.Metadata>to</Typography.Metadata>
            <Select.Root bind:value={end}>
                <Select.Trigger variant="outline" class="flex-1" aria-label="End">
                    {end}
                </Select.Trigger>
                <Select.Content>
                    {#each hours as hour (hour)}
                        <Select.Item value={hour} label={hour}>{hour}</Select.Item>
                    {/each}
                </Select.Content>
            </Select.Root>
        </div>
        <Combobox.Root bind:value={zone}>
            <Combobox.Trigger placeholder="Time zone" class="w-full" />
            <Combobox.Content>
                <Combobox.Results>
                    {#each zones as option (option)}
                        <Combobox.Item value={option} label={option} />
                    {/each}
                </Combobox.Results>
            </Combobox.Content>
        </Combobox.Root>
    </Card.Content>
</Card.Root>
