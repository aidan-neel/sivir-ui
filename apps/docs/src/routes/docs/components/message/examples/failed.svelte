<script lang="ts">
    import Wifi from '@lucide/svelte/icons/wifi';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Message from '@sivir-ui/svelte/components/message';

    let resumed = $state(false);

    function resume() {
        resumed = true;
    }
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

{#snippet continueReply()}
    <Button
        size="sm"
        class="bg-foreground text-background shadow-none hover:bg-foreground/85"
        onclick={resume}
        >Continue</Button
    >
{/snippet}

<div class="flex flex-col gap-8">
    <Message.Root from="user">
        <Message.Content>Summarize the incident report from last night.</Message.Content>
    </Message.Root>
    {#if resumed}
        <Message.Root from="system">
            <Message.Icon><Wifi /></Message.Icon>
            <Message.Content>Connected again</Message.Content>
        </Message.Root>
    {/if}
    <Message.Root from="assistant" status={resumed ? 'idle' : 'error'}>
        <Message.Content>
            Checkout was slow for 38 minutes because address checks blocked payment.
            {#if resumed}
                No orders were lost, and the check now runs after the payment.
            {/if}
        </Message.Content>
        <Message.Signature
            name="Ada"
            timestamp="2:31 PM"
            {avatar}
            action={resumed ? undefined : continueReply}
        />
    </Message.Root>
</div>
