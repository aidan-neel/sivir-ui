<script lang="ts">
    import { CodeBlock } from '@sivir-ui/svelte/components/code-block';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DocsSection from '#lib/components/docs/docs-section.svelte';
    import InstallStep from '#lib/components/docs/guides/install-step.svelte';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { packageManager, packageManagers } from '#lib/package-manager.svelte.js';
    import { afterNavigate } from '$app/navigation';
    import { resolve } from '$app/paths';
    import { cliCss, cliUse, commands, packageCss, packageUse } from './samples';

    const methodByHash: Record<string, string> = {
        '#package-import': 'package',
        '#cli-source-copy': 'cli'
    };
    const commandClass = 'bg-secondary/60';
    const bodyClass = 'm-0 max-w-[62ch]';
    const listClass = 'm-0 flex list-none flex-col gap-9 p-0';

    let method = $state('package');

    const command = $derived(commands[packageManager.current]);

    afterNavigate(({ to }) => {
        method = methodByHash[to?.url.hash ?? ''] ?? method;
    });
</script>

<svelte:head>
    <title>Sivir · Installation</title>
    <meta name="description" content="Install Sivir UI with the npm package or the sivir CLI." />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-8">
        <header>
            <Typography.H1 class="m-0">Installation</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Sivir needs Svelte 5 and Tailwind CSS v4. Take the package for updates through
                upgrades, or the CLI to own and edit the source.
            </Typography.Text>
        </header>

        <section id="install" class="scroll-mt-20">
            <h2 class="docs-section-heading sr-only">Install</h2>
            <Tabs.Root bind:value={method}>
                <div class="flex items-center justify-between gap-4 border-b border-border">
                    <div role="group" aria-label="Installation method" class="-mb-px flex">
                        <Tabs.List>
                            <Tabs.Trigger value="package">Package</Tabs.Trigger>
                            <Tabs.Trigger value="cli">CLI</Tabs.Trigger>
                        </Tabs.List>
                    </div>
                    <Select.Root bind:value={packageManager.current}>
                        <Select.Trigger class="mb-1.5 w-[92px]" aria-label="Package manager"
                            >{packageManager.current}</Select.Trigger
                        >
                        <Select.Content>
                            {#each packageManagers as option (option)}
                                <Select.Item value={option}>{option}</Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>

                <Tabs.Content value="package" class="pt-8">
                    <ol id="package-import" class={listClass}>
                        <InstallStep number={1} title="Install the package">
                            <InstallCommand
                                command={command.install}
                                source="docs"
                                class={commandClass}
                            />
                        </InstallStep>
                        <InstallStep number={2} title="Import the stylesheet">
                            <Typography.Text variant="supporting" class={bodyClass}>
                                Put it in your root CSS file in place of
                                <Typography.InlineCode
                                    >@import 'tailwindcss';</Typography.InlineCode
                                >. It imports Tailwind for you.
                            </Typography.Text>
                            <CodeBlock code={packageCss} lang="css" copy="overlay" />
                        </InstallStep>
                        <InstallStep number={3} title="Use a component">
                            <CodeBlock code={packageUse} lang="svelte" copy="overlay" />
                            <Typography.Text variant="supporting" class={bodyClass}>
                                Components with several parts are namespaces, such as
                                <Typography.InlineCode>Modal.Root</Typography.InlineCode>
                                and <Typography.InlineCode>Modal.Content</Typography.InlineCode>.
                            </Typography.Text>
                        </InstallStep>
                    </ol>
                </Tabs.Content>

                <Tabs.Content value="cli" class="pt-8">
                    <ol id="cli-source-copy" class={listClass}>
                        <InstallStep number={1} title="Set up your project">
                            <InstallCommand
                                command={command.init}
                                source="docs"
                                class={commandClass}
                            />
                            <Typography.Text variant="supporting" class={bodyClass}>
                                Copies <Typography.InlineCode>ui.css</Typography.InlineCode> and
                                shared utilities into
                                <Typography.InlineCode>src/lib/sivir</Typography.InlineCode>, writes
                                <Typography.InlineCode>sivir.json</Typography.InlineCode>
                                and installs the shared dependencies. Leave out
                                <Typography.InlineCode>-y</Typography.InlineCode>
                                to choose the folder and confirm each change.
                                {#if packageManager.current === 'bun'}
                                    Needs Bun 1.3.14 or later.
                                {/if}
                            </Typography.Text>
                        </InstallStep>
                        <InstallStep number={2} title="Check the stylesheet import">
                            <Typography.Text variant="supporting" class={bodyClass}>
                                The first step already does this in the stylesheet
                                <Typography.InlineCode>sv add tailwindcss</Typography.InlineCode>
                                creates. If yours is somewhere else, replace
                                <Typography.InlineCode
                                    >@import 'tailwindcss';</Typography.InlineCode
                                >
                                yourself.
                            </Typography.Text>
                            <CodeBlock code={cliCss} lang="css" copy="overlay" />
                        </InstallStep>
                        <InstallStep number={3} title="Add a component">
                            <InstallCommand
                                command={command.add}
                                source="docs"
                                class={commandClass}
                            />
                            <Typography.Text variant="supporting" class={bodyClass}>
                                Anything it depends on comes with it. Files you already have are
                                kept unless you pass
                                <Typography.InlineCode>--overwrite</Typography.InlineCode>. Use
                                <Typography.InlineCode>'*'</Typography.InlineCode>, with the quotes,
                                to add everything, or
                                <Typography.InlineCode>list</Typography.InlineCode>
                                to see what’s available. Whole screens such as a
                                <a
                                    href={resolve('/docs/blocks/login')}
                                    class="text-foreground underline underline-offset-2"
                                    >login page</a
                                >
                                install the same way.
                            </Typography.Text>
                        </InstallStep>
                        <InstallStep number={4} title="Use it">
                            <CodeBlock code={cliUse} lang="svelte" copy="overlay" />
                        </InstallStep>
                    </ol>
                </Tabs.Content>
            </Tabs.Root>
        </section>
    </div>

    <DocsSection id="new-project" title="Starting a new project">
        <Typography.Text variant="supporting">
            Create a SvelteKit app and add Tailwind first, then follow the steps above.
        </Typography.Text>
        <div class="flex flex-col gap-2">
            <InstallCommand command={command.create} source="docs" class={commandClass} />
            <InstallCommand command={command.tailwind} source="docs" class={commandClass} />
        </div>
    </DocsSection>

    <DocsSection id="notes" title="Good to know">
        <dl
            class="m-0 grid gap-x-8 gap-y-1 text-[14px] leading-[23px] sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-y-5"
        >
            <dt class="[font-weight:500] text-foreground">Dark mode</dt>
            <dd class="m-0 text-foreground-muted max-sm:mb-4">
                Sivir turns dark under a <Typography.InlineCode>.dark</Typography.InlineCode> class
                on <Typography.InlineCode>&lt;html&gt;</Typography.InlineCode>. It reads the class
                but never sets it.
            </dd>
            <dt class="[font-weight:500] text-foreground">Theme presets</dt>
            <dd class="m-0 text-foreground-muted max-sm:mb-4">
                In a CLI project,
                <Typography.InlineCode>{command.theme}</Typography.InlineCode>
                writes <Typography.InlineCode>theme.css</Typography.InlineCode>. Import it after
                <Typography.InlineCode>ui.css</Typography.InlineCode>.
            </dd>
            <dt class="[font-weight:500] text-foreground">Tailwind v3</dt>
            <dd class="m-0 text-foreground-muted">
                Not supported. Sivir relies on
                <Typography.InlineCode>@theme</Typography.InlineCode>
                from v4.
            </dd>
        </dl>
    </DocsSection>
</div>
