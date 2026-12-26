<script lang="ts">
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import * as Message from '@sivir-ui/svelte/components/message';

    let draft = $state('');
    let prompt = $state('');

    function send(value: string) {
        prompt = value;
        draft = '';
    }
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" class="size-full" />
{/snippet}

{#snippet composer()}
    <div class="w-full max-w-lg">
        <Composer.Root bind:value={draft} onSubmit={send}>
            <Composer.Card>
                <Composer.Input placeholder="Describe the bug" aria-label="Message Ada" />
                <Composer.Toolbar>
                    <Composer.Submit class="ms-auto" />
                </Composer.Toolbar>
            </Composer.Card>
        </Composer.Root>
    </div>
{/snippet}

<Conversation.Root
    class="h-[24rem] w-full max-w-2xl rounded-[var(--radius-xl)] border border-border bg-panel"
>
    <Conversation.Content aria-label="Conversation with Ada">
        {#if prompt}
            <Message.Root from="user">
                <Message.Content>{prompt}</Message.Content>
            </Message.Root>
            <Message.Root from="assistant" status="streaming">
                <Message.Signature name="Ada" status="Reading the code" {avatar} />
            </Message.Root>
        {:else}
            <Conversation.Empty icon={avatar} title="What are we fixing?" action={composer} />
        {/if}
    </Conversation.Content>
</Conversation.Root>
