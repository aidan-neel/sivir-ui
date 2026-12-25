<script lang="ts">
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import { Markdown } from '@sivir-ui/svelte/components/markdown';
    import * as Message from '@sivir-ui/svelte/components/message';

    const turns = [
        {
            prompt: 'Why did checkout get slower after 14:00?',
            reply: [
                'The slowdown starts with release `web-2418`.',
                '',
                '- Address validation added **430 ms** at p95.',
                '- The provider timed out for 8% of requests outside the US.',
                '- Database and inventory times did not change.'
            ].join('\n')
        },
        {
            prompt: 'What is the smallest rollback?',
            reply: [
                'Turn off the flag. It keeps the tax fixes from the same release.',
                '',
                '```ts',
                "await flags.disable('checkout.address-check');",
                '```'
            ].join('\n')
        },
        {
            prompt: 'Did any orders fail?',
            reply: 'No orders were lost. 112 customers waited more than five seconds, and all of them finished paying.'
        },
        {
            prompt: 'Turn it off and watch p95 for ten minutes.',
            reply: 'The flag is off. p95 fell from 1.2 s to 610 ms and stayed there for ten minutes.'
        }
    ];
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

<Conversation.Root
    class="h-[30rem] w-full max-w-3xl rounded-[var(--radius-xl)] border border-border bg-panel"
>
    <Conversation.Content aria-label="Checkout incident conversation">
        {#each turns as turn (turn.prompt)}
            <Message.Root from="user">
                <Message.Content>{turn.prompt}</Message.Content>
            </Message.Root>
            <Message.Root from="assistant">
                <Message.Content><Markdown content={turn.reply} /></Message.Content>
                <Message.Signature name="Ada" timestamp="2:31 PM" {avatar}>
                    <Message.Actions>
                        <CopyButton text={turn.reply} label="Copy reply" />
                        <Button variant="ghost" size="icon" aria-label="Try again">
                            <RotateCcw />
                        </Button>
                    </Message.Actions>
                </Message.Signature>
            </Message.Root>
        {/each}
    </Conversation.Content>
    <Conversation.Rail />
    <Conversation.ScrollButton />
</Conversation.Root>
