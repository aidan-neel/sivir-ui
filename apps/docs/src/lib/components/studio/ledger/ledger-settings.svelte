<script lang="ts">
    import * as Accordion from '@sivir-ui/svelte/components/accordion';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as RadioGroup from '@sivir-ui/svelte/components/radio-group';
    import * as Slider from '@sivir-ui/svelte/components/slider';
    import { Switch } from '@sivir-ui/svelte/components/switch';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getLedger } from './ledger-state.svelte.js';

    const ledger = getLedger();
</script>

<div>
    <Typography.Title level={1}>Settings</Typography.Title>
    <Typography.Description> Collection defaults for this workspace. </Typography.Description>
</div>
<Accordion.Root type="multiple" bind:value={ledger.settingsSections} class="max-w-3xl">
    <Accordion.Item value="workspace">
        <Accordion.Trigger>Workspace</Accordion.Trigger>
        <Accordion.Content>
            <div class="flex flex-col gap-4">
                <Input bind:value={ledger.companyName} label="Workspace name" />
                <Switch
                    bind:checked={ledger.autoReconcile}
                    label="Auto-reconcile"
                    description="Match confirmed bank payments as they arrive."
                />
            </div>
        </Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="reminders">
        <Accordion.Trigger>Reminders</Accordion.Trigger>
        <Accordion.Content>
            <div class="flex flex-col gap-4">
                <RadioGroup.Root bind:value={ledger.reminderCadence} name="reminder-cadence">
                    <RadioGroup.Item
                        value="off"
                        label="Off"
                        description="Send reminders yourself."
                    />
                    <RadioGroup.Item
                        value="weekly"
                        label="Weekly"
                        description="Every Monday for open invoices."
                    />
                    <RadioGroup.Item
                        value="due"
                        label="Before due"
                        description="Once, a few days before the due date."
                    />
                </RadioGroup.Root>
                {#if ledger.reminderCadence === 'due'}
                    <Slider.Root
                        value={ledger.reminderDays}
                        min={1}
                        max={14}
                        step={1}
                        label="Reminder"
                        format={(value) => {
                    return value === 1
                        ? '1 day before due'
                        : `${value} days before due`;
                }}
                        onValueChange={(value) => {
                    ledger.reminderDays = value;
                }}
                    />
                {/if}
            </div>
        </Accordion.Content>
    </Accordion.Item>
</Accordion.Root>
