<script lang="ts">
    import type { AttachmentVariant } from '@sivir-ui/svelte/components/attachment';
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import DropZone from './examples/drop-zone.svelte';
    import DropZoneSrc from './examples/drop-zone.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Rejections from './examples/rejections.svelte';
    import RejectionsSrc from './examples/rejections.svelte?raw';
    import Sent from './examples/sent.svelte';
    import SentSrc from './examples/sent.svelte?raw';
    import Tuck from './examples/tuck.svelte';
    import TuckSrc from './examples/tuck.svelte?raw';
    import UploadProgress from './examples/upload-progress.svelte';
    import UploadProgressSrc from './examples/upload-progress.svelte?raw';
    import {
        type AttachmentMaxFiles,
        type AttachmentSettings,
        attachmentCode,
        attachmentDefaults,
        changedAttachmentProps
    } from './playground/playground';

    const meta = getComponentDocMeta('attachment');

    const maxFilesOptions: {
        value: AttachmentMaxFiles;
        label: string;
    }[] = [
        {
            value: '3',
            label: '3'
        },
        {
            value: '5',
            label: '5'
        },
        {
            value: 'none',
            label: 'None'
        }
    ];

    const variantOptions: {
        value: AttachmentVariant;
        label: string;
    }[] = [
        {
            value: 'tiles',
            label: 'Tiles'
        },
        {
            value: 'tuck',
            label: 'Tuck'
        }
    ];

    let settings = $state<AttachmentSettings>({
        ...attachmentDefaults
    });

    const heroCode = $derived(attachmentCode(settings));
    const changed = $derived(changedAttachmentProps(settings));
    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import type { AttachmentRejection } from '@sivir-ui/svelte/components/attachment';

    let files = $state<File[]>([]);

    function handleReject(rejections: AttachmentRejection[]) {
        console.log(rejections);
    }
<\/script>

<Attachment.Root
    bind:files
    accept="image/*,.pdf"
    maxFiles={3}
    maxSize={5 * 1024 * 1024}
    onReject={handleReject}
>
    <Attachment.Trigger>Choose files</Attachment.Trigger>
    <Attachment.List />
</Attachment.Root>`;

    const compositionCode = `<script lang="ts">
    import * as Attachment from '@sivir-ui/svelte/components/attachment';
    import type { AttachmentStatus } from '@sivir-ui/svelte/components/attachment';
    import { SvelteMap } from 'svelte/reactivity';

    let files = $state<File[]>([]);

    // Your upload code writes each file's status and progress here.
    const uploads = new SvelteMap<File, { status: AttachmentStatus; progress?: number }>();

    function startUpload(file: File) {
        uploads.set(file, { status: 'uploading', progress: 0 });
    }
<\/script>

