<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DocsSection from '#lib/components/docs/docs-section.svelte';
    import DocsSubsection from '#lib/components/docs/docs-subsection.svelte';
    import TermList from '#lib/components/docs/guides/term-list.svelte';
    import ThemePicker from '#lib/components/docs/guides/theme-picker.svelte';
    import TokenTable from '#lib/components/docs/guides/token-table.svelte';
    import { subheadingClass } from '#lib/components/docs/heading.js';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { themeInstallCommand } from '#lib/theme-registry.js';
    import { resolve } from '$app/paths';
    import type { PageProps } from './$types';
    import {
        chromeFlags,
        classExample,
        dataUiExample,
        overrideCss,
        sourceExample,
        themeFields,
        themeImport,
        themeJson
    } from './samples';

    const linkClass = 'text-foreground underline underline-offset-2';
    const rowClass =
        'grid gap-3 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:items-start md:gap-8';

    let { data }: PageProps = $props();

    let preset = $state('sivir');
</script>

<svelte:head>
    <title>Sivir · Theming</title>
    <meta
        name="description"
        content="Theme and style Sivir UI with presets, CSS variables, classes, and data-ui selectors."
    />
    <svelte:element this={'style'}>{data.stageCss}</svelte:element>
</svelte:head>

{#snippet option(title: string, text: string, code: string, lang: 'svelte' | 'css' | 'shell')}
    <div class={rowClass}>
        <div>
            <h3 class={subheadingClass}>{title}</h3>
            <p class="m-0 mt-1 text-[14px] leading-[22px] text-foreground-muted">{text}</p>
        </div>
        <CodeBlock {code} {lang} copy="overlay" />
    </div>
{/snippet}

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1 class="m-0">Theming</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Every component takes its color, type, shape and motion from CSS variables. Start
                from a preset, or change only the variables you need.
            </Typography.Text>
        </header>

        <section id="built-in-presets" class="flex scroll-mt-20 flex-col gap-6">
            <h2 class="docs-section-heading sr-only">Presets</h2>
            <ThemePicker bind:slug={preset} />
            <InstallCommand
                command={themeInstallCommand(preset)}
                source="docs"
                class="bg-secondary/60"
            />
        </section>
    </div>

    <DocsSection id="install-a-preset" title="Install a preset">
        <Typography.Text variant="supporting">
            The command above writes
            <Typography.InlineCode>theme.css</Typography.InlineCode>
            into a CLI project. Import it after
            <Typography.InlineCode>ui.css</Typography.InlineCode>.
        </Typography.Text>
        <CodeBlock code={themeImport} lang="css" copy="overlay" />
        <Typography.Text variant="supporting">
            Using the package? Copy a preset’s CSS from the
            <a class={linkClass} href={resolve('/themes')}>themes page</a>. It also lists themes
            other people have published, which install by name the same way.
        </Typography.Text>
    </DocsSection>

    <DocsSection id="override-tokens" title="Change a variable">
        <Typography.Text variant="supporting">
            Set it in your own CSS after the Sivir import. Light values go in
            <Typography.InlineCode>@theme</Typography.InlineCode>
            and dark values under
            <Typography.InlineCode>.dark</Typography.InlineCode>. CLI projects import
            <Typography.InlineCode>src/lib/sivir/ui.css</Typography.InlineCode>
            instead.
        </Typography.Text>
        <CodeBlock code={overrideCss} lang="css" copy="overlay" />
    </DocsSection>

    <DocsSection id="useful-tokens" title="Variables">
        <TokenTable values={data.tokenValues} />
    </DocsSection>

    <DocsSection id="dark-mode" title="Dark mode">
        <Typography.Text variant="supporting">
            Add a <Typography.InlineCode>.dark</Typography.InlineCode> class to
            <Typography.InlineCode>&lt;html&gt;</Typography.InlineCode>. Sivir reads the class but
            never sets it.
        </Typography.Text>
    </DocsSection>

    <DocsSection id="style-one-component" title="Style one component">
        <div class="flex flex-col gap-8">
            {@render option(
            'One instance',
            'Pass Tailwind utilities or your own classes.',
            classExample,
            'svelte'
        )}
            {@render option(
            'Every instance',
            'Select on data-ui, and on data-variant or data-size where a component sets them.',
            dataUiExample,
            'css'
        )}
            {@render option(
            'Markup and behavior',
            'With the CLI, the component’s files are in your project to edit.',
            sourceExample,
            'shell'
        )}
        </div>
    </DocsSection>

    <DocsSection id="theme-studio" title="Studio">
        <Typography.Text variant="supporting">
            <a class={linkClass} href={resolve('/studio')}>Studio</a>
            edits a theme visually and exports it as CSS or JSON. Your draft stays in this browser
            until you publish it to the themes page.
        </Typography.Text>
        <Typography.Text variant="supporting">
            Only the browser that published a theme can update or remove it. To start from an
            existing theme, open
            <Typography.InlineCode>/studio?theme=&lt;slug&gt;</Typography.InlineCode>.
        </Typography.Text>
    </DocsSection>

    <DocsSection id="theme-json" title="Theme JSON">
        <Typography.Text variant="supporting">
            Studio, the CLI and the themes page all read this format.
            <Typography.InlineCode>foundation</Typography.InlineCode>,
            <Typography.InlineCode>typography</Typography.InlineCode>,
            <Typography.InlineCode>tokens</Typography.InlineCode>
            and
            <Typography.InlineCode>chrome</Typography.InlineCode>
            are optional.
        </Typography.Text>
        <CodeBlock code={themeJson} lang="json" copy="overlay" />
        <TermList items={themeFields} />
        <DocsSubsection id="chrome-options" title="Chrome options">
            <TermList items={chromeFlags} />
        </DocsSubsection>
    </DocsSection>
</div>
