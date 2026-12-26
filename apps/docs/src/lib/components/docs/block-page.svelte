<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import type { Snippet } from 'svelte';
    import type { BlockFile } from '#lib/block-sources.js';
    import type { Block } from '#lib/blocks.js';
    import type { ComponentSlug } from '#lib/component-anatomy.js';
    import { sanitizeComponent } from '#lib/components.js';
    import { resolve } from '$app/paths';
    import BlockInstall from './block-install.svelte';
    import BlockPreview from './block-preview.svelte';
    import DocsSection from './docs-section.svelte';

    let {
        block,
        files,
        builtWith,
        hint,
        usage,
        sourceNote = 'The files the CLI writes.'
    }: {
        block: Block;
        files: BlockFile[];
        builtWith: { slug: ComponentSlug; role: string }[];
        hint?: Snippet;
        usage: Snippet;
        sourceNote?: string;
    } = $props();

    const sourceTabs = $derived(
        files
            .filter((file) => {
                return !file.name.endsWith('-logo.svelte');
            })
            .map((file) => {
                return {
                    label: file.name,
                    value: file.name,
                    lang: file.lang,
                    code: file.code
                };
            })
    );
</script>

<svelte:head>
    <title>Sivir · {block.title} block</title>
    <meta name="description" content={block.description} />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1 class="m-0">{block.title}</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                {block.description}
            </Typography.Text>
        </header>

        <section aria-label="Preview" class="flex flex-col gap-3">
            <BlockPreview {block} />
            {#if hint}
                <Typography.Text variant="supporting"> {@render hint()} </Typography.Text>
            {/if}
        </section>
    </div>

    <DocsSection id="installation" title="Installation">
        <BlockInstall slug={block.slug} />
    </DocsSection>

    <DocsSection id="usage" title="Usage"> {@render usage()} </DocsSection>

    <DocsSection id="source" title="Source">
        <Typography.Text variant="supporting">{sourceNote}</Typography.Text>
        <div class="[&_[data-ui=code-block-trigger]]:whitespace-nowrap">
            <CodeBlock tabs={sourceTabs} />
        </div>
    </DocsSection>

    <DocsSection id="built-with" title="Built with">
        <ul class="m-0 flex list-none flex-col gap-3 p-0">
            {#each builtWith as item (item.slug)}
                <li class="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
                    <a
                        href={resolve(`/docs/components/${item.slug}` as '/docs/components/button')}
                        class="w-40 shrink-0 text-sm font-label text-foreground underline-offset-4 hover:underline"
                    >
                        {sanitizeComponent(item.slug)}
                    </a>
                    <Typography.Text variant="supporting">{item.role}</Typography.Text>
                </li>
            {/each}
        </ul>
    </DocsSection>
</div>
