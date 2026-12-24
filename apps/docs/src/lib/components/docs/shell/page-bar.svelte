<script lang="ts">
    import ChevronLeft from '@lucide/svelte/icons/chevron-left';
    import ChevronRight from '@lucide/svelte/icons/chevron-right';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import { docsBreadcrumb, docsMarkdownHref, docsSequence } from '#lib/docs-nav.js';
    import { page } from '$app/state';
    import GitHubLink from '../github-link.svelte';
    import ThemeToggle from '../theme-toggle.svelte';
    import CopyMarkdown from './copy-markdown.svelte';

    let {
        sidebarOpen,
        starCount,
        trigger = $bindable()
    }: {
        sidebarOpen: boolean;
        starCount: number | null;
        trigger?: HTMLButtonElement | HTMLAnchorElement;
    } = $props();

    const breadcrumb = $derived(docsBreadcrumb(page.url.pathname));
    const markdownHref = $derived(docsMarkdownHref(page.url.pathname));
    const position = $derived(docsSequence.findIndex((link) => link.href === page.url.pathname));
    const previous = $derived(position > 0 ? docsSequence[position - 1] : undefined);
    const next = $derived(position >= 0 ? docsSequence[position + 1] : undefined);
</script>

{#snippet step(label: string, link: typeof next, Icon: typeof ChevronLeft)}
    <Button
        href={link?.href}
        disabled={!link}
        variant="ghost"
        size="icon"
        class="max-sm:h-10"
        aria-label={link ? `${label}: ${link.label}` : label}
        title={link?.label}
    >
        <Icon size={16} aria-hidden="true" />
    </Button>
{/snippet}

<header
    class="flex h-[56px] shrink-0 items-center justify-between gap-3 pr-2 pl-2 sm:pr-3.5 md:pl-6"
>
    <div class="flex min-w-0 items-center gap-2">
        <Sidebar.Trigger
            bind:element={trigger}
            aria-label="Open sidebar"
            class={`text-foreground-muted max-md:size-10 md:-ml-2.5 ${sidebarOpen ? 'md:hidden' : ''}`}
        />
        <nav aria-label="Breadcrumb" class="min-w-0">
            <ol class="m-0 flex min-w-0 list-none items-center gap-2 p-0 text-sm [font-weight:500]">
                {#each breadcrumb as link, index (link.href)}
                    {#if index < breadcrumb.length - 1}
                        <li class="flex shrink-0 items-center gap-2 max-sm:hidden">
                            <a
                                href={link.href}
                                class="rounded-[var(--radius-sm)] text-foreground-muted no-underline transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                            >
                                {link.label}
                            </a>
                            <ChevronRight
                                size={13}
                                aria-hidden="true"
                                class="text-foreground-muted"
                            />
                        </li>
                    {:else}
                        <li class="min-w-0 truncate text-foreground" aria-current="page">
                            {link.label}
                        </li>
                    {/if}
                {/each}
            </ol>
        </nav>
    </div>

    <div class="flex shrink-0 items-center gap-1">
        {#if markdownHref}
            <CopyMarkdown href={markdownHref} />
        {/if}
        <GitHubLink {starCount} variant="ghost" class="gap-2 px-2.5 max-md:hidden" />
        <ThemeToggle variant="ghost" class="max-sm:h-10" />
        {#if position >= 0}
            <div role="group" aria-label="Pages" class="flex items-center gap-1 sm:ml-2">
                {@render step('Previous', previous, ChevronLeft)}
                {@render step('Next', next, ChevronRight)}
            </div>
        {/if}
    </div>
</header>
