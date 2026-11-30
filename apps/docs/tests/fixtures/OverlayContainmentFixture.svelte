<script lang="ts">
    import * as AlertDialog from '@sivir-ui/svelte/components/alert-dialog';
    import * as Combobox from '@sivir-ui/svelte/components/combobox';
    import * as Command from '@sivir-ui/svelte/components/command';
    import * as ContextMenu from '@sivir-ui/svelte/components/context-menu';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as HoverCard from '@sivir-ui/svelte/components/hover-card';
    import * as Modal from '@sivir-ui/svelte/components/modal';
    import * as NavigationMenu from '@sivir-ui/svelte/components/navigation-menu';
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Sheet from '@sivir-ui/svelte/components/sheet';
    import ColorPicker from '#lib/components/color-picker.svelte';

    let {
        kind,
        contentClass,
        rows = 60
    }: {
        kind:
            | 'alert-dialog'
            | 'color-picker'
            | 'combobox'
            | 'command'
            | 'context-menu'
            | 'context-submenu'
            | 'dropdown-menu'
            | 'dropdown-submenu'
            | 'hover-card'
            | 'modal'
            | 'navigation-menu'
            | 'popover'
            | 'select'
            | 'sheet';
        contentClass?: string;
        rows?: number;
    } = $props();

    const items = $derived(Array.from({ length: rows }, (_, index) => `Row ${index + 1}`));
</script>

