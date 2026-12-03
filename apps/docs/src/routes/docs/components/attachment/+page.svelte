<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PropGroup,
        PropRow,
        PropSegmented,
        PropSwitch
    } from '#lib/components/docs/index.js';

    import ComposerExample from './examples/composer.svelte';
    import ComposerExampleSrc from './examples/composer.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Rejections from './examples/rejections.svelte';
    import RejectionsSrc from './examples/rejections.svelte?raw';
    import StatusVariants from './examples/status-variants.svelte';
    import StatusVariantsSrc from './examples/status-variants.svelte?raw';
    import UploadProgress from './examples/upload-progress.svelte';
    import UploadProgressSrc from './examples/upload-progress.svelte?raw';
    import {
        type AttachmentMaxFiles,
        type AttachmentSettings,
        attachmentCode,
        attachmentDefaults,
        attachmentMaxFiles,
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
<\/script>

<Attachment.Root bind:files>
    <Attachment.Trigger>Choose files</Attachment.Trigger>
    <Attachment.List>
        {#snippet children(file)}
            <Attachment.Item
                {file}
                status={uploads.get(file)?.status}
                progress={uploads.get(file)?.progress}
            >
                <Attachment.Preview />
                <Attachment.Name />
                <Attachment.Status />
                <Attachment.Remove />
            </Attachment.Item>
        {/snippet}
    </Attachment.List>
</Attachment.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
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

<div data-docs-page class="flex flex-col gap-10">
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Users choose, drop, or paste files, and each accepted file appears as a card with a
                preview and a remove button. Attachment does not upload; your app sends the files.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={heroCode} props={heroProps} {changed}>
            <Hero
                multiple={settings.multiple}
                maxFiles={attachmentMaxFiles(settings)}
                disabled={settings.disabled}
                addOnPaste={settings.addOnPaste}
            />
        </ComponentPreview>
    </section>

    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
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
            instead, and the drag overlay explains a rule the browser can check before the drop.
            Your app owns uploading.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <section id="composition" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Composition</Typography.H2>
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
            <Typography.InlineCode>Status</Typography.InlineCode>, and
            <Typography.InlineCode>Remove</Typography.InlineCode>. Compose them yourself to omit,
            reorder, or add controls; extra children sit beside the remove button.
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
            The list is a grid that fits as many columns of at least 14rem as the space allows and
            falls back to one column on narrow screens. Add
            <Typography.InlineCode>grid-cols-1</Typography.InlineCode>
            to its class for full-width rows.
        </Typography.Text>
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="upload-progress" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Upload progress</Typography.H3>
            <Typography.Text variant="supporting">
                Keep upload state in a map keyed by file and pass each item its
                <Typography.InlineCode>status</Typography.InlineCode>
                and
                <Typography.InlineCode>progress</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={UploadProgressSrc}>
                <UploadProgress />
            </ComponentPreview>
        </div>

        <div id="rejections" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Rejections</Typography.H3>
            <Typography.Text variant="supporting">
                Each rejection carries a typed
                <Typography.InlineCode>code</Typography.InlineCode>
                and a readable
                <Typography.InlineCode>reason</Typography.InlineCode>
                to show next to the trigger.
            </Typography.Text>
            <ComponentPreview code={RejectionsSrc}>
                <Rejections />
            </ComponentPreview>
        </div>

        <div id="composer" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">In a composer</Typography.H3>
            <Typography.Text variant="supporting">
                Place Attachment.List directly before Composer.Input to show files as chips on the
                prompt's first line.
            </Typography.Text>
            <ComponentPreview code={ComposerExampleSrc}>
                <ComposerExample />
            </ComponentPreview>
        </div>

        <div id="status-variants" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Upload status</Typography.H3>
            <Typography.Text variant="supporting">
                Render standalone items outside a root when another part of your interface owns the
                file list.
            </Typography.Text>
            <ComponentPreview code={StatusVariantsSrc}>
                <StatusVariants />
            </ComponentPreview>
        </div>
    </section>
</div>
