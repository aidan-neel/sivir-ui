<script lang="ts">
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
    import CommandRow from '#lib/components/install-command.svelte';
    import { addCommand } from '#lib/package-manager.svelte.js';
    import CopyInline from './examples/copy-inline.svelte';
    import CopyInlineSrc from './examples/copy-inline.svelte?raw';
    import CopyOverlay from './examples/copy-overlay.svelte';
    import CopyOverlaySrc from './examples/copy-overlay.svelte?raw';
    import CustomActions from './examples/custom-actions.svelte';
    import CustomActionsSrc from './examples/custom-actions.svelte?raw';
    import Hero from './examples/hero.svelte';
    import LineNumbers from './examples/line-numbers.svelte';
    import LineNumbersSrc from './examples/line-numbers.svelte?raw';
    import MultiLanguage from './examples/multi-language.svelte';
    import MultiLanguageSrc from './examples/multi-language.svelte?raw';
    import Single from './examples/single.svelte';
    import SingleSrc from './examples/single.svelte?raw';

    import {
        type CodeBlockSettings,
        changedCodeBlockProps,
        codeBlockCode,
        codeBlockCopyOptions,
        codeBlockDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('code-block');

    let settings = $state<CodeBlockSettings>({
        ...codeBlockDefaults
    });

    const heroCode = $derived(codeBlockCode(settings));
    const changed = $derived(changedCodeBlockProps(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block, and Vite's dependency scan would resolve the unescaped highlight.js import.
    const usageCode = `<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';

    const python = 'print("Hello, world!")';
    const javascript = "console.log('Hello, world!');";
<\/script>

<CodeBlock code={javascript} lang="javascript" />

<CodeBlock
    value="javascript"
    tabs={[
        { label: 'Python', lang: 'python', code: python },
        { label: 'JavaScript', lang: 'javascript', code: javascript }
    ]}
/>`;

    const compositionCode = `<script lang="ts">
    import * as CodeBlock from '@sivir-ui/svelte/components/code-block';

    const code = "console.log('Hello, world!');";
<\/script>

<CodeBlock.Root value="js">
    <CodeBlock.Header>
        <CodeBlock.Actions />
    </CodeBlock.Header>
    <CodeBlock.Content value="js" {code} lang="javascript" />
</CodeBlock.Root>`;

    const customThemeCode = `<script lang="ts">
    \import 'highlight.js/styles/github-dark.css';
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';

    const code = 'const answer: number = 42;';
<\/script>

<CodeBlock {code} lang="typescript" theme="custom" />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet heroProps()}
    <PropGroup title="Content">
        <PropSwitch label="Line numbers" bind:checked={settings.showLineNumbers} />
    </PropGroup>
    <PropGroup title="Copy">
        <PropRow label="Placement">
            <PropSegmented
                label="Copy placement"
                options={codeBlockCopyOptions}
                bind:value={settings.copy}
                size="sm"
            />
        </PropRow>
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
                Use the shorthand with <Typography.InlineCode>code</Typography.InlineCode> or
                <Typography.InlineCode>tabs</Typography.InlineCode>, or compose Header, List,
                Actions, and Content yourself. Copy copies the raw source of the active tab.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} props={heroProps} {changed}>
                <Hero showLineNumbers={settings.showLineNumbers} copy={settings.copy} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
        <Typography.Text variant="supporting">
            The component depends on
            <Typography.InlineCode>highlight.js</Typography.InlineCode>. Install it if your project
            doesn't have it yet:
        </Typography.Text>
        <CommandRow command={addCommand('highlight.js')} source="docs" class="bg-secondary/60" />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Import <Typography.InlineCode>{'{ CodeBlock }'}</Typography.InlineCode> for the single
            component: pass <Typography.InlineCode>code</Typography.InlineCode> and
            <Typography.InlineCode>lang</Typography.InlineCode>
            for one snippet, or a
            <Typography.InlineCode>tabs</Typography.InlineCode>
            array for several. Root's
            <Typography.InlineCode>value</Typography.InlineCode>
            picks the open tab by matching each tab's
            <Typography.InlineCode>value</Typography.InlineCode>, which defaults to its
            <Typography.InlineCode>lang</Typography.InlineCode>. It is bindable and starts on the
            first tab.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            Import <Typography.InlineCode>* as CodeBlock</Typography.InlineCode> to compose
            <Typography.InlineCode>Root</Typography.InlineCode>,
            <Typography.InlineCode>Header</Typography.InlineCode>,
            <Typography.InlineCode>Actions</Typography.InlineCode>, and
            <Typography.InlineCode>Content</Typography.InlineCode>
            yourself, for example to add your own header actions.
            <Typography.InlineCode>CodeBlock</Typography.InlineCode>
            and
            <Typography.InlineCode>CodeBlock.Root</Typography.InlineCode>
            are the same component.
        </Typography.Text>
        <CodeBlock code={compositionCode} lang="svelte" copy="overlay" />
        <Typography.Text variant="supporting">
            The default theme colors tokens with GitHub light and GitHub dark, and theme presets set
            their own palette. To use a
            <Typography.InlineCode>highlight.js</Typography.InlineCode>
            theme instead, set
            <Typography.InlineCode>theme="custom"</Typography.InlineCode>
            and load its stylesheet. The component then skips its own token colors.
        </Typography.Text>
        <CodeBlock code={customThemeCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="single" title="Single snippet">
            <Typography.Text variant="supporting">
                Compose Root and Content for one snippet with the default header.
            </Typography.Text>
            <ComponentPreview code={SingleSrc}>
                <Single />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="multi-language" title="Multiple languages">
            <Typography.Text variant="supporting">
                Pass a <Typography.InlineCode>tabs</Typography.InlineCode> array to switch between
                languages.
            </Typography.Text>
            <ComponentPreview code={MultiLanguageSrc}>
                <MultiLanguage />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="line-numbers" title="Line numbers">
            <Typography.Text variant="supporting">
                Set <Typography.InlineCode>showLineNumbers</Typography.InlineCode> on Content to
                number each line.
            </Typography.Text>
            <ComponentPreview code={LineNumbersSrc}>
                <LineNumbers />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="custom-actions" title="Custom actions">
            <Typography.Text variant="supporting">
                Put your own buttons in Header's Actions next to the copy button.
            </Typography.Text>
            <ComponentPreview code={CustomActionsSrc}>
                <CustomActions />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="copy-overlay" title="Copy placement: overlay">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>copyPlacement="overlay"</Typography.InlineCode>
                pins the copy button to the top-right of the body, without a header.
            </Typography.Text>
            <ComponentPreview code={CopyOverlaySrc}>
                <CopyOverlay />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="copy-inline" title="Copy placement: inline">
            <Typography.Text variant="supporting">
                <Typography.InlineCode>copyPlacement="inline"</Typography.InlineCode>
                centers the copy button at the end of a single-line body.
            </Typography.Text>
            <ComponentPreview code={CopyInlineSrc}>
                <CopyInline />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
