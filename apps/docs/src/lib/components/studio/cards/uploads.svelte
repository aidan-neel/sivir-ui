<script lang="ts">
    import type { AttachmentStatus } from '@sivir-ui/svelte/components/attachment';
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Card from '@sivir-ui/svelte/components/card';

    type Upload = {
        status: AttachmentStatus;
        progress?: number;
        error?: string;
    };

    const uploads: Record<string, Upload> = {
        'brand-guidelines.pdf': {
            status: 'complete'
        },
        'q3-forecast.csv': {
            status: 'uploading',
            progress: 64
        },
        'site-recording.mp4': {
            status: 'error',
            error: 'Connection lost'
        }
    };

    let files = $state<File[]>([
        sampleFile('brand-guidelines.pdf', 'application/pdf', 482_000),
        sampleFile('q3-forecast.csv', 'text/csv', 96_000),
        sampleFile('site-recording.mp4', 'video/mp4', 1_240_000)
    ]);

    function sampleFile(name: string, type: string, size: number) {
        return new File([new Uint8Array(size)], name, { type });
    }
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Files</Card.Title>
    </Card.Header>
    <Card.Content>
        <Attachment.Root bind:files class="flex flex-col gap-3">
            <Attachment.List class="grid-cols-1">
                {#snippet children(file)}
                    {@const upload = uploads[file.name]}
                    <Attachment.Item
                        {file}
                        status={upload?.status}
                        progress={upload?.progress}
                        error={upload?.error}
                    />
                {/snippet}
            </Attachment.List>
            <Attachment.Trigger variant="outline" class="w-full">Upload files</Attachment.Trigger>
        </Attachment.Root>
    </Card.Content>
</Card.Root>
