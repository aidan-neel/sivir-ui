<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { TagInputVariant } from '@sivir-ui/svelte/components/tag-input';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import {
        ComponentPreview,
        InstallCommand,
        PreviewExamples,
        PreviewMorph,
        PreviewOptions,
        PropGroup,
        PropRow,
        PropSwitch
    } from '#lib/components/docs/index.js';
    import Controlled from './examples/controlled.svelte';
    import ControlledSrc from './examples/controlled.svelte?raw';
    import Hero from './examples/hero.svelte';
    import MaxTags from './examples/max-tags.svelte';
    import MaxTagsSrc from './examples/max-tags.svelte?raw';
    import Validation from './examples/validation.svelte';
    import ValidationSrc from './examples/validation.svelte?raw';
    import {
        changedTagInputProps,
        type TagInputDelimiters,
        type TagInputMax,
        type TagInputSettings,
        tagInputCode,
        tagInputContent,
        tagInputDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('tag-input');

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const variantOptions: Option<TagInputVariant>[] = [
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        }
    ];
    const maxOptions: Option<TagInputMax>[] = [
        {
            value: 'none',
            label: 'None'
        },
        {
            value: '3',
            label: '3'
        },
        {
            value: '5',
            label: '5'
        }
    ];
    const delimiterOptions: Option<TagInputDelimiters>[] = [
        {
            value: 'comma',
            label: 'Comma'
        },
        {
            value: 'space',
            label: 'Space'
        },
        {
            value: 'enter',
            label: 'Enter'
        }
    ];

    let settings = $state<TagInputSettings>({
        example: 'topics',
        ...tagInputDefaults
    });
    let tagsByExample = $state({
        topics: [...tagInputContent.topics.tags],
        emails: [...tagInputContent.emails.tags],
        channels: [...tagInputContent.channels.tags]
    });

    const heroCode = $derived(tagInputCode(settings));
    const changed = $derived(changedTagInputProps(settings));
    const morphKey = $derived(
        [
            settings.example,
            settings.variant,
            settings.label,
            settings.description,
            settings.error,
            settings.disabled
        ].join('-')
    );

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as TagInput from '@sivir-ui/svelte/components/tag-input';

    let tags = $state(['svelte']);
<\/script>

<TagInput.Root bind:tags label="Topics">
    <TagInput.List />
    <TagInput.Input placeholder="Add a topic…" />
</TagInput.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroControls()}
    <PreviewOptions label="Variant" options={variantOptions} bind:value={settings.variant} />
{/snippet}

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Label" bind:checked={settings.label} />
        <PropSwitch label="Description" bind:checked={settings.description} />
        <PropSwitch label="Error" bind:checked={settings.error} />
    </PropGroup>
    <PropGroup title="State">
        <PropSwitch label="Disabled" bind:checked={settings.disabled} />
        <PropSwitch label="Required" bind:checked={settings.required} />
    </PropGroup>
    <PropGroup title="Behavior">
        <PropRow label="Max">
            <PreviewExamples label="Max" size="sm" options={maxOptions} bind:value={settings.max} />
        </PropRow>
        <PropRow label="Delimiters">
            <PreviewExamples
                label="Delimiters"
                size="sm"
                options={delimiterOptions}
                bind:value={settings.delimiters}
            />
        </PropRow>
        <PropSwitch label="Allow duplicates" bind:checked={settings.allowDuplicates} />
        <PropSwitch label="Add on blur" bind:checked={settings.addOnBlur} />
        <PropSwitch label="Add on paste" bind:checked={settings.addOnPaste} />
    </PropGroup>
{/snippet}

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <!-- ─── Header ────────────────────────────────────────────────── -->
    <header class="flex items-start justify-between gap-4">
        <div>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-2xl">
                Enter or a comma adds the draft as a tag, and Backspace in an empty field removes
                the last one. Pasting text separated by commas, semicolons, or new lines adds each
                part.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview
            code={heroCode}
            {changed}
            controls={heroControls}
            props={heroProps}
            swapKey="playground"
        >
            <PreviewMorph key={morphKey}>
                <div class="w-[min(28rem,calc(100vw-5rem))]">
                    <Hero {settings} bind:tags={tagsByExample[settings.example]} />
                </div>
            </PreviewMorph>
        </ComponentPreview>
    </section>

    <!-- ─── Installation ──────────────────────────────────────────── -->
    <section id="installation" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Installation</Typography.H2>
        <InstallCommand command={meta.install.cli} />
    </section>

    <!-- ─── Usage ─────────────────────────────────────────────────── -->
    <section id="usage" class="scroll-mt-20 flex flex-col gap-4">
        <Typography.H2 class="docs-section-heading">Usage</Typography.H2>
        <Typography.Text variant="supporting">
            Bind <Typography.InlineCode>tags</Typography.InlineCode> on
            <Typography.InlineCode>Root</Typography.InlineCode>, and place
            <Typography.InlineCode>List</Typography.InlineCode>
            and <Typography.InlineCode>Input</Typography.InlineCode> inside it. Duplicates are
            rejected unless you set
            <Typography.InlineCode>allowDuplicates</Typography.InlineCode>. Set
            <Typography.InlineCode>name</Typography.InlineCode>
            to submit each tag with a form.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <div>
            <Typography.H2 class="docs-section-heading">Examples</Typography.H2>
        </div>

        <div id="controlled" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Responding to changes</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>onAdd</Typography.InlineCode>
                and
                <Typography.InlineCode>onRemove</Typography.InlineCode>
                report single-tag edits;
                <Typography.InlineCode>onTagsChange</Typography.InlineCode>
                reports the whole list.
            </Typography.Text>
            <ComponentPreview code={ControlledSrc}>
                <div class="w-full max-w-md">
                    <Controlled />
                </div>
            </ComponentPreview>
        </div>

        <div id="validation" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Validation</Typography.H3>
            <Typography.Text variant="supporting">
                Return <Typography.InlineCode>false</Typography.InlineCode> or an error message from
                <Typography.InlineCode>validate</Typography.InlineCode>
                to reject a tag.
                <Typography.InlineCode>onReject</Typography.InlineCode>
                receives the reason; pass it to
                <Typography.InlineCode>error</Typography.InlineCode>
                to show it under the field.
            </Typography.Text>
            <ComponentPreview code={ValidationSrc}>
                <div class="w-full max-w-md">
                    <Validation />
                </div>
            </ComponentPreview>
        </div>

        <div id="max-tags" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Limiting tags</Typography.H3>
            <Typography.Text variant="supporting">
                <Typography.InlineCode>max</Typography.InlineCode>
                caps the list. Extra tags are rejected with the code
                <Typography.InlineCode>max-tags</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={MaxTagsSrc}>
                <div class="w-full max-w-md">
                    <MaxTags />
                </div>
            </ComponentPreview>
        </div>
    </section>
</div>
