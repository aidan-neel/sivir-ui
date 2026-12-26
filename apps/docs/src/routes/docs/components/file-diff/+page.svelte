<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import type { FileDiffTheme } from '@sivir-ui/svelte/components/file-diff';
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
    import CommandRow from '#lib/components/install-command.svelte';
    import { addCommand } from '#lib/package-manager.svelte.js';
    import Compound from './examples/compound.svelte';
    import CompoundSrc from './examples/compound.svelte?raw';
    import Hero from './examples/hero.svelte';
    import Stacked from './examples/stacked.svelte';
    import StackedSrc from './examples/stacked.svelte?raw';
    import WithoutLineNumbers from './examples/without-line-numbers.svelte';
    import WithoutLineNumbersSrc from './examples/without-line-numbers.svelte?raw';
    import {
        changedFileDiffProps,
        type FileDiffSettings,
        fileDiffCode,
        fileDiffDefaults
    } from './playground/playground';

    type Option<T extends string> = {
        value: T;
        label: string;
    };

    const meta = getComponentDocMeta('file-diff');

    const themeOptions: Option<FileDiffTheme>[] = [
        {
            value: 'sivir',
            label: 'Sivir'
        },
        {
            value: 'custom',
            label: 'Custom'
        }
    ];

    let settings = $state<FileDiffSettings>({
        ...fileDiffDefaults
    });

    const heroCode = $derived(fileDiffCode(settings));
    const changed = $derived(changedFileDiffProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import type { FileDiffLine } from '@sivir-ui/svelte/components/file-diff';
    import * as FileDiff from '@sivir-ui/svelte/components/file-diff';

    const diff: FileDiffLine[] = [
        {
            type: 'context',
            oldLineNumber: 12,
            newLineNumber: 12,
            content: 'export function getToken() {'
        },
        { type: 'remove', oldLineNumber: 13, content: '  return localStorage.token;' },
        { type: 'add', newLineNumber: 13, content: '  return cookies.get("session");' },
        { type: 'context', oldLineNumber: 14, newLineNumber: 14, content: '}' }
    ];
<\/script>

<FileDiff.Root file="src/auth.ts" lang="ts" {diff} />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Appearance">
        <PropRow label="Theme">
            <PropSegmented label="Theme" options={themeOptions} bind:value={settings.theme} />
        </PropRow>
        <PropSwitch label="Line numbers" bind:checked={settings.showLineNumbers} />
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
                Rows are highlighted with highlight.js in a built-in GitHub palette. Set
                theme="custom" to drop those colors and load your own highlight.js stylesheet.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <div class="w-full max-w-2xl">
                    <Hero showLineNumbers={settings.showLineNumbers} theme={settings.theme} />
                </div>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
        <Typography.Text variant="supporting">
            The component needs
            <Typography.InlineCode>highlight.js</Typography.InlineCode>. The add command offers to
            install it when it's missing. To install it yourself, run:
        </Typography.Text>
        <CommandRow command={addCommand('highlight.js')} source="docs" class="bg-secondary/60" />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Pass a <Typography.InlineCode>diff</Typography.InlineCode> array and Root renders the
            top bar and every row. The addition and deletion counts come from the
            <Typography.InlineCode>add</Typography.InlineCode>
            and
            <Typography.InlineCode>remove</Typography.InlineCode>
            lines unless you pass
            <Typography.InlineCode>additions</Typography.InlineCode>
            and
            <Typography.InlineCode>deletions</Typography.InlineCode>.
            <Typography.InlineCode>lang</Typography.InlineCode>
            takes a highlight.js language name or a common alias such as
            <Typography.InlineCode>ts</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="compound" title="Composed parts">
            <Typography.Text variant="supporting">
                Leave out <Typography.InlineCode>diff</Typography.InlineCode>, compose the parts
                yourself, and pass <Typography.InlineCode>additions</Typography.InlineCode> and
                <Typography.InlineCode>deletions</Typography.InlineCode>
                for the counts.
            </Typography.Text>
            <ComponentPreview code={CompoundSrc}>
                <div class="w-full max-w-2xl">
                    <Compound />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="without-line-numbers" title="Without line numbers">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>{'showLineNumbers={false}'}</Typography.InlineCode> to
                hide both gutters; the + and − column keeps changes readable without color.
            </Typography.Text>
            <ComponentPreview code={WithoutLineNumbersSrc}>
                <div class="w-full max-w-2xl">
                    <WithoutLineNumbers />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="stacked" title="Stacked files">
            <Typography.Text variant="supporting">
                Render one Root per file, as in a pull request, each with its own language and
                counts.
            </Typography.Text>
            <ComponentPreview code={StackedSrc}>
                <div class="w-full max-w-2xl">
                    <Stacked />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
