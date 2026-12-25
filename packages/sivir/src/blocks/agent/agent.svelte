<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { untrack } from 'svelte';
    import type { AgentProps } from '.';
    import AgentAnswer from './agent-answer.svelte';
    import AgentCalls from './agent-calls.svelte';
    import AgentText from './agent-text.svelte';

    let {
        request,
        thought = '',
        calls = [],
        answer = [],
        changedFiles = [],
        status,
        thoughtDuration,
        errorMessage = 'The run stopped before it finished.',
        onRetry
    }: AgentProps = $props();

    let thoughtOpen = $state(untrack(() => status === 'thinking'));

    const thinking = $derived(status === 'thinking');
    const working = $derived(status === 'working');
    const live = $derived(thinking || working || status === 'answering');

    $effect(() => {
        if (!thinking) {
            thoughtOpen = false;
        }
    });
</script>

<div class="flex w-full flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>{request}</Message.Content>
    </Message.Root>

    <Message.Root from="assistant" status={live ? 'streaming' : 'idle'}>
        <Message.Content class="flex flex-col gap-3">
            {#if thinking || thought}
                <Reasoning.Root
                    streaming={thinking}
                    duration={thoughtDuration}
                    bind:open={thoughtOpen}
                >
                    <Reasoning.Trigger summary={status === 'error' ? 'Stopped' : undefined}>
                        {#snippet icon(state)}
                            <Reasoning.Orb active={state.streaming} />
                        {/snippet}
                    </Reasoning.Trigger>
                    <Reasoning.Content>
                        <AgentText
                            class="text-sm text-foreground-muted"
                            text={thought}
                            {live}
                            streaming={thinking}
                        />
                    </Reasoning.Content>
                </Reasoning.Root>
            {/if}

            {#if calls.length > 0}
                <AgentCalls {calls} {working} />
            {/if}

            {#if answer.length > 0}
                <AgentAnswer
                    {answer}
                    changedFiles={status === 'complete' ? changedFiles : []}
                    {live}
                />
            {/if}

            {#if status === 'error'}
                <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <p
                        role="alert"
                        class="m-0 text-sm text-pretty text-[color-mix(in_srgb,var(--color-error)_82%,var(--color-foreground))]"
                    >
                        {errorMessage}
                    </p>
                    {#if onRetry}
                        <Button variant="outline" size="sm" onclick={onRetry}>Try again</Button>
                    {/if}
                </div>
            {/if}
        </Message.Content>
    </Message.Root>
</div>
