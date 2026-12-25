<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Reasoning from '@sivir-ui/svelte/components/reasoning';
    import type { ThreadProps } from '.';
    import ThreadAnswer from './thread-answer.svelte';
    import ThreadSteps from './thread-steps.svelte';

    let {
        question,
        steps = [],
        answer = [],
        status,
        duration,
        errorMessage = "Couldn't finish this answer.",
        onRetry
    }: ThreadProps = $props();

    const thinking = $derived(status === 'thinking');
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
</script>

<div class="flex w-full flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>{question}</Message.Content>
    </Message.Root>

    <Message.Root from="assistant" status={live ? 'streaming' : 'idle'}>
        <Message.Content class="flex flex-col gap-4">
            {#if thinking || steps.length > 0}
                <Reasoning.Root streaming={thinking} {duration}>
                    <Reasoning.Trigger
                        status={activity}
                        summary={status === 'error' ? 'Stopped' : undefined}
                    >
                        {#snippet icon(state)}
                            <Reasoning.Orb active={state.streaming} />
                        {/snippet}
                    </Reasoning.Trigger>
                    <Reasoning.Content>
                        <ThreadSteps {steps} {live} />
                    </Reasoning.Content>
                </Reasoning.Root>
            {/if}

            {#if answer.length > 0}
                <ThreadAnswer {answer} {live} />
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
