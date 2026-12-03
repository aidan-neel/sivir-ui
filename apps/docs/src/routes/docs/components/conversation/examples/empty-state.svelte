<script lang="ts">
    import FileTextIcon from '@hugeicons/core-free-icons/FileTextIcon';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Conversation from '@sivir-ui/svelte/components/conversation';
    import { Icon } from '@sivir-ui/svelte/components/icon';
    import * as Message from '@sivir-ui/svelte/components/message';

    let started = $state(false);
</script>

{#snippet emptyIcon()}
    <Icon icon={FileTextIcon} size={18} aria-hidden="true" />
{/snippet}

{#snippet startAction()}
    <Button size="md" onclick={() => (started = true)}>Draft a release plan</Button>
{/snippet}

<Conversation.Root
    class="h-[22rem] w-full max-w-2xl rounded-[var(--radius-xl)] border border-border bg-panel"
>
    <Conversation.Content aria-label="Release planning conversation">
        {#if started}
            <Message.Root from="user">
                <Message.Content
                    >Draft a release plan for the checkout reliability fix.</Message.Content
                >
            </Message.Root>
            <Message.Root from="assistant">
                <Message.Content>
                    Stage 1 ships the fix to 5% of traffic for 30 minutes. Roll back if checkout
                    errors pass 0.5%.
                </Message.Content>
            </Message.Root>
        {:else}
            <Conversation.Empty
                icon={emptyIcon}
                title="Plan the next release"
                description="Turn an issue or change set into a staged rollout with health checks."
                action={startAction}
            />
        {/if}
    </Conversation.Content>
</Conversation.Root>
