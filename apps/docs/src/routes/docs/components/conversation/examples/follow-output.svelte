<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import * as Message from '@sivir-ui/svelte/components/message';
    import { onDestroy } from 'svelte';

    type Entry = {
        id: number;
        from: 'user' | 'assistant';
        text: string;
        writing?: boolean;
    };

    const reply =
        'All 42 checks passed on the canary, so I moved it to half of the traffic. Errors are flat and p95 is 584 ms.';

    let draft = $state('Move it to half of the traffic');
    let timer: ReturnType<typeof setTimeout> | undefined;
    let entries = $state<Entry[]>([
        {
            id: 1,
            from: 'user',
            text: 'What is in web-2419?'
        },
        {
            id: 2,
            from: 'assistant',
            text: 'Three changes: address checks run after payment, the cart keeps its discount code, and receipts load in one request.'
        },
        {
            id: 3,
            from: 'user',
            text: 'Deploy web-2419 to the canary.'
        },
        {
            id: 4,
            from: 'assistant',
            text: 'The canary is live in one region with 10% of traffic. I am comparing it with the last release for the next five minutes.'
        },
        {
            id: 5,
            from: 'user',
            text: 'How does it look?'
        },
        {
            id: 6,
            from: 'assistant',
            text: 'Healthy. The error rate is 0.02%, the same as before, and p95 is 28 ms lower.'
        }
    ]);

    function send(text: string) {
        const id = entries.length + 1;

        entries.push(
            {
                id,
                from: 'user',
                text
            },
            {
                id: id + 1,
                from: 'assistant',
                text: '',
                writing: true
            }
        );
        draft = '';
        timer = setTimeout(() => finish(id + 1), 4000);
    }

    function finish(id: number) {
        const entry = entries.find((candidate) => candidate.id === id);

        if (entry) {
            entry.text = reply;
            entry.writing = false;
        }
    }

    onDestroy(() => clearTimeout(timer));
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<div class="flex h-[26rem] flex-col rounded-[var(--radius-xl)] border border-border bg-panel">
    <Conversation.Root class="flex-1">
        <Conversation.Content aria-label="Release conversation">
            {#each entries as entry (entry.id)}
                <Message.Root from={entry.from} status={entry.writing ? 'streaming' : 'idle'}>
                    {#if entry.text}
                        <Message.Content>{entry.text}</Message.Content>
                    {/if}
                    {#if entry.from === 'assistant'}
                        <Message.Signature name="Ada" {avatar} />
                    {/if}
                </Message.Root>
            {/each}
        </Conversation.Content>
        <Conversation.ScrollButton>
            {#snippet reply()}
                <img src="/avatars/ada.svg" alt="" class="size-4.5" />
                Ada replied
            {/snippet}
        </Conversation.ScrollButton>
    </Conversation.Root>
    <Composer.Root class="px-3 pb-3" bind:value={draft} onSubmit={send}>
        <Composer.Card>
            <Composer.Input aria-label="Message Ada" />
            <Composer.Toolbar>
                <Composer.Submit class="ms-auto" />
            </Composer.Toolbar>
        </Composer.Card>
    </Composer.Root>
</div>
