<script lang="ts">
    import type { AttachmentStatus } from '@sivir-ui/svelte/components/attachment';
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import * as Card from '@sivir-ui/svelte/components/card';

    type Upload = {
        status: AttachmentStatus;
        progress?: number;
        error?: string;
    };

    const FORECAST = `region,plan,actual
North,420,436
South,310,298
East,275,301
West,390,388
Online,860,912`;

    let uploads = $state<Record<string, Upload>>({
        'brand-guidelines.pdf': {
            status: 'complete'
        },
        'q3-forecast.csv': {
            status: 'uploading',
            progress: 64
        },
        'site-recording.mp4': {
            status: 'error'
        }
    });

    let files = $state<File[]>([
        new File([], 'brand-guidelines.pdf', { type: 'application/pdf' }),
        new File([FORECAST], 'q3-forecast.csv', { type: 'text/csv' }),
        new File([], 'site-recording.mp4', { type: 'video/mp4' })
    ]);

    function retry(file: File) {
        uploads[file.name] = { status: 'complete' };
    }
</script>

<Card.Root>
    <Card.Header>
        <Card.Title>Files</Card.Title>
    </Card.Header>
    <Card.Content>
        <Attachment.Root bind:files class="flex flex-col gap-3">
            <Attachment.List>
                {#snippet children(file)}
                    {@const upload = uploads[file.name]}
                    <Attachment.Item
                        {file}
                        status={upload?.status}
                        progress={upload?.progress}
                        error={upload?.error}
                        onRetry={retry}
                    />
                {/snippet}
            </Attachment.List>
            <Attachment.Trigger variant="outline" class="w-full">Upload files</Attachment.Trigger>
        </Attachment.Root>
    </Card.Content>
</Card.Root>
