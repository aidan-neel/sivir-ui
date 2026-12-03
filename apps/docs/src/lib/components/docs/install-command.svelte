<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { resolve } from '$app/paths';
    import PropSegmented from './prop-segmented.svelte';

    let { command }: { command: string } = $props();

    type Method = 'cli' | 'package';

    const methods: { value: Method; label: string }[] = [
        { value: 'cli', label: 'CLI' },
        { value: 'package', label: 'Package' }
    ];

    const managers = [
        { id: 'bun', label: 'bun', exec: 'bunx', add: 'bun add' },
        { id: 'pnpm', label: 'pnpm', exec: 'pnpm dlx', add: 'pnpm add' },
        { id: 'npm', label: 'npm', exec: 'npx', add: 'npm i' },
        { id: 'yarn', label: 'yarn', exec: 'yarn dlx', add: 'yarn add' }
    ];

    let method = $state<Method>('cli');

    const slug = $derived(command.match(/^bunx\s+@sivir-ui\/svelte\s+add\s+([a-z0-9-]+)$/)?.[1]);
    const shown = $derived(slug && method === 'package' ? 'bun add @sivir-ui/svelte' : command);
    const runnerRest = $derived(shown.match(/^bunx\s+(.+)$/)?.[1]);
    const addPkgs = $derived(shown.match(/^(?:bun|pnpm|npm|yarn)\s+add\s+(.+)$/)?.[1]);

    const tabs = $derived(
        managers.map((m) => {
            let code: string;
            if (runnerRest != null) {
                code = `${m.exec} ${runnerRest}`;
            } else if (addPkgs != null) {
                code = `${m.add} ${addPkgs}`;
            } else {
                code = shown;
            }
            return {
                label: m.label,
                lang: 'shell',
                value: m.id,
                code
            };
        })
    );
</script>

<div class="flex flex-col gap-3">
    {#if slug}
        <PropSegmented label="Installation method" options={methods} bind:value={method} />
    {:else}
        <Typography.Text variant="supporting" class="my-0">
            Copy the command below and run it in your terminal.
        </Typography.Text>
    {/if}
    <CodeBlock {tabs} />
    {#if slug}
        <Typography.Text variant="supporting" class="my-0">
            {#if method === 'cli'}
                Copies the source into
                <Typography.InlineCode>$lib/sivir/components/{slug}</Typography.InlineCode>. Run
                <Typography.InlineCode>init</Typography.InlineCode>
                once per project first, as shown in
                <a
                    href={resolve('/docs/installation')}
                    class="text-foreground underline underline-offset-2"
                    >Installation</a
                >.
            {:else}
                Import from
                <Typography.InlineCode>@sivir-ui/svelte/components/{slug}</Typography.InlineCode>.
                Import <Typography.InlineCode>ui.css</Typography.InlineCode> once, as shown in
                <a
                    href={resolve('/docs/installation')}
                    class="text-foreground underline underline-offset-2"
                    >Installation</a
                >.
            {/if}
        </Typography.Text>
    {/if}
</div>
