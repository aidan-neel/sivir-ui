<script lang="ts">
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Message from '@sivir-ui/svelte/components/message';
    import * as Tabs from '@sivir-ui/svelte/components/tabs';
    import * as Tool from '@sivir-ui/svelte/components/tool';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import InstallCommand from '#lib/components/install-command.svelte';
    import { page } from '$app/state';

    const install = 'npx skills add aidan-neel/sivir-ui --skill sivir';
    const prompts = [
        'Build a support chat with Sivir, with streamed replies and a composer.',
        'Add a settings page using Sivir components that match this app.',
        'Turn this sidebar into a Sivir command palette.',
        'Review this form against the Sivir design language.'
    ];

    const linkClass =
        'rounded-[var(--radius-sm)] text-foreground underline decoration-border-strong underline-offset-4 outline-none transition-colors [transition-duration:var(--motion-duration-hover)] hover:decoration-foreground focus-visible:shadow-[var(--focus-ring)]';
    const noteClass = 'm-0 max-w-[58ch] pb-2 text-[14px] leading-[22px] text-foreground-muted';
    const commandClass = 'h-12 bg-secondary/60';

    const manualPrompt = $derived(
        `Read ${page.url.origin}/llms.txt before you write any Sivir UI code.`
    );
</script>

<svelte:head>
    <title>Sivir · Agent skill</title>
    <meta
        name="description"
        content="Install the Sivir skill so your coding agent builds from the current component APIs."
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-16">
    <div class="flex flex-col gap-7">
        <header>
            <Typography.H1 class="m-0">Agent skill</Typography.H1>
            <Typography.Text variant="lead" class="mt-2 max-w-[60ch]">
                Your coding agent reads the current component APIs before it writes code, so it uses
                real props and imports instead of guessing.
            </Typography.Text>
        </header>

        <section id="install" class="scroll-mt-20">
            <h2 class="docs-section-heading sr-only">Install</h2>
            <Tabs.Root value="skill">
                <div role="group" aria-label="How your agent loads Sivir" class="flex">
                    <Tabs.List>
                        <Tabs.Trigger value="skill">Install the skill</Tabs.Trigger>
                        <Tabs.Trigger value="prompt">Without skills</Tabs.Trigger>
                    </Tabs.List>
                </div>
                <Tabs.Content value="skill" class="flex flex-col gap-3 pt-4">
                    <InstallCommand command={install} source="skill" class={commandClass} />
                    <Typography.Text variant="supporting" class="m-0 max-w-[62ch]">
                        Run it in your project. You can also read the skill as
                        <a class={linkClass} href="/docs/skill.md">skill.md</a>.
                    </Typography.Text>
                </Tabs.Content>
                <Tabs.Content value="prompt" class="flex flex-col gap-3 pt-4">
                    <InstallCommand
                        command={manualPrompt}
                        source="skill"
                        shell={false}
                        class={commandClass}
                    />
                    <Typography.Text variant="supporting" class="m-0 max-w-[62ch]">
                        Paste this into any agent.
                        <a class={linkClass} href="/llms.txt">llms.txt</a>
                        lists every guide and component page in Markdown, with the same workflow.
                    </Typography.Text>
                </Tabs.Content>
            </Tabs.Root>
        </section>
    </div>

    <section id="what-it-does" class="flex scroll-mt-20 flex-col gap-6">
        <div>
            <Typography.H2 class="docs-section-heading">What your agent does</Typography.H2>
            <Typography.Text variant="body" class="m-0 mt-2 max-w-[62ch] text-foreground-muted">
                Mention Sivir in a request and the agent follows the same steps every time.
            </Typography.Text>
        </div>
        <div class="flex flex-col gap-6 rounded-[18px] bg-secondary/60 px-4 py-6 sm:px-7 sm:py-8">
            <Message.Root from="user">
                <Message.Content class="bg-card">{prompts[0]}</Message.Content>
            </Message.Root>
            <Tool.Root open>
                <Tool.Trigger summary="Built the support chat" />
                <Tool.Content>
                    <Tool.Call action="Checked" target="package.json" open>
                        <p class={noteClass}>
                            Finds out if you use the package or copied source, and which version.
                        </p>
                    </Tool.Call>
                    <Tool.Call action="Read" target="composer.md, conversation.md" open>
                        <p class={noteClass}>
                            Reads <a class={linkClass} href="/llms.txt">llms.txt</a>, then each
                            component’s page before using it.
                        </p>
                    </Tool.Call>
                    <Tool.Call action="Added" target="composer conversation message" open>
                        <p class={noteClass}>
                            Picks components with the
                            <a class={linkClass} href="/docs/component-selection.md"
                                >selection guide</a
                            >
                            and installs them the way your project already does.
                        </p>
                    </Tool.Call>
                    <Tool.Call action="Wrote" target="src/routes/support/+page.svelte" open>
                        <p class={noteClass}>
                            Follows the
                            <a class={linkClass} href="/docs/design-language.md"
                                >design language</a
                            >, or your app’s own style when it has one.
                        </p>
                    </Tool.Call>
                    <Tool.Call action="Opened" target="localhost:5173/support" open>
                        <p class={noteClass}>
                            Checks light and dark mode at desktop and phone widths before reporting
                            back.
                        </p>
                    </Tool.Call>
                </Tool.Content>
            </Tool.Root>
        </div>
    </section>

    <section id="try-it" class="flex scroll-mt-20 flex-col gap-3">
        <Typography.H2 class="docs-section-heading">Prompts to try</Typography.H2>
        <ul class="m-0 flex list-none flex-col p-0">
            {#each prompts as prompt (prompt)}
                <li class="flex items-center justify-between gap-4 py-1.5">
                    <span class="text-[15px] leading-6 text-foreground">{prompt}</span>
                    <CopyButton
                        text={prompt}
                        label="Copy prompt"
                        aria-label={`Copy prompt: ${prompt}`}
                        class="shrink-0"
                    />
                </li>
            {/each}
        </ul>
    </section>
</div>
