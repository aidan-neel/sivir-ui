<script lang="ts">
    import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
    import ThumbsDown from '@lucide/svelte/icons/thumbs-down';
    import ThumbsUp from '@lucide/svelte/icons/thumbs-up';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import { type MessageSettings, messagePrompt, messageReply } from '../playground/playground';

    let {
        settings
    }: {
        settings: MessageSettings;
    } = $props();
</script>

{#snippet avatar()}
    <img src="/avatars/ada.svg" alt="" />
{/snippet}

{#snippet resume()}
    <Button size="sm" class="bg-foreground text-background shadow-none hover:bg-foreground/85"
        >Continue</Button
    >
{/snippet}

<div class="space-y-7">
    <Message.Root from="user">
        <Message.Content>{messagePrompt}</Message.Content>
    </Message.Root>
    <Message.Root from="assistant" status={settings.status}>
        <Message.Content>{messageReply}</Message.Content>
        <Message.Signature
            name="Ada"
            timestamp={settings.timestamp ? '2:31 PM' : undefined}
            avatar={settings.avatar ? avatar : undefined}
            action={settings.status === 'error' ? resume : undefined}
        >
            {#if settings.status === 'idle'}
                <Message.Actions>
                    <CopyButton text={messageReply} label="Copy reply" />
                    <Button variant="ghost" size="icon" aria-label="Try again">
                        <RotateCcw />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Good reply">
                        <ThumbsUp />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Bad reply">
                        <ThumbsDown />
                    </Button>
                </Message.Actions>
            {/if}
        </Message.Signature>
    </Message.Root>
</div>
