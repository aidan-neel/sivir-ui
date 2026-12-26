<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import { cn } from '@sivir-ui/svelte/utils';
    import { untrack } from 'svelte';
    import type { ThreadProps } from '.';
    import ThreadAnswer from './thread-answer.svelte';
    import ThreadSteps from './thread-steps.svelte';

    let {
        question,
        name,
        avatar,
        steps = [],
        answer = [],
        status,
        duration,
        errorMessage,
        latest = true,
        onRetry
    }: ThreadProps = $props();

    let traceOpen = $state(untrack(() => status === 'thinking'));

    const thinking = $derived(status === 'thinking');
    const failed = $derived(status === 'error');
    const live = $derived(thinking || status === 'answering');
    const activity = $derived.by(() => {
        const step = steps
            .filter((candidate) => {
                return candidate.status === 'active';
            })
            .at(-1);

        if (step?.kind !== 'search') {
            return 'Thinking';
        }
        if (step.sources.length === 0) {
            return 'Searching the web';
        }

        return step.sources.length === 1
            ? 'Reading 1 source'
            : `Reading ${step.sources.length} sources`;
    });

    $effect(() => {
        if (thinking) {
            traceOpen = true;
        }
    });
</script>

{#snippet retry()}
    <Button variant="outline" size="sm" onclick={onRetry}>Try again</Button>
{/snippet}

<div class="flex w-full flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>{question}</Message.Content>
    </Message.Root>

    <Message.Root from="assistant" status={failed ? 'error' : live ? 'streaming' : 'idle'}>
        <Message.Content class="flex flex-col gap-4">
            {#if thinking || steps.length > 0}
                <Reasoning.Root
                    streaming={thinking}
                    stopped={failed && answer.length === 0}
                    {duration}
                    bind:open={traceOpen}
                >
                    <Reasoning.Trigger status={activity} />
                    <Reasoning.Content>
                        <ThreadSteps {steps} {live} />
                    </Reasoning.Content>
                </Reasoning.Root>
            {/if}

            {#if answer.length > 0}
                <ThreadAnswer {answer} {live} />
            {/if}

            {#if failed}
                <p
                    role="alert"
                    class={cn(
                        !errorMessage && 'sr-only',
                        'm-0 text-sm text-pretty text-[color-mix(in_srgb,var(--color-error)_82%,var(--color-foreground))]'
                    )}
                >
                    {errorMessage ?? 'The answer stopped early.'}
                </p>
            {/if}
        </Message.Content>
        {#if !thinking}
            <Message.Signature
                {name}
                {avatar}
                {latest}
                action={failed && onRetry ? retry : undefined}
            />
        {/if}
    </Message.Root>
</div>
