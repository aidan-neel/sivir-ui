<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import * as Tool from '@sivir-ui/svelte/components/tool';

    const input = JSON.stringify(
        {
            command: 'bun test preferences',
            cwd: 'apps/web'
        },
        null,
        2
    );
    const output = [
        '✓ saves the theme preference',
        '✓ restores preferences after sign-in',
        '2 passed in 3.08s'
    ].join('\n');
</script>

<Tool.Root duration={4} open class="w-full max-w-xl">
    <Tool.Trigger status="Running tests" summary="Searched once, read 2 files, ran tests" />
    <Tool.Content>
        <Tool.Call action="Searched" target="usePreferences">
            {#snippet icon()}
                <Search />
            {/snippet}
        </Tool.Call>
        <Tool.Call action="Read" target="src/lib/preferences.ts">
            {#snippet icon()}
                <FileText />
            {/snippet}
        </Tool.Call>
        <Tool.Call action="Read" target="src/routes/settings/+page.svelte">
            {#snippet icon()}
                <FileText />
            {/snippet}
        </Tool.Call>
        <Tool.Call action="Ran" target="bun test preferences" open>
            {#snippet icon()}
                <Terminal />
            {/snippet}
            <Tool.Output>
                <pre class="font-mono text-xs leading-5">{output}</pre>
            </Tool.Output>
            <Tool.Input>{input}</Tool.Input>
        </Tool.Call>
    </Tool.Content>
</Tool.Root>
