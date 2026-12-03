<script lang="ts">
    import * as Combobox from '@sivir-ui/svelte/components/combobox';
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';

    const options = Array.from({ length: 30 }, (_, index) => {
        return {
            value: `option-${index}`,
            label: `Option ${index}`
        };
    });
</script>

{#snippet picker(testId: string)}
    <Select.Root>
        <Select.Trigger>
            <span data-testid={testId}><Select.Value placeholder="Choose an option" /></span>
        </Select.Trigger>
        <Select.Content class="max-h-56">
            {#each options as option (option.value)}
                <Select.Item value={option.value} label={option.label}>{option.label}</Select.Item>
            {/each}
        </Select.Content>
    </Select.Root>
{/snippet}

<Sidebar.Root class="overflow-visible">
    <Sidebar.Panel data-testid="panel" class="sticky top-0 h-svh">
        <Sidebar.Header>Acme</Sidebar.Header>
    </Sidebar.Panel>
    <Sidebar.Inset class="overflow-visible">
        <div style="height: 2000px"></div>
        <div data-testid="controls">
            {@render picker('standalone-select')}
            <Combobox.Root>
                <Combobox.Trigger
                    data-testid="combobox"
                    placeholder="Choose a project"
                    searchPlacement="menu"
                />
                <Combobox.Content>
                    <Combobox.Results>
                        {#each options as option (option.value)}
                            <Combobox.Item value={option.value} label={option.label} />
                        {/each}
                    </Combobox.Results>
                </Combobox.Content>
            </Combobox.Root>
            <Modal.Root>
                <Modal.Trigger>Open modal</Modal.Trigger>
                <Modal.Content>
                    <Modal.Title>Settings</Modal.Title>
                    {@render picker('modal-select')}
                </Modal.Content>
            </Modal.Root>
        </div>
        <div style="height: 2000px"></div>
    </Sidebar.Inset>
</Sidebar.Root>
