<script lang="ts">
    import { Button } from '@sivir-ui/svelte/components/button';
    import { travelingHighlight } from '@sivir-ui/svelte/utils';
    import { blocks } from '#lib/blocks.js';
    import Logo from '#lib/components/logo.svelte';
    import { components, sanitizeComponent } from '#lib/components.js';
    import { dev } from '$app/env';
    import { page } from '$app/state';
    import GitHubLink from './github-link.svelte';
    import ThemeToggle from './theme-toggle.svelte';

    type NavItem = {
        href: string;
        label: string;
    };

    let {
        class: classProp = '',
        starCount = null,
        onNavigate
    }: {
        class?: string;
        starCount?: number | null;
        onNavigate?: () => void;
    } = $props();
    const pageName = $derived(page.url.pathname);
    let asideEl = $state<HTMLElement>();

    const gettingStartedItems: NavItem[] = [
        { href: '/docs/introduction', label: 'Introduction' },
        { href: '/docs/installation', label: 'Installation' },
        { href: '/docs/theming', label: 'Theming' },
        { href: '/docs/skill', label: 'Skill' },
        { href: '/docs/changelog', label: 'Changelog' },
        { href: '/studio', label: 'Studio' }
    ];

    const blockItems: NavItem[] = [
        { href: '/docs/blocks', label: 'Overview' },
        ...blocks.map((block) => ({
            href: `/docs/blocks/${block.slug}`,
            label: block.title
        }))
    ];

    const componentItems: NavItem[] = [
        { href: '/docs/components', label: 'Overview' },
        ...[...components]
            .sort((a, b) => sanitizeComponent(a).localeCompare(sanitizeComponent(b)))
            .map((component) => ({
                href: `/docs/components/${component}`,
                label: sanitizeComponent(component)
            }))
    ];

    $effect(() => {
        void pageName;
        const activeLink = asideEl?.querySelector<HTMLElement>('[aria-current="page"]');

        if (!asideEl || !activeLink) {
            return;
        }

        const viewport = asideEl.getBoundingClientRect();
        const link = activeLink.getBoundingClientRect();
        const outOfView = link.top < viewport.top || link.bottom > viewport.bottom;

        if (outOfView) {
            activeLink.scrollIntoView({
                block: 'center'
            });
        }
    });

    function isActive(path: string) {
        return pageName === path;
    }
</script>

{#snippet navLink(item: NavItem)}
    {@const active = isActive(item.href)}
    <Button
        variant="quiet"
        size="sm"
        href={item.href}
        onclick={onNavigate}
        aria-current={active ? 'page' : undefined}
        data-collection-item
        class={`h-8 w-full justify-start rounded-[var(--radius-lg)] px-2 text-left [font-size:var(--font-size-label)] [font-weight:var(--font-weight-body,400)] transition-colors hover:text-foreground ${active ? 'bg-secondary text-foreground' : 'text-[color-mix(in_oklab,var(--color-foreground)_86%,var(--color-foreground-muted))]'}`}
    >
        {item.label}
    </Button>
{/snippet}

{#snippet groupTitle(id: string, title: string, note?: string | number)}
    <h3
        {id}
        class="flex h-8 items-center gap-2 px-2 [font-size:var(--font-size-body)] text-foreground [font-weight:var(--font-weight-body,400)]"
    >
        {title}
        {#if note !== undefined}
            <span
                class="ml-auto tabular-nums [font-size:var(--font-size-meta)] text-foreground-muted"
            >
                {note}
            </span>
        {/if}
    </h3>
{/snippet}

<aside
    bind:this={asideEl}
    class={`${classProp} hide-scrollbar flex flex-col overflow-y-auto overscroll-contain px-2 pb-6`}
>
    <div
        class="sticky top-0 z-10 flex h-[2.75rem] shrink-0 items-center justify-between gap-2 bg-[var(--color-sidebar,var(--color-background))] pl-2"
    >
        <Logo />

        <div class="flex items-center gap-0.5">
            <GitHubLink
                {starCount}
                variant="ghost"
                iconClass="size-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                class="h-7 gap-1.5 rounded-[var(--radius-md)] px-2 [font-size:var(--font-size-meta)] text-foreground-muted hover:text-foreground"
            />
            <ThemeToggle
                variant="ghost"
                iconSize={15}
                class="size-7 rounded-[var(--radius-md)] text-foreground-muted hover:text-foreground"
            />
        </div>
    </div>

    <nav aria-label="Documentation" class="mt-2 flex flex-col gap-5">
        <section aria-labelledby="nav-getting-started" class="flex flex-col gap-0.5">
            {@render groupTitle('nav-getting-started', 'Getting started')}
            <div use:travelingHighlight class="flex flex-col gap-0.5">
                {#each gettingStartedItems as item (item.href)}
                    {@render navLink(item)}
                {/each}
            </div>
        </section>

        {#if dev}
            <section aria-labelledby="nav-blocks" class="flex flex-col gap-0.5">
                {@render groupTitle('nav-blocks', 'Blocks', 'Dev only')}
                <div use:travelingHighlight class="flex flex-col gap-0.5">
                    {#each blockItems as item (item.href)}
                        {@render navLink(item)}
                    {/each}
                </div>
            </section>
        {/if}

        <section aria-labelledby="nav-components" class="flex flex-col gap-0.5">
            {@render groupTitle('nav-components', 'Components', components.length)}
            <div use:travelingHighlight class="flex flex-col gap-0.5">
                {#each componentItems as item (item.href)}
                    {@render navLink(item)}
                {/each}
            </div>
        </section>
    </nav>
</aside>