{#if kind === 'select'}
    <Select.Root>
        <Select.Trigger>
            <span data-testid="overlay-trigger"><Select.Value placeholder="Pick" /></span>
        </Select.Trigger>
        <Select.Content class={contentClass}>
            {#each items as item (item)}
                <Select.Item value={item} label={item}>{item}</Select.Item>
            {/each}
        </Select.Content>
    </Select.Root>
{:else if kind === 'combobox'}
    <Combobox.Root>
        <Combobox.Trigger
            searchPlacement="menu"
            placeholder="Search"
            data-testid="overlay-trigger"
        />
        <Combobox.Content class={contentClass}>
            <Combobox.Results>
                {#each items as item (item)}
                    <Combobox.Item value={item} label={item} />
                {/each}
            </Combobox.Results>
        </Combobox.Content>
    </Combobox.Root>
{:else if kind === 'dropdown-menu'}
    <DropdownMenu.Root>
        <DropdownMenu.Trigger>
            <span data-testid="overlay-trigger">Open</span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content class={contentClass}>
            {#each items as item (item)}
                <DropdownMenu.Item>{item}</DropdownMenu.Item>
            {/each}
        </DropdownMenu.Content>
    </DropdownMenu.Root>
{:else if kind === 'dropdown-submenu'}
    <DropdownMenu.Root>
        <DropdownMenu.Trigger>
            <span data-testid="overlay-trigger">Open</span>
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
            <DropdownMenu.Sub>
                <DropdownMenu.SubTrigger>
                    <span data-testid="submenu-trigger">More</span>
                </DropdownMenu.SubTrigger>
                <DropdownMenu.SubContent class={contentClass}>
                    {#each items as item (item)}
                        <DropdownMenu.Item>{item}</DropdownMenu.Item>
                    {/each}
                </DropdownMenu.SubContent>
            </DropdownMenu.Sub>
        </DropdownMenu.Content>
    </DropdownMenu.Root>
{:else if kind === 'context-menu'}
    <ContextMenu.Root>
        <ContextMenu.Trigger>
            <div data-testid="overlay-trigger" style="padding: 24px;">Right-click</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content class={contentClass}>
            {#each items as item (item)}
                <ContextMenu.Item>{item}</ContextMenu.Item>
            {/each}
        </ContextMenu.Content>
    </ContextMenu.Root>
{:else if kind === 'context-submenu'}
    <ContextMenu.Root>
        <ContextMenu.Trigger>
            <div data-testid="overlay-trigger" style="padding: 24px;">Right-click</div>
        </ContextMenu.Trigger>
        <ContextMenu.Content>
            <ContextMenu.Sub>
                <ContextMenu.SubTrigger>
                    <span data-testid="submenu-trigger">More</span>
                </ContextMenu.SubTrigger>
                <ContextMenu.SubContent class={contentClass}>
                    {#each items as item (item)}
                        <ContextMenu.Item>{item}</ContextMenu.Item>
                    {/each}
                </ContextMenu.SubContent>
            </ContextMenu.Sub>
            {#each items as item (item)}
                <ContextMenu.Item>{item}</ContextMenu.Item>
            {/each}
        </ContextMenu.Content>
    </ContextMenu.Root>
{:else if kind === 'popover'}
    <Popover.Root>
        <Popover.Trigger>
            <span data-testid="overlay-trigger">Open</span>
        </Popover.Trigger>
        <Popover.Content class={contentClass}>
            <Popover.Title>Rows</Popover.Title>
            {#each items as item (item)}
                <p>{item}</p>
            {/each}
        </Popover.Content>
    </Popover.Root>
{:else if kind === 'hover-card'}
    <HoverCard.Root>
        <HoverCard.Trigger>
            <span data-testid="overlay-trigger">Hover</span>
        </HoverCard.Trigger>
        <HoverCard.Content class={contentClass}>
            {#each items as item (item)}
                <p>{item}</p>
            {/each}
        </HoverCard.Content>
    </HoverCard.Root>
{:else if kind === 'color-picker'}
    <ColorPicker
        value="#ff0000"
        label="Color"
        format="hsl"
        options={items.map((item, index) => ({
            label: item,
            value: `#${index.toString(16).padStart(6, '0')}`
        }))}
        onValueChange={() => {}}
    />
{:else if kind === 'navigation-menu'}
    <NavigationMenu.Root aria-label="Main">
        <NavigationMenu.List>
            <NavigationMenu.Item value="rows">
                <NavigationMenu.Trigger>
                    <span data-testid="overlay-trigger">Rows</span>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content class={contentClass}>
                    {#each items as item (item)}
                        <NavigationMenu.Link href="#rows">{item}</NavigationMenu.Link>
                    {/each}
                </NavigationMenu.Content>
            </NavigationMenu.Item>
        </NavigationMenu.List>
        <NavigationMenu.Viewport />
    </NavigationMenu.Root>
{:else if kind === 'modal'}
    <Modal.Root open>
        <Modal.Content class={contentClass}>
            <Modal.Header>
                <Modal.Title>Rows</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {#each items as item (item)}
                    <p>{item}</p>
                {/each}
            </Modal.Body>
            <Modal.Footer>
                <Modal.Close>Cancel</Modal.Close>
            </Modal.Footer>
        </Modal.Content>
    </Modal.Root>
{:else if kind === 'alert-dialog'}
    <AlertDialog.Root open>
        <AlertDialog.Content class={contentClass}>
            <AlertDialog.Header>
                <AlertDialog.Title>Rows</AlertDialog.Title>
                <AlertDialog.Description>
                    {#each items as item (item)}
                        <span class="block">{item}</span>
                    {/each}
                </AlertDialog.Description>
            </AlertDialog.Header>
        </AlertDialog.Content>
    </AlertDialog.Root>
{:else if kind === 'command'}
    <Command.Root open>
        <Command.Content class={contentClass}>
            <Command.Search placeholder="Search" />
            <Command.Results>
                {#each items as item (item)}
                    <Command.Item name={item}>{item}</Command.Item>
                {/each}
            </Command.Results>
        </Command.Content>
    </Command.Root>
{:else}
    <Sheet.Root open>
        <Sheet.Content class={contentClass}>
            <Sheet.Header>
                <Sheet.Title>Rows</Sheet.Title>
            </Sheet.Header>
            {#each items as item (item)}
                <p>{item}</p>
            {/each}
        </Sheet.Content>
    </Sheet.Root>
{/if}
