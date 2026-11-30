<script lang="ts">
    import Copy from '@lucide/svelte/icons/copy';
    import Moon from '@lucide/svelte/icons/moon';
    import SquarePen from '@lucide/svelte/icons/square-pen';
    import * as Command from '@sivir-ui/svelte/components/command';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let lastAction = $state('None yet');
</script>

<div class="flex flex-col items-center gap-3">
    <Command.Root>
        <Command.Trigger variant="outline">Run a command</Command.Trigger>
        <Command.Content>
            <Command.Header>Actions</Command.Header>
            <Command.Search placeholder="Search actions…" />
            <Command.Results>
                <Command.Item name="New issue" onclick={() => (lastAction = 'New issue')}>
                    <SquarePen size={16} />
                    New issue
                </Command.Item>
                <Command.Item name="Copy link" onclick={() => (lastAction = 'Copy link')}>
                    <Copy size={16} />
                    Copy link
                </Command.Item>
                <Command.Item name="Toggle theme" onclick={() => (lastAction = 'Toggle theme')}>
                    <Moon size={16} />
                    Toggle theme
                </Command.Item>
            </Command.Results>
            <Command.Footer>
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
    <p class="m-0 text-sm text-foreground-muted">Last action: {lastAction}</p>
</div>
