<script lang="ts">
    import * as Command from '@sivir-ui/svelte/components/command';
    import {
        blockLinkGroup,
        changelogLink,
        componentLinkGroups,
        guideLinks
    } from '#lib/docs-nav.js';
    import { dev } from '$app/env';
    import { page } from '$app/state';

    let { open = $bindable(false) }: { open?: boolean } = $props();

    const guides = [...guideLinks, changelogLink];
    const groups = dev ? [...componentLinkGroups, blockLinkGroup] : componentLinkGroups;

    function openFromKeyboard(event: KeyboardEvent) {
        if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey)) {
            return;
        }

        if (event.defaultPrevented || event.shiftKey || event.altKey) {
            return;
        }

        if (document.querySelector('[aria-modal="true"]')) {
            return;
        }

        event.preventDefault();
        open = true;
    }

    // Registering again after each page keeps this listener last, so a demo that
    // owns the same shortcut handles the key first.
    $effect(() => {
        void page.url.pathname;
        window.addEventListener('keydown', openFromKeyboard);

        return () => {
            window.removeEventListener('keydown', openFromKeyboard);
        };
    });
</script>

<Command.Root bind:open>
    <Command.Content label="Search the docs">
        <Command.Search placeholder="Search the docs" aria-label="Search the docs" />
        <Command.Results>
            <Command.Group heading="Guides">
                {#each guides as link (link.href)}
                    <Command.Item name={link.label} href={link.href}>
                        {link.label}
                    </Command.Item>
                {/each}
            </Command.Group>
            {#each groups as group (group.id)}
                <Command.Group heading={group.heading}>
                    {#each group.links as link (link.href)}
                        <Command.Item name={link.label} href={link.href}>
                            {link.label}
                        </Command.Item>
                    {/each}
                </Command.Group>
            {/each}
        </Command.Results>
    </Command.Content>
</Command.Root>
