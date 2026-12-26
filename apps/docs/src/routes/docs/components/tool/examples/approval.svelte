<script lang="ts">
    import Ban from '@lucide/svelte/icons/ban';
    import GitCommit from '@lucide/svelte/icons/git-commit-horizontal';
    import Shield from '@lucide/svelte/icons/shield';
    import Terminal from '@lucide/svelte/icons/terminal';
    import Upload from '@lucide/svelte/icons/upload';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import { onDestroy } from 'svelte';

    type Push = 'waiting' | 'pushing' | 'pushed' | 'denied';

    const actions: Record<Push, string> = {
        waiting: 'Push',
        pushing: 'Pushing',
        pushed: 'Pushed',
        denied: 'Didn’t push'
    };

    let push = $state<Push>('waiting');
    let timer: ReturnType<typeof setTimeout> | undefined;

    const pushState = $derived.by((): Tool.ToolState => {
        if (push === 'waiting') {
            return 'approval';
        }
        if (push === 'pushing') {
            return 'running';
        }

        return 'complete';
    });

    function allow() {
        push = 'pushing';
        timer = setTimeout(() => {
            push = 'pushed';
        }, 1800);
    }

    function deny() {
        push = 'denied';
    }

    function reset() {
        push = 'waiting';
    }

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

{#snippet terminal()}
    <Terminal />
{/snippet}

{#snippet commit()}
    <GitCommit />
{/snippet}

<Tool.Root class="w-full max-w-xl">
    <Tool.Strip>
        <Tool.Call action="Ran" target="bun test checkout" icon={terminal} />
        <Tool.Call action="Committed" target="Keep the guest discount" icon={commit} />
        <Tool.Call action={actions[push]} target="fix/guest-discount" state={pushState}>
            {#snippet icon()}
                {#if push === 'pushed'}
                    <Upload />
                {:else if push === 'denied'}
                    <Ban />
                {:else}
                    <Shield />
                {/if}
            {/snippet}
        </Tool.Call>
        {#if push === 'waiting'}
            <Tool.Actions>
                <Button onclick={allow}>Allow</Button>
                <Button variant="ghost" onclick={deny}>Deny</Button>
            </Tool.Actions>
        {:else if push !== 'pushing'}
            <Tool.Actions>
                <Button variant="ghost" onclick={reset}>Ask again</Button>
            </Tool.Actions>
        {/if}
    </Tool.Strip>
</Tool.Root>
