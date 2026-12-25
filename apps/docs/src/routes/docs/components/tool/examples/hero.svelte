<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import Pencil from '@lucide/svelte/icons/pencil';
    import Search from '@lucide/svelte/icons/search';
    import Shield from '@lucide/svelte/icons/shield';
    import Terminal from '@lucide/svelte/icons/terminal';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import {
        type ToolSettings,
        toolDefaults,
        toolDiff,
        toolFailure,
        toolSelection
    } from '../playground/playground';

    let { stage = toolDefaults.stage, icons = toolDefaults.icons }: Partial<ToolSettings> =
        $props();

    let selected = $derived(toolSelection(stage));
</script>

{#snippet search()}
    <Search />
{/snippet}

{#snippet file()}
    <FileText />
{/snippet}

{#snippet pencil()}
    <Pencil />
{/snippet}

{#snippet terminal()}
    <Terminal />
{/snippet}

{#snippet shield()}
    <Shield />
{/snippet}

<Tool.Root
    running={stage === 'running'}
    duration={stage === 'running' ? undefined : 48}
    bind:value={selected}
    class="w-full max-w-2xl"
>
    <Tool.Strip>
        <Tool.Call action="Searched" target="mergeCarts(" icon={icons ? search : undefined} />
        <Tool.Call
            action="Read"
            target="cart.ts, merge-carts.ts"
            count={2}
            icon={icons ? file : undefined}
        />
        <Tool.Call
            value="edit"
            action="Edited"
            target="merge-carts.ts"
            icon={icons ? pencil : undefined}
        >
            <FileDiff.PlusMinus additions={5} deletions={1} />
        </Tool.Call>
        <Tool.Call
            value="test"
            action={stage === 'running' ? 'Running' : 'Ran'}
            target="bun test checkout"
            state={stage === 'running' ? 'running' : stage === 'failed' ? 'error' : 'complete'}
            icon={icons ? terminal : undefined}
        />
        {#if stage === 'approval'}
            <Tool.Call
                action="Push"
                target="fix/guest-discount"
                state="approval"
                icon={icons ? shield : undefined}
            />
            <Tool.Actions>
                <Button>Allow</Button>
                <Button variant="ghost">Deny</Button>
            </Tool.Actions>
        {/if}
        {#if stage !== 'approval'}
            <Tool.Time />
        {/if}
    </Tool.Strip>
    <Tool.Detail value="edit">
        <FileDiff.Root lang="ts">
            <FileDiff.Content>
                {#each toolDiff as line, index (index)}
                    <FileDiff.Row
                        type={line.type}
                        oldLine={line.oldLineNumber}
                        newLine={line.newLineNumber}
                        code={line.content}
                    />
                {/each}
            </FileDiff.Content>
        </FileDiff.Root>
    </Tool.Detail>
    {#if stage === 'failed'}
        <Tool.Detail value="test">
            <Tool.Output>
                <pre class="font-mono text-xs leading-5">{toolFailure}</pre>
            </Tool.Output>
        </Tool.Detail>
    {/if}
</Tool.Root>
