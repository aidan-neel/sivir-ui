<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand,
        PreviewOptions
    } from '#lib/components/docs/index.js';
    import ComposerFooter from './examples/composer-footer.svelte';
    import ComposerFooterSrc from './examples/composer-footer.svelte?raw';
    import CustomRows from './examples/custom-rows.svelte';
    import CustomRowsSrc from './examples/custom-rows.svelte?raw';
    import Hero from './examples/hero.svelte';
    import ListOnly from './examples/list-only.svelte';
    import ListOnlySrc from './examples/list-only.svelte?raw';
    import {
        type ModelSelectorSettings,
        type ModelSelectorVariant,
        modelSelectorCode,
        modelSelectorDefaults
    } from './playground/playground';

    const meta = getComponentDocMeta('model-selector');

    const variantOptions: {
        value: ModelSelectorVariant;
        label: string;
    }[] = [
        {
            value: 'outline',
            label: 'Outline'
        },
        {
            value: 'secondary',
            label: 'Secondary'
        },
        {
            value: 'ghost',
            label: 'Ghost'
        }
    ];

    let settings = $state<ModelSelectorSettings>({
        ...modelSelectorDefaults
    });

    const heroCode = $derived(modelSelectorCode(settings));

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as ModelSelector from '@sivir-ui/svelte/components/model-selector';
    import { ClaudeLogo, GeminiLogo } from './logos';

    const models = [
        {
            value: 'claude-opus-5.6',
            name: 'Claude Opus 5.6',
            provider: 'Anthropic',
            icon: ClaudeLogo,
            facts: [{ label: 'Context', value: '1M' }],
            efforts: [
                { value: 'low', label: 'Low' },
                { value: 'high', label: 'High' }
            ]
        },
        { value: 'gemini-helium', name: 'Gemini Helium', provider: 'Google', icon: GeminiLogo }
    ];

    let value = $state('claude-opus-5.6');
    let effort = $state('high');
    let favorites = $state([]);
<\/script>

<ModelSelector.Root {models} bind:value bind:effort bind:favorites />`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

{#snippet variantControl()}
    <PreviewOptions label="Trigger" options={variantOptions} bind:value={settings.variant} />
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
                Picks an AI model from a searchable list. The card beside the list describes the
                highlighted model and sets its effort.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={heroCode} controls={variantControl}>
                <Hero variant={settings.variant} />
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            <Typography.InlineCode>models</Typography.InlineCode>
            is the only required prop. Each model needs a
            <Typography.InlineCode>value</Typography.InlineCode>, a
            <Typography.InlineCode>name</Typography.InlineCode>, and a
            <Typography.InlineCode>provider</Typography.InlineCode>, which groups the list. Choosing
            a model closes the picker; moving the effort slider keeps it open, and also chooses the
            highlighted model. When a model lacks the current effort level, its middle level is
            used. <Typography.InlineCode>icon</Typography.InlineCode> takes any component, so bring
            your providers’ logos.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Focus stays in the search field. <Shortcut shortcut="up" /> and
            <Shortcut shortcut="down" />
            move through the models,
            <Shortcut shortcut="enter" />
            chooses one, and <Shortcut shortcut="tab" />
            reaches the filters, the star, and the slider. Save
            <Typography.InlineCode>favorites</Typography.InlineCode>
            yourself in
            <Typography.InlineCode>onFavoritesChange</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="composer-footer" title="In a composer">
            <Typography.Text variant="supporting">
                Use a <Typography.InlineCode>ghost</Typography.InlineCode> trigger in
                Composer.Footer and open upward with
                <Typography.InlineCode>placement="top-end"</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={ComposerFooterSrc.replace('#lib/logos/index.js', './logos')}>
                <ComposerFooter />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="list-only" title="List only">
            <Typography.Text variant="supporting">
                Leave out Providers and Detail for a short list with nothing to compare.
            </Typography.Text>
            <ComponentPreview code={ListOnlySrc}>
                <ListOnly />
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="custom-rows" title="Custom rows">
            <Typography.Text variant="supporting">
                List passes the filtered <Typography.InlineCode>groups</Typography.InlineCode> to
                its snippet, and Item passes its model. Set
                <Typography.InlineCode>disabled</Typography.InlineCode>
                on a model that cannot be chosen.
            </Typography.Text>
            <ComponentPreview code={CustomRowsSrc}>
                <CustomRows />
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