<Attachment.Root bind:files>
    <Attachment.Trigger>Choose files</Attachment.Trigger>
    <Attachment.List>
        {#snippet children(file)}
            <Attachment.Item
                {file}
                status={uploads.get(file)?.status}
                progress={uploads.get(file)?.progress}
                onRetry={startUpload}
            >
                <Attachment.Preview />
                <Attachment.Name />
                <Attachment.Status />
                <Attachment.Retry />
                <Attachment.Remove />
            </Attachment.Item>
        {/snippet}
    </Attachment.List>
</Attachment.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Look">
        <PropRow label="Variant">
            <PropSegmented
                label="Variant"
                size="sm"
                options={variantOptions}
                bind:value={settings.variant}
            />
        </PropRow>
    </PropGroup>
    <PropGroup title="Limits">
        <PropSwitch label="Multiple" bind:checked={settings.multiple} />
        {#if settings.multiple}
            <PropRow label="Max files">
                <PropSegmented
                    label="Max files"
                    size="sm"
                    options={maxFilesOptions}
                    bind:value={settings.maxFiles}
                />
            </PropRow>
        {/if}
    </PropGroup>
    <PropGroup title="Behavior">
        <PropSwitch label="Add on paste" bind:checked={settings.addOnPaste} />
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Choose, drop, or paste files, and see what is in them before you send. Images, text,
                and tables show their content. Attachment does not upload; your app does.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero {settings} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Bind <Typography.InlineCode>files</Typography.InlineCode> on Root to read the selected
            <Typography.InlineCode>File</Typography.InlineCode>
            objects. They arrive from the picker, a drop anywhere on Root, or a paste into a focused
            field inside it; set
            <Typography.InlineCode>{'addOnPaste={false}'}</Typography.InlineCode>
            to handle pastes yourself. Duplicates and files that break
            <Typography.InlineCode>accept</Typography.InlineCode>,
            <Typography.InlineCode>maxSize</Typography.InlineCode>, or
            <Typography.InlineCode>maxFiles</Typography.InlineCode>
            go to
            <Typography.InlineCode>onReject</Typography.InlineCode>
            instead. While files are dragged over Root, the list shows where they will land, or why
            they can't. Your app owns uploading.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="composition" title="Composition">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>List</Typography.InlineCode>
            renders a default
            <Typography.InlineCode>Item</Typography.InlineCode>
            for each file. Pass a
            <Typography.InlineCode>children</Typography.InlineCode>
            snippet to render your own item, which receives the file. An
            <Typography.InlineCode>Item</Typography.InlineCode>
            without children renders
            <Typography.InlineCode>Preview</Typography.InlineCode>,
            <Typography.InlineCode>Name</Typography.InlineCode>,
            <Typography.InlineCode>Status</Typography.InlineCode>,
            <Typography.InlineCode>Retry</Typography.InlineCode>, and
            <Typography.InlineCode>Remove</Typography.InlineCode>. Compose them yourself to omit or
            replace one. <Typography.InlineCode>Preview</Typography.InlineCode> takes children when
            you have your own thumbnail.
        </Typography.Text>
        <CodeBlock code={compositionCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Inside a root,
            <Typography.InlineCode>Remove</Typography.InlineCode>
            removes the file from the bound list and moves focus to a neighboring file, or back to
            the trigger when the list empties. Pass
            <Typography.InlineCode>onRemove</Typography.InlineCode>
            to an item to handle removal yourself. Items animate in and out and the list reflows,
            using the theme's motion tokens. Reduced motion turns the animation off.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Without a root, pass <Typography.InlineCode>files</Typography.InlineCode> to
            <Typography.InlineCode>List</Typography.InlineCode>
            to show files that were already sent. While you drag, the list renders
            <Typography.InlineCode>Drop</Typography.InlineCode>
            where the files will land. A root without a list has
            <Typography.InlineCode>data-state="dragging"</Typography.InlineCode>
            for your own drop target.
        </Typography.Text>
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="upload-progress" title="Upload progress">
            <Typography.Text variant="supporting">
                Pass each item its <Typography.InlineCode>status</Typography.InlineCode> and
                <Typography.InlineCode>progress</Typography.InlineCode>. The cover on the preview
                lifts as the file uploads.
                <Typography.InlineCode>onRetry</Typography.InlineCode>
                adds a retry button to a failed file.
            </Typography.Text>
            <ComponentPreview code={UploadProgressSrc}>
                <UploadProgress />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="sent" title="Sent files">
            <Typography.Text variant="supporting">
                Place a list with <Typography.InlineCode>files</Typography.InlineCode> before
                <Typography.InlineCode>Message.Content</Typography.InlineCode>. The previews grow,
                and nothing can be removed.
            </Typography.Text>
            <ComponentPreview code={SentSrc}>
                <Sent />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="tuck" title="Tuck">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>variant="tuck"</Typography.InlineCode>
                slides the files behind the edge below them. Place the list directly before
                <Typography.InlineCode>Composer.Card</Typography.InlineCode>
                or
                <Typography.InlineCode>Message.Content</Typography.InlineCode>, not inside it. A
                card rises as its file uploads, and pointing at one shows its name.
            </Typography.Text>
            <ComponentPreview code={TuckSrc}>
                <Tuck />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="drop-zone" title="Drop zone">
            <Typography.Text variant="supporting">
                Style your own target from the
                <Typography.InlineCode>data-state</Typography.InlineCode>
                on Root.
            </Typography.Text>
            <ComponentPreview code={DropZoneSrc}>
                <DropZone />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="rejections" title="Rejections">
            <Typography.Text variant="supporting">
                Each rejection carries a typed <Typography.InlineCode>code</Typography.InlineCode>
                and a readable <Typography.InlineCode>reason</Typography.InlineCode>
                to show next to the trigger.
            </Typography.Text>
            <ComponentPreview code={RejectionsSrc}>
                <Rejections />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
