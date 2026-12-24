<script lang="ts">
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { ComponentSlug } from '#lib/component-anatomy.js';
    import CommandRow from '#lib/components/install-command.svelte';
    import {
        addCommand,
        packageManager,
        packageManagers,
        runCommand
    } from '#lib/package-manager.svelte.js';
    import { resolve } from '$app/paths';

    let { slug }: { slug: ComponentSlug } = $props();

    const rowClass = 'bg-secondary/60';
    const noteClass = 'my-0 max-w-[62ch]';
    const linkClass = 'text-foreground underline underline-offset-2';

    let method = $state('cli');
</script>

<Tabs.Root bind:value={method}>
    <div class="flex items-center justify-between gap-4 border-b border-border">
        <div role="group" aria-label="Installation method" class="-mb-px flex">
            <Tabs.List>
                <Tabs.Trigger value="cli">CLI</Tabs.Trigger>
                <Tabs.Trigger value="package">Package</Tabs.Trigger>
            </Tabs.List>
        </div>
        <Select.Root bind:value={packageManager.current}>
            <Select.Trigger class="mb-1.5 w-[92px]" aria-label="Package manager"
                >{packageManager.current}</Select.Trigger
            >
            <Select.Content>
                {#each packageManagers as option (option)}
                    <Select.Item value={option}>{option}</Select.Item>
                {/each}
            </Select.Content>
        </Select.Root>
    </div>

    <Tabs.Content value="cli" class="flex flex-col gap-3 pt-4">
        <CommandRow
            command={runCommand(`@sivir-ui/svelte add ${slug}`)}
            source="docs"
            class={rowClass}
        />
        <Typography.Text variant="supporting" class={noteClass}>
            Copies the source into
            <Typography.InlineCode>$lib/sivir/components/{slug}</Typography.InlineCode>. Run
            <Typography.InlineCode>init</Typography.InlineCode>
            once per project first, as shown in
            <a href={resolve('/docs/installation#cli-source-copy')} class={linkClass}
                >Installation</a
            >.
        </Typography.Text>
    </Tabs.Content>

    <Tabs.Content value="package" class="flex flex-col gap-3 pt-4">
        <CommandRow command={addCommand('@sivir-ui/svelte')} source="docs" class={rowClass} />
        <Typography.Text variant="supporting" class={noteClass}>
            Import from
            <Typography.InlineCode>@sivir-ui/svelte/components/{slug}</Typography.InlineCode>.
            Import <Typography.InlineCode>ui.css</Typography.InlineCode> once, as shown in
            <a href={resolve('/docs/installation#package-import')} class={linkClass}
                >Installation</a
            >.
        </Typography.Text>
    </Tabs.Content>
</Tabs.Root>
