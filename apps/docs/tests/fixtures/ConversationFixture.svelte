<script lang="ts">
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import * as Message from '@sivir-ui/svelte/components/message';

    let {
        follow = $bindable(true),
        empty = false,
        label = 'Agent conversation',
        prompts = [],
        replying = false
    }: {
        follow?: boolean;
        empty?: boolean;
        label?: string;
        prompts?: string[];
        replying?: boolean;
    } = $props();
</script>

<Conversation.Root bind:follow>
    <Conversation.Content aria-label={label}>
        {#if empty}
            <Conversation.Empty />
        {:else}
            {#each prompts as prompt, index (prompt)}
                {@const writing = replying && index === prompts.length - 1}
                <Message.Root from="user">
                    <Message.Content>{prompt}</Message.Content>
                </Message.Root>
                <Message.Root from="assistant" status={writing ? 'streaming' : 'idle'}>
                    <Message.Content>
                        <div data-ui="reasoning"><p>Hidden thought</p></div>
                        <p>Reply to {prompt}</p>
                    </Message.Content>
                </Message.Root>
            {/each}
            <p>Most recent response</p>
        {/if}
    </Conversation.Content>
    <Conversation.Rail />
    <Conversation.ScrollButton>
        {#snippet reply()}
            Sivir replied
        {/snippet}
    </Conversation.ScrollButton>
</Conversation.Root>
