<script lang="ts">
    import { Markdown } from '@sivir-ui/svelte/components/markdown';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { changelogDocsMarkdown } from '#lib/changelog.js';

    const content = changelogDocsMarkdown();
</script>

<svelte:head>
    <title>Sivir · Changelog</title>
    <meta name="description" content="Release notes for each @sivir-ui/svelte version." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <header>
        <Typography.H1 class="m-0">Changelog</Typography.H1>
        <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
            Release notes for each @sivir-ui/svelte version, newest first. An LLM generates them.
            Each version is also published as Markdown at /changelog/&lt;version&gt;.md.
        </Typography.Text>
    </header>

    <section id="releases" class="scroll-mt-20">
        <Markdown
            {content}
            class="[&_h2]:mt-16 [&_h2]:mb-3.5 [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-[15px] [&_h3]:leading-6 [&_h3]:[font-weight:600] [&_h2+h3]:mt-0 [&_li]:max-w-[68ch]"
        />
    </section>
</div>
