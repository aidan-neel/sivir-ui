<script lang="ts">
    import FolderKanban from '@lucide/svelte/icons/folder-kanban';
    import House from '@lucide/svelte/icons/house';
    import Inbox from '@lucide/svelte/icons/inbox';
    import Settings from '@lucide/svelte/icons/settings';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Sheet from '@sivir-ui/svelte/components/sheet';

    const sections = [
        { label: 'Home', icon: House },
        { label: 'Inbox', icon: Inbox },
        { label: 'Projects', icon: FolderKanban },
        { label: 'Settings', icon: Settings }
    ];

    let open = $state(false);
    let active = $state('Home');

    function select(label: string) {
        active = label;
        open = false;
    }
</script>

<Sheet.Root bind:open>
    <Sheet.Trigger variant="outline">Menu</Sheet.Trigger>
    <Sheet.Content side="left">
        <Sheet.Header>
            <Sheet.Title>Acme</Sheet.Title>
            <Sheet.Description>Jump to a section of the workspace.</Sheet.Description>
        </Sheet.Header>
        <nav class="flex flex-col gap-1">
            {#each sections as section (section.label)}
                <Button
                    variant={active === section.label ? 'secondary' : 'ghost'}
                    class="justify-start"
                    aria-current={active === section.label ? 'page' : undefined}
                    onclick={() => select(section.label)}
                >
                    <section.icon size={14} />
                    {section.label}
                </Button>
            {/each}
        </nav>
    </Sheet.Content>
</Sheet.Root>
