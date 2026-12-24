<script lang="ts">
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import IntroDemo from '#lib/components/docs/guides/intro-demo.svelte';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { components } from '#lib/components.js';
    import { resolve } from '$app/paths';

    const demoParts = [
        {
            label: 'Message',
            slug: 'message'
        },
        {
            label: 'Tool',
            slug: 'tool'
        },
        {
            label: 'Question',
            slug: 'question'
        }
    ] as const;

    const comparison = [
        {
            label: 'Components live in',
            package: 'node_modules',
            cli: 'src/lib/sivir',
            code: true
        },
        {
            label: 'You import from',
            package: '@sivir-ui/svelte',
            cli: '$lib/sivir',
            code: true
        },
        {
            label: 'You change them with',
            package: 'Tokens, classes and data-ui selectors',
            cli: 'The same, or by editing the file',
            code: false
        },
        {
            label: 'You update by',
            package: 'Upgrading the package',
            cli: 'Adding again with --overwrite',
            code: false
        }
    ];

    const installHref = resolve('/docs/installation');
    const linkClass =
        'rounded-[var(--radius-sm)] text-foreground underline decoration-border-strong underline-offset-4 outline-none transition-colors [transition-duration:var(--motion-duration-hover)] hover:decoration-foreground focus-visible:shadow-[var(--focus-ring)]';
    const cellClass = 'py-3 pe-4 align-top text-[14px] leading-[22px] last:pe-0 sm:pe-6';
</script>

<svelte:head>
    <title>Sivir · Introduction</title>
    <meta name="description" content="Sivir UI is a Svelte 5 and Tailwind v4 component library." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1 class="m-0">Introduction</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                {components.length}
                Svelte 5 components that share one Tailwind CSS v4 token sheet, from buttons and
                menus to the parts of an agent chat.
            </Typography.Text>
        </header>

        <figure class="m-0">
            <div class="rounded-[18px] bg-secondary/60 px-4 py-7 sm:px-8 sm:py-10">
                <div class="mx-auto max-w-[500px]">
                    <IntroDemo />
                </div>
            </div>
            <figcaption class="mt-3 text-[14px] leading-[22px] text-foreground-muted">
                A working example, built with
                {#each demoParts as part, index (part.slug)}
                    <a class={linkClass} href={resolve(`/docs/components/${part.slug}`)}
                        >{part.label}</a
                    >{index === 0 ? ', ' : index === 1 ? ' and ' : '.'}
                {/each}
            </figcaption>
        </figure>
    </div>

    <section id="two-ways" class="flex scroll-mt-20 flex-col gap-4">
        <div>
            <Typography.H2 class="docs-section-heading">Package or source</Typography.H2>
            <Typography.Text variant="body" class="m-0 text-foreground-muted mt-2 max-w-[62ch]">
                Import the components as a dependency, or have the CLI copy their source into your
                project. Both use the same components and tokens.
            </Typography.Text>
        </div>
        <table class="w-full table-fixed border-collapse text-left">
            <colgroup>
                <col class="w-[29%] sm:w-[27%]" />
                <col />
                <col />
            </colgroup>
            <thead>
                <tr class="border-b border-border">
                    <td class={cellClass}></td>
                    <th scope="col" class={`${cellClass} [font-weight:600]`}>
                        <a class={linkClass} href={`${installHref}#package-import`}>Package</a>
                    </th>
                    <th scope="col" class={`${cellClass} [font-weight:600]`}>
                        <a class={linkClass} href={`${installHref}#cli-source-copy`}>CLI</a>
                    </th>
                </tr>
            </thead>
            <tbody>
                {#each comparison as row (row.label)}
                    <tr>
                        <th
                            scope="row"
                            class={`${cellClass} [font-weight:400] text-foreground-muted`}
                        >
                            {row.label}
                        </th>
                        {#each [row.package, row.cli] as value (value)}
                            <td class={cellClass}>
                                {#if row.code}
                                    <code class="font-mono text-[13px] [overflow-wrap:anywhere]"
                                        >{value}</code
                                    >
                                {:else}
                                    {value}
                                {/if}
                            </td>
                        {/each}
                    </tr>
                {/each}
            </tbody>
        </table>
    </section>

    <section id="quick-start" class="flex scroll-mt-20 flex-col gap-5">
        <div>
            <Typography.H2 class="docs-section-heading">Quick start</Typography.H2>
            <Typography.Text variant="body" class="m-0 text-foreground-muted mt-2 max-w-[62ch]">
                You need Svelte 5 and Tailwind CSS v4. The docs show Bun commands, but any package
                manager works.
            </Typography.Text>
        </div>
        <dl
            class="m-0 grid gap-x-6 gap-y-2 sm:grid-cols-[88px_minmax(0,1fr)] sm:items-center sm:gap-y-3"
        >
            <dt class="text-[14px] text-foreground-muted">Package</dt>
            <dd class="m-0 max-sm:mb-3">
                <InstallCommand
                    command="bun add @sivir-ui/svelte"
                    source="docs"
                    class="bg-secondary/60"
                />
            </dd>
            <dt class="text-[14px] text-foreground-muted">CLI</dt>
            <dd class="m-0">
                <InstallCommand
                    command="bunx @sivir-ui/svelte init -y"
                    source="docs"
                    class="bg-secondary/60"
                />
            </dd>
        </dl>
        <Typography.Text variant="supporting" class="m-0">
            Then import the stylesheet and your first component, as shown in
            <a class={linkClass} href={installHref}>Installation</a>.
        </Typography.Text>
    </section>
</div>
