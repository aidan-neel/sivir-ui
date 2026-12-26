<script lang="ts">
    import type { MessageFrom, MessageStatus } from '@sivir-ui/svelte/components/message';
    import * as Message from '@sivir-ui/svelte/components/message';

    let {
        from = 'assistant',
        status = 'idle',
        latest
    }: {
        from?: MessageFrom;
        status?: MessageStatus;
        latest?: boolean;
    } = $props();
</script>

{#snippet resume()}
    <button type="button">Continue</button>
{/snippet}

<Message.Root {from} {status}>
    <Message.Content>Deployment analysis complete.</Message.Content>
    <Message.Signature name="Sivir" timestamp="14:32" {latest} action={resume}>
        <Message.Actions aria-label="Response actions">
            <button type="button">Copy response</button>
        </Message.Actions>
    </Message.Signature>
</Message.Root>
