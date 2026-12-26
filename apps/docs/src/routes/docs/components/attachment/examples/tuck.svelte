<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import * as Message from '@sivir-ui/svelte/components/message';
    import { onMount } from 'svelte';
    import { loadDemoAttachments } from '#lib/demo-attachments.js';

    let sent = $state.raw<File[]>([]);
    let files = $state<File[]>([]);
    let failed = $state.raw<File>();
    let value = $state('Do the orders from last week show the same thing?');

    function send() {
        value = '';
        files = [];
    }

    onMount(async () => {
        const [guest, signedIn, log, orders] = await loadDemoAttachments([
            'Guest.webp',
            'Signed in.webp',
            'cart.log',
            'orders.csv'
        ]);

        sent = [guest, signedIn, log];
        files = [orders, log];
        failed = log;
    });
</script>

<div class="flex w-full max-w-2xl flex-col gap-24">
    <Message.Root from="user">
        <Attachment.List files={sent} variant="tuck" />
        <Message.Content>Here is what a guest sees before and after signing in.</Message.Content>
    </Message.Root>

    <Attachment.Root bind:files variant="tuck">
        <Composer.Root bind:value onSubmit={send}>
            <Attachment.List>
                {#snippet children(file)}
                    <Attachment.Item
                        {file}
                        status={file === failed ? 'error' : 'ready'}
                        onRetry={() => (failed = undefined)}
                    />
                {/snippet}
            </Attachment.List>
            <Composer.Card>
                <Composer.Input aria-label="Prompt" placeholder="Message Ada" />
                <Composer.Toolbar>
                    <Composer.Actions>
                        <Attachment.Trigger />
                    </Composer.Actions>
                    <Composer.Submit />
                </Composer.Toolbar>
            </Composer.Card>
        </Composer.Root>
    </Attachment.Root>
</div>
