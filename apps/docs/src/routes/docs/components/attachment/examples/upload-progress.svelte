<script lang="ts">
    import type { AttachmentStatus } from '@sivir-ui/svelte/components/attachment';
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Composer from '@sivir-ui/svelte/components/composer';
    import { onDestroy, onMount } from 'svelte';
    import { SvelteMap } from 'svelte/reactivity';
    import { loadDemoAttachments } from '#lib/demo-attachments.js';

    type Upload = {
        status: AttachmentStatus;
        progress?: number;
    };

    let files = $state<File[]>([]);
    let value = $state('');

    const uploads = new SvelteMap<File, Upload>();
    const timers = new Map<File, ReturnType<typeof setInterval>>();

    function stop(file: File) {
        clearInterval(timers.get(file));
        timers.delete(file);
    }

    /** Stands in for your upload request. */
    function upload(file: File, from = 0) {
        let progress = from;

        stop(file);
        uploads.set(file, { status: 'uploading', progress });
        timers.set(
            file,
            setInterval(() => {
                progress += 2 + Math.random() * 6;

                if (progress >= 100) {
                    stop(file);
                    uploads.set(file, { status: 'complete' });
                    return;
                }

                uploads.set(file, { status: 'uploading', progress });
            }, 250)
        );
    }

    function setFiles(next: File[]) {
        for (const file of files) {
            if (!next.includes(file)) {
                stop(file);
                uploads.delete(file);
            }
        }

        files = next;

        for (const file of next) {
            if (!uploads.has(file)) {
                upload(file);
            }
        }
    }

    function send() {
        value = '';
        setFiles([]);
    }

    onMount(async () => {
        const [guest, signedIn, log] = await loadDemoAttachments([
            'Guest.webp',
            'Signed in.webp',
            'cart.log'
        ]);

        uploads.set(guest, { status: 'complete' });
        upload(signedIn, 40);
        uploads.set(log, { status: 'error' });
        files = [guest, signedIn, log];
    });

    onDestroy(() => {
        for (const file of timers.keys()) {
            stop(file);
        }
    });
</script>

<Attachment.Root bind:files={() => files, setFiles} class="w-full max-w-2xl">
    <Composer.Root bind:value onSubmit={send}>
        <Composer.Card>
            <Attachment.List>
                {#snippet children(file)}
                    <Attachment.Item
                        {file}
                        {...uploads.get(file)}
                        onRetry={(file) => upload(file)}
                    />
                {/snippet}
            </Attachment.List>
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
