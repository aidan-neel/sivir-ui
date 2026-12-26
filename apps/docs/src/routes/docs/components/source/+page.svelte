<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import {
        ComponentPreview,
        DocsSection,
        DocsSubsection,
        InstallCommand
    } from '#lib/components/docs/index.js';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Multiple from './examples/multiple.svelte';
    import MultipleSrc from './examples/multiple.svelte?raw';
    import NoIcon from './examples/no-icon.svelte';
    import NoIconSrc from './examples/no-icon.svelte?raw';
    import Sites from './examples/sites.svelte';
    import SitesSrc from './examples/sites.svelte?raw';

    const meta = getComponentDocMeta('source');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Source from '@sivir-ui/svelte/components/source';
<\/script>

<p>
    If you build one,
    <Source.Root href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/">
        <Source.Claim>focus has to move into it when it opens</Source.Claim>.
        <Source.Icon src="/favicons/w3.org.png" />
        <Source.Content>
            <Source.Item href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/">
                <Source.Icon src="/favicons/w3.org.png" />
                <Source.Label>w3.org</Source.Label>
                <Source.Title>Dialog (Modal) Pattern</Source.Title>
                <Source.Quote>
                    When a dialog opens, focus moves to an element inside the dialog.
                </Source.Quote>
            </Source.Item>
        </Source.Content>
    </Source.Root>
</p>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

<svelte:head>
    <title>{meta.pageTitle}</title>
    <meta name="description" content={meta.summary} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1>{meta.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Underlines the words a page supports, followed by the site’s icon. Point at them to
                read the passages the model used.
            </Typography.Text>
        </header>

        <section id="hero" class="scroll-mt-20">
            <ComponentPreview code={HeroSrc}>
                <div class="max-w-xl">
                    <Hero />
                </div>
            </ComponentPreview>
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <InstallCommand slug={meta.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage">
        <Typography.Text variant="supporting">
            Put <Typography.InlineCode>Root</Typography.InlineCode> in the paragraph, around the
            claim. It is a link, so <Typography.InlineCode>href</Typography.InlineCode> is required,
            and web addresses open in a new tab unless you set
            <Typography.InlineCode>target</Typography.InlineCode>.
            <Typography.InlineCode>Claim</Typography.InlineCode>
            underlines the supported words. Leave the full stop outside it, then add an
            <Typography.InlineCode>Icon</Typography.InlineCode>.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Hovering or focusing the claim opens
            <Typography.InlineCode>Content</Typography.InlineCode>. Give it an
            <Typography.InlineCode>Item</Typography.InlineCode>
            for the page, with each passage you relied on in its own
            <Typography.InlineCode>Quote</Typography.InlineCode>. Quote the page word for word. When
            you only have a summary, use
            <Typography.InlineCode>Description</Typography.InlineCode>
            instead.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </DocsSection>

    <DocsSection id="examples" title="Examples">
        <DocsSubsection id="several-pages" title="Several pages for one claim">
            <Typography.Text variant="supporting">
                Add an icon for each page and a
                <Typography.InlineCode>Pager</Typography.InlineCode>
                to the card. The arrow keys also change the page while the claim has focus, and the
                claim links to the page on show. Without a Pager the card lists every page.
            </Typography.Text>
            <ComponentPreview code={MultipleSrc}>
                <div class="max-w-xl">
                    <Multiple />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="no-icon" title="Without an icon">
            <Typography.Text variant="supporting">
                A globe shows when <Typography.InlineCode>src</Typography.InlineCode> is missing or
                does not load.
            </Typography.Text>
            <ComponentPreview code={NoIconSrc}>
                <div class="max-w-xl">
                    <NoIcon />
                </div>
            </ComponentPreview>
        </DocsSubsection>

        <DocsSubsection id="sites" title="Pages that were read">
            <Typography.Text variant="supporting">
                Without a <Typography.InlineCode>Claim</Typography.InlineCode>, a source is its icon
                and a <Typography.InlineCode>Label</Typography.InlineCode>. Use it to list what was
                read, such as in a <Typography.InlineCode>Reasoning.Step</Typography.InlineCode>.
            </Typography.Text>
            <ComponentPreview code={SitesSrc}>
                <div class="max-w-xl">
                    <Sites />
                </div>
            </ComponentPreview>
        </DocsSubsection>
    </DocsSection>
</div>
