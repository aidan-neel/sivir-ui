<script lang="ts">
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import CommandRow from '#lib/components/install-command.svelte';
    import { packageManager, packageManagers, runCommand } from '#lib/package-manager.svelte.js';
    import { resolve } from '$app/paths';

    let { slug }: { slug: string } = $props();
</script>

<div class="flex flex-col gap-2 sm:flex-row sm:items-center">
    <div class="min-w-0 sm:flex-1">
        <CommandRow
            command={runCommand(`@sivir-ui/svelte add ${slug}`)}
            source="docs"
            class="bg-secondary/60"
        />
    </div>
    <Select.Root bind:value={packageManager.current}>
        <Select.Trigger
            class="h-[var(--size-control-md)] w-[92px] shrink-0"
            aria-label="Package manager"
            >{packageManager.current}</Select.Trigger
        >
        <Select.Content>
            {#each packageManagers as option (option)}
                <Select.Item value={option}>{option}</Select.Item>
            {/each}
        </Select.Content>
    </Select.Root>
</div>
<Typography.Text variant="supporting">
    Copies the source into
    <Typography.InlineCode>$lib/sivir/blocks/{slug}</Typography.InlineCode>, along with the
    components it uses. New to the CLI?
    <a
        href={resolve('/docs/installation#cli-source-copy')}
        class="text-foreground underline underline-offset-2"
        >Set up your project</a
    >
    first.
</Typography.Text>
