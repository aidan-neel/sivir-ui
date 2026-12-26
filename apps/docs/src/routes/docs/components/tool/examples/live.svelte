<script lang="ts">
    import FileText from '@lucide/svelte/icons/file-text';
    import Pencil from '@lucide/svelte/icons/pencil';
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import Search from '@lucide/svelte/icons/search';
    import Terminal from '@lucide/svelte/icons/terminal';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import { onDestroy, onMount } from 'svelte';

    type Step = {
        id: string;
        liveAction: string;
        doneAction: string;
        target: string;
        icon: typeof Search;
        ms: number;
    };

    const steps: Step[] = [
        {
            id: 'search',
            liveAction: 'Searching',
            doneAction: 'Searched',
            target: 'refund_status',
            icon: Search,
            ms: 1300
        },
        {
            id: 'read',
            liveAction: 'Reading',
            doneAction: 'Read',
            target: 'src/billing/refunds.ts',
            icon: FileText,
            ms: 1100
        },
        {
            id: 'edit',
            liveAction: 'Editing',
            doneAction: 'Edited',
            target: 'src/billing/refunds.ts',
            icon: Pencil,
            ms: 1400
        },
        {
            id: 'test',
            liveAction: 'Running',
            doneAction: 'Ran',
            target: 'bun test refunds',
            icon: Terminal,
            ms: 2100
        }
    ];

    let started = $state(0);
    let finished = $state(0);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const running = $derived(finished < steps.length);

    function next() {
        if (started > finished) {
            finished += 1;
        }
        if (started === steps.length) {
            return;
        }

        started += 1;
        timer = setTimeout(next, steps[started - 1].ms);
    }

    function replay() {
        clearTimeout(timer);
        started = 0;
        finished = 0;
        timer = setTimeout(next, 300);
    }

    onMount(() => {
        timer = setTimeout(next, 300);
    });

    onDestroy(() => {
        clearTimeout(timer);
    });
</script>

<div class="flex w-full max-w-xl flex-col items-start gap-4">
    <Tool.Root {running} class="min-h-8">
        <Tool.Strip>
            {#each steps.slice(0, started) as step, index (step.id)}
                {@const live = index >= finished}
                <Tool.Call
                    action={live ? step.liveAction : step.doneAction}
                    target={step.target}
                    state={live ? 'running' : 'complete'}
                >
                    {#snippet icon()}
                        <step.icon />
                    {/snippet}
                </Tool.Call>
            {/each}
            <Tool.Time />
        </Tool.Strip>
    </Tool.Root>
    <Button variant="outline" size="sm" disabled={running} onclick={replay}>
        <RotateCcw aria-hidden="true" />
        Replay
    </Button>
</div>
