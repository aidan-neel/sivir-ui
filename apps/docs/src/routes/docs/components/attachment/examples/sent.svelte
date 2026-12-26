<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Message from '@sivir-ui/svelte/components/message';
    import { onMount } from 'svelte';
    import { loadDemoAttachments } from '#lib/demo-attachments.js';

    let files = $state.raw<File[]>([]);

    onMount(async () => {
        files = await loadDemoAttachments([
            'Guest checkout.webp',
            'Signed in checkout.webp',
            'cart.log'
        ]);
    });
</script>

<div class="flex w-full max-w-2xl flex-col gap-7">
    <Message.Root from="user">
        <Attachment.List {files} />
        <Message.Content>Here is what a guest sees before and after signing in.</Message.Content>
    </Message.Root>
    <Message.Root from="assistant">
        <Message.Content>
            The code is there as a guest and gone once Maya signs in, and the log shows why: the
            merge runs with no code at 09:13:02.
        </Message.Content>
    </Message.Root>
</div>
