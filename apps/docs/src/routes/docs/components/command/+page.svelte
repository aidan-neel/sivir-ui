<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { getComponentDocMeta } from '#lib/component-docs.js';
    import DocsPager from '#lib/components/docs/docs-pager.svelte';
    import { ComponentPreview, InstallCommand } from '#lib/components/docs/index.js';
    import Actions from './examples/actions.svelte';
    import ActionsSrc from './examples/actions.svelte?raw';
    import Hero from './examples/hero.svelte';
    import HeroSrc from './examples/hero.svelte?raw';
    import Navigation from './examples/navigation.svelte';
    import NavigationSrc from './examples/navigation.svelte?raw';

    const meta = getComponentDocMeta('command');

    // biome-ignore-start lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
    const usageCode = `<script lang="ts">
    import * as Command from '@sivir-ui/svelte/components/command';
    import { Shortcut } from '@sivir-ui/svelte/components/shortcut';

    let composing = $state(false);

    function createIssue() {
        composing = true;
    }
<\/script>

<Command.Root>
    <Command.Trigger>
        Search or jump to…
        <Shortcut shortcut="cmd+K" />
    </Command.Trigger>
    <Command.Content>
        <Command.Header>Commands</Command.Header>
        <Command.Search />
        <Command.Results>
            <Command.Group heading="Jump to">
                <Command.Item name="Inbox" href="/inbox">Inbox</Command.Item>
                <Command.Item name="Settings" href="/settings">Settings</Command.Item>
            </Command.Group>
            <Command.Group heading="Create">
                <Command.Item name="New issue" onclick={createIssue}>New issue</Command.Item>
            </Command.Group>
        </Command.Results>
        <Command.Footer>
            <Shortcut shortcut="enter" /> open
            <Shortcut shortcut="esc" /> close
        </Command.Footer>
    </Command.Content>
</Command.Root>`;
    // biome-ignore-end lint/suspicious/noUselessEscapeInString: an unescaped closing tag would end this script block.
</script>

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
                Fuzzy-matches items as you type. Arrow keys move the highlight, Enter runs the item,
                and choosing an item closes the palette.
            </Typography.Text>
        </div>
        <DocsPager />
    </header>

    <!-- ─── Hero Example ──────────────────────────────────────────── -->
    <section id="hero" class="scroll-mt-20 flex flex-col gap-4">
        <ComponentPreview code={HeroSrc}>
            <Hero />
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
            Each Item needs a <Typography.InlineCode>name</Typography.InlineCode> (or
            <Typography.InlineCode>value</Typography.InlineCode>) for search; run an action with
            <Typography.InlineCode>onclick</Typography.InlineCode>
            or navigate with
            <Typography.InlineCode>href</Typography.InlineCode>. Command registers no key binding,
            so put a Shortcut inside Command.Trigger to open it from the keyboard. Header and Footer
            add rows above the search and below the results that stay pinned while the results
            scroll, and your theme's surface paneling decides how the palette is framed.
        </Typography.Text>
        <CodeBlock code={usageCode} lang="svelte" copy="overlay" />
    </section>

    <!-- ─── Examples ──────────────────────────────────────────────── -->
    <section id="examples" class="scroll-mt-20 flex flex-col gap-10">
        <Typography.H2 class="docs-section-heading">Examples</Typography.H2>

        <div id="actions" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Run actions</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>onclick</Typography.InlineCode> to run an action; Header
                and Footer stay pinned while results scroll.
            </Typography.Text>
            <ComponentPreview code={ActionsSrc}>
                <Actions />
            </ComponentPreview>
        </div>

        <div id="navigation" class="scroll-mt-20 flex flex-col gap-3">
            <Typography.H3 class="docs-subsection-heading">Navigation</Typography.H3>
            <Typography.Text variant="supporting">
                Pass <Typography.InlineCode>href</Typography.InlineCode> to navigate, and separate
                groups with Separator.
            </Typography.Text>
            <ComponentPreview code={NavigationSrc}>
                <Navigation />
            </ComponentPreview>
        </div>
    </section>
</div>
