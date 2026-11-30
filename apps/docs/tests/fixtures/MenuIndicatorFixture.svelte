<script lang="ts">
    import * as Combobox from '@sivir-ui/svelte/components/combobox';
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as Select from '@sivir-ui/svelte/components/select';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let {
        kind,
        firstLabel = 'First option'
    }: {
        kind:
            | 'dropdown-checkbox'
            | 'dropdown-radio'
            | 'context-checkbox'
            | 'context-checkbox-inset'
            | 'select'
            | 'select-dynamic'
            | 'combobox';
        firstLabel?: string;
    } = $props();

    let view = $state('second');
    let fruit = $state('second');
</script>

{#if kind === 'dropdown-checkbox'}
    <DropdownMenu.Root>
        <DropdownMenu.Trigger>
            <span data-testid="indicator-trigger">Open</span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content class="w-64">
            <DropdownMenu.CheckboxItem>{firstLabel}</DropdownMenu.CheckboxItem>
            <DropdownMenu.CheckboxItem checked>Second</DropdownMenu.CheckboxItem>
            <DropdownMenu.CheckboxItem checked>
                <span data-testid="shortcut-label">With shortcut</span>
                <Shortcut shortcut="cmd+K" data-testid="shortcut-hint" class="inline-flex" />
            </DropdownMenu.CheckboxItem>
        </DropdownMenu.Content>
    </DropdownMenu.Root>
{:else if kind === 'dropdown-radio'}
    <DropdownMenu.Root>
        <DropdownMenu.Trigger>
            <span data-testid="indicator-trigger">Open</span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content class="w-64">
            <DropdownMenu.RadioGroup bind:value={view}>
                <DropdownMenu.RadioItem value="first">{firstLabel}</DropdownMenu.RadioItem>
                <DropdownMenu.RadioItem value="second">Second</DropdownMenu.RadioItem>
            </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
    </DropdownMenu.Root>
{:else if kind === 'context-checkbox' || kind === 'context-checkbox-inset'}
    <ContextMenu.Root>
        <ContextMenu.Trigger>
            <div data-testid="indicator-trigger" style="padding: 24px;">Right-click</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content class="w-64">
            <ContextMenu.CheckboxItem value="first" inset={kind === 'context-checkbox-inset'}>
                {firstLabel}
            </ContextMenu.CheckboxItem>
            <ContextMenu.CheckboxItem
                value="second"
                checked
                inset={kind === 'context-checkbox-inset'}
            >
                Second
            </ContextMenu.CheckboxItem>
        </ContextMenu.Content>
    </ContextMenu.Root>
{:else if kind === 'select' || kind === 'select-dynamic'}
    <Select.Root bind:value={fruit}>
        <Select.Trigger>
            <span data-testid="indicator-trigger">Open</span>
        </Select.Trigger>
        <Select.Content
            dynamic={kind === 'select-dynamic'}
            class={kind === 'select' ? 'w-64' : undefined}
        >
            <Select.Item value="first" label={firstLabel}>{firstLabel}</Select.Item>
            <Select.Item value="second" label="Second">Second</Select.Item>
        </Select.Content>
    </Select.Root>
{:else}
    <Combobox.Root value="second">
        <Combobox.Trigger placeholder="Search" data-testid="indicator-trigger" />
        <Combobox.Content class="w-64">
            <Combobox.Results>
                <Combobox.Item value="first" label={firstLabel} />
                <Combobox.Item value="second" label="Second" />
            </Combobox.Results>
        </Combobox.Content>
    </Combobox.Root>
{/if}
