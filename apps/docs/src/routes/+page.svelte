<script lang="ts">
    import ArrowRight from '@lucide/svelte/icons/arrow-right';
    import { Button } from '@sivir-ui/svelte/components/button';
    import HomeIssueDemo from '#lib/components/home/home-issue-demo.svelte';
    import HomeThemeSwatches from '#lib/components/home/home-theme-swatches.svelte';
    import InstallCommand from '#lib/components/install-command.svelte';
    import Logo from '#lib/components/logo.svelte';
    import { components } from '#lib/components.js';
    import { resolve } from '$app/paths';

    type HeadingWord = {
        text: string;
        delay: number;
    };

    const WORD_STAGGER_MS = 55;

    const install = 'bunx @sivir-ui/svelte init -y';
    const summary = `${components.length} Svelte components for apps and AI interfaces. Set color, type, radius and motion in one theme.`;
    const description = `${summary} Install with the CLI, or point your coding agent at the docs.`;
    const headingLines = staggerWords(['Theme it once.', 'Every component follows.']);
    const headingEnd = headingLines.flat().length * WORD_STAGGER_MS;

    const revealClass = 'motion-safe:[animation:home-reveal_700ms_var(--ease-out)_both]';
    const stageClass = 'motion-safe:[animation:home-stage-in_600ms_var(--ease-out)_both]';
    const cardClass =
        'motion-safe:[animation:home-card-in_900ms_cubic-bezier(0.34,1.3,0.64,1)_both]';
    const nudgeClass =
        'transition-[translate] [transition-duration:var(--motion-duration-panel)] ease-[var(--ease-out)] group-hover:translate-x-0.5 motion-reduce:transition-none';
    const footerLinkClass =
        'rounded-[var(--radius-sm)] [font-size:var(--font-size-label)] text-foreground-muted no-underline outline-none transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none';

    function staggerWords(lines: string[]): HeadingWord[][] {
        let index = 0;

        return lines.map((line) => {
            return line.split(' ').map((text) => {
                const word = {
                    text,
                    delay: index * WORD_STAGGER_MS
                };
                index += 1;

                return word;
            });
        });
    }

    function delay(milliseconds: number) {
        return `animation-delay: ${milliseconds}ms`;
    }
</script>

<svelte:head>
    <title>Sivir UI · Themed Svelte components</title>
    <meta name="description" content={description} />
</svelte:head>

<div
    class="flex min-h-[100svh] min-w-0 flex-col gap-3 bg-background p-3 lg:h-[100svh] lg:min-h-[40rem] lg:flex-row"
>
    <div
        class="contents lg:flex lg:w-1/2 lg:min-w-0 lg:shrink-0 lg:flex-col lg:justify-between lg:gap-16 lg:px-10 lg:pt-3 lg:pb-8"
    >
        <header class={`flex h-9 items-center px-2 pt-2 sm:px-6 lg:p-0 ${revealClass}`}>
            <Logo />
        </header>

        <section
            aria-labelledby="home-title"
            class="flex flex-col items-start px-2 pt-10 pb-5 sm:px-6 lg:p-0"
        >
            <h1
                id="home-title"
                class="m-0 font-[family-name:var(--font-header)] [font-size:clamp(1.875rem,4.2vw,2.75rem)] [font-weight:var(--font-weight-label)] leading-[1] tracking-[-0.05em] text-balance text-foreground"
            >
                {#each headingLines as line, lineIndex (lineIndex)}
                    <span class="block">
                        {#each line as word, wordIndex (wordIndex)}
                            {#if wordIndex > 0}
                                {' '}
                            {/if}
                            <span class={`inline-block ${revealClass}`} style={delay(word.delay)}
                                >{word.text}</span
                            >
                        {/each}
                    </span>
                {/each}
            </h1>

            <p
                class={`m-0 mt-5 max-w-[28rem] [font-size:var(--font-size-header)] leading-relaxed text-foreground-muted text-pretty ${revealClass}`}
                style={delay(headingEnd + 40)}
            >
                {summary}
            </p>

            <div
                class={`mt-8 flex flex-wrap items-center gap-5 ${revealClass}`}
                style={delay(headingEnd + 140)}
            >
                <Button href={resolve('/docs/introduction')} class="group">
                    Get started
                    <ArrowRight size={14} aria-hidden="true" class={nudgeClass} />
                </Button>
                <a
                    href={resolve('/studio')}
                    class="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] [font-size:var(--font-size-body)] [font-weight:var(--font-weight-label)] text-foreground no-underline outline-none focus-visible:shadow-[var(--focus-ring)]"
                >
                    Open Studio
                    <ArrowRight size={14} aria-hidden="true" class={nudgeClass} />
                </a>
            </div>
        </section>

        <footer
            class={`order-last flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2 pt-5 pb-4 sm:px-6 lg:order-none lg:p-0 ${revealClass}`}
            style={delay(headingEnd + 280)}
        >
            <InstallCommand command={install} source="home" class="-ms-3.5 max-w-[20rem]" />
            <nav aria-label="Site" class="flex items-center gap-5">
                <a href={resolve('/docs/introduction')} class={footerLinkClass}>Docs</a>
                <a href={resolve('/docs/components')} class={footerLinkClass}>Components</a>
                <a
                    href="https://github.com/aidan-neel/sivir-ui"
                    target="_blank"
                    rel="noreferrer"
                    class={footerLinkClass}
                >
                    GitHub
                </a>
            </nav>
        </footer>
    </div>

    <section
        aria-label="Live example"
        class={`flex min-w-0 flex-1 flex-col items-center justify-center gap-7 rounded-[calc(var(--radius-xl)+0.5rem)] bg-secondary px-4 py-6 text-foreground lg:py-16 ${stageClass}`}
        style={delay(60)}
    >
        <div class={`flex w-full justify-center ${cardClass}`} style={delay(headingEnd - 120)}>
            <HomeIssueDemo />
        </div>
        <div class="max-lg:order-first">
            <HomeThemeSwatches revealDelay={headingEnd + 260} />
        </div>
    </section>
</div>
