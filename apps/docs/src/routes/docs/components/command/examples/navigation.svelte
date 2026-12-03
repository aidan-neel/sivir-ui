<script lang="ts">
    import * as Command from '@sivir-ui/svelte/components/command';
</script>

<Command.Root>
    <Command.Trigger variant="outline">Jump to page</Command.Trigger>
    <Command.Content>
        <Command.Search placeholder="Search docs…" />
        <Command.Results>
            <Command.Group heading="Getting started">
                <Command.Item name="Introduction" href="/docs/introduction"
                    >Introduction</Command.Item
                >
                <Command.Item name="Theming" href="/docs/theming">Theming</Command.Item>
            </Command.Group>
            <Command.Separator />
            <Command.Group heading="Components">
                <Command.Item name="Button" href="/docs/components/button">Button</Command.Item>
                <Command.Item name="Dropdown Menu" href="/docs/components/dropdown-menu">
                    Dropdown Menu
                </Command.Item>
            </Command.Group>
        </Command.Results>
    </Command.Content>
</Command.Root>
