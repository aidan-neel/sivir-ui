<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { AgentProps } from '.';
    import AgentAnswer from './agent-answer.svelte';
    import AgentCalls from './agent-calls.svelte';
    import AgentText from './agent-text.svelte';

    let {
        request,
        name,
        avatar,
        thought = '',
        calls = [],
        answer = [],
        changedFiles = [],
        status,
        thoughtDuration,
        errorMessage,
        latest = true,
        onRetry
    }: AgentProps = $props();

    let thoughtOpen = $state(untrack(() => status === 'thinking'));

    const thinking = $derived(status === 'thinking');
    const working = $derived(status === 'working');
    const failed = $derived(status === 'error');
    const live = $derived(thinking || working || status === 'answering');

    $effect(() => {
        thoughtOpen = thinking;
    });
</script>

{#snippet retry()}
    <Button variant="outline" size="sm" onclick={onRetry}>Try again</Button>
{/snippet}

<div class="flex w-full flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>{request}</Message.Content>
    </Message.Root>

    <Message.Root from="assistant" status={failed ? 'error' : live ? 'streaming' : 'idle'}>
        <Message.Content class="flex flex-col gap-3">
            {#if thinking || thought}
                <Reasoning.Root
                    streaming={thinking}
                    stopped={failed && calls.length === 0 && answer.length === 0}
                    duration={thoughtDuration}
                    bind:open={thoughtOpen}
                >
                    <Reasoning.Trigger />
                    <Reasoning.Content>
                        <AgentText
                            class="text-foreground-muted"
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

            {#if failed}
                <p
                    role="alert"
                    class={cn(
                        !errorMessage && 'sr-only',
                        'm-0 text-sm text-pretty text-[color-mix(in_srgb,var(--color-error)_82%,var(--color-foreground))]'
                    )}
                >
                    {errorMessage ?? 'The run stopped early.'}
                </p>
            {/if}
        </Message.Content>
        {#if !thinking && !working}
            <Message.Signature
                {name}
                {avatar}
                {latest}
                action={failed && onRetry ? retry : undefined}
            />
        {/if}
    </Message.Root>
</div>
