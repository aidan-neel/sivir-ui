<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import { onMount } from 'svelte';
    import { loadDemoAttachments } from '#lib/demo-attachments.js';
    import { type AttachmentSettings, attachmentMaxFiles } from '../playground/playground';

    let {
        settings
    }: {
        settings: AttachmentSettings;
    } = $props();

    let files = $state<File[]>([]);
    let value = $state('Here is what a guest sees before and after signing in.');

    function send() {
        value = '';
        files = [];
    }

    onMount(async () => {
        files = await loadDemoAttachments(['Guest.webp', 'Signed in.webp', 'orders.csv']);
    });
</script>

<Attachment.Root
    bind:files
    variant={settings.variant}
    multiple={settings.multiple}
    maxFiles={attachmentMaxFiles(settings)}
    maxSize={5 * 1024 * 1024}
    addOnPaste={settings.addOnPaste}
    disabled={settings.disabled}
    class="w-full max-w-2xl"
>
    <Composer.Root bind:value onSubmit={send}>
        {#if settings.variant === 'tuck'}
            <Attachment.List />
        {/if}
        <Composer.Card>
            {#if settings.variant === 'tiles'}
                <Attachment.List />
            {/if}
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
