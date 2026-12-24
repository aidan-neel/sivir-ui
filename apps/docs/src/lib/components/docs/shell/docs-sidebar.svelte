<script lang="ts">
    import BookOpen from '@lucide/svelte/icons/book-open';
    import Bot from '@lucide/svelte/icons/bot';
    import Download from '@lucide/svelte/icons/download';
    import LayoutGrid from '@lucide/svelte/icons/layout-grid';
    import Palette from '@lucide/svelte/icons/palette';
    import Search from '@lucide/svelte/icons/search';
    import X from '@lucide/svelte/icons/x';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as Sidebar from '@sivir-ui/svelte/components/sidebar';
    import { onMount, tick, untrack } from 'svelte';
    import Logo from '#lib/components/logo.svelte';
    import {
        blockLinkGroup,
        changelogLink,
        componentLinkGroups,
        findLinkGroup,
        guideLinks
    } from '#lib/docs-nav.js';
    import { dev } from '$app/env';
    import { resolve } from '$app/paths';
    import { page } from '$app/state';

    let {
        trigger = $bindable(),
        onSearch,
        onClose
    }: {
        trigger?: HTMLButtonElement | HTMLAnchorElement;
        onSearch: () => void;
        onClose: () => void;
    } = $props();

    const guideIcons = {
        '/docs/introduction': BookOpen,
        '/docs/installation': Download,
        '/docs/theming': Palette,
        '/docs/skill': Bot,
        '/docs/components': LayoutGrid
    };
    const footerLinks = [
        { href: resolve('/studio'), label: 'Studio' },
        changelogLink,
        { href: 'https://github.com/aidan-neel/sivir-ui', label: 'GitHub' }
    ];
    const groups = dev ? [...componentLinkGroups, blockLinkGroup] : componentLinkGroups;
    const rowClass =
        'h-10 rounded-[var(--radius-md)] px-2.5 text-sm leading-none data-[active]:bg-foreground/[0.07] data-[active]:[font-weight:500] data-[active]:text-foreground md:h-[30px]';

    let content = $state<HTMLElement>();
    let appleKeyboard = $state(true);
    const openGroups = $state<Record<string, boolean>>(
        Object.fromEntries(groups.map((group) => [group.id, isActiveGroup(group.id)]))
    );

    onMount(() => {
        appleKeyboard = /mac|iphone|ipad/i.test(navigator.userAgent);
    });

    $effect(() => {
        const group = findLinkGroup(page.url.pathname);

        untrack(() => {
            if (group) {
                openGroups[group.id] = true;
            }
            void revealActiveLink();
        });
    });

    function isActiveGroup(id: string) {
        return untrack(() => findLinkGroup(page.url.pathname)?.id === id);
    }

    async function revealActiveLink() {
        await tick();

        if (!content) {
            return;
        }

        await Promise.allSettled(
            content.getAnimations({ subtree: true }).map((animation) => animation.finished)
        );

        const link = content?.querySelector('[aria-current="page"]');

        if (!content || !link) {
            return;
        }

        const view = content.getBoundingClientRect();
        const row = link.getBoundingClientRect();

        if (row.top < view.top || row.bottom > view.bottom) {
            content.scrollTop += row.top - view.top - view.height / 2;
        }
    }
</script>

<Sidebar.Panel aria-label="Docs" class="[--spacing:4px]">
    <Sidebar.Header class="gap-2.5 px-3 pt-3 pb-2">
        <div class="flex h-9 items-center justify-between pl-2.5">
            <Logo />
            <Sidebar.Trigger
                bind:element={trigger}
                aria-label="Collapse sidebar"
                class="text-foreground-muted max-md:hidden"
            />
            <Button
                variant="ghost"
                size="icon"
                aria-label="Close sidebar"
                class="size-10 text-foreground-muted md:hidden"
                onclick={onClose}
            >
                <X aria-hidden="true" />
            </Button>
        </div>
        <button
            type="button"
            aria-haspopup="dialog"
            onclick={onSearch}
            class="flex h-10 w-full items-center gap-2 rounded-[var(--radius-md)] bg-foreground/[0.05] px-2.5 text-left text-sm text-foreground-muted transition-colors [transition-duration:var(--motion-duration-hover)] hover:bg-foreground/[0.08] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none md:h-8"
        >
            <Search size={15} aria-hidden="true" />
            <span class="flex-1">Search</span>
            <kbd class="font-sans text-[13px] max-md:hidden">{appleKeyboard ? '⌘K' : 'Ctrl K'}</kbd>
        </button>
    </Sidebar.Header>

    <div
        bind:this={content}
        class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain"
    >
        <Sidebar.Content class="flex-none gap-0 overflow-visible">
            <Sidebar.Group class="px-3 py-1">
                <Sidebar.Menu class="gap-0">
                    {#each guideLinks as link (link.href)}
                        {@const Icon = guideIcons[link.href as keyof typeof guideIcons]}
                        <Sidebar.Item>
                            <Sidebar.ItemButton
                                href={link.href}
                                active={page.url.pathname === link.href}
                                class={`${rowClass} [font-weight:500]`}
                            >
                                <Icon aria-hidden="true" />
                                <Sidebar.ItemLabel>{link.label}</Sidebar.ItemLabel>
                            </Sidebar.ItemButton>
                        </Sidebar.Item>
                    {/each}
                </Sidebar.Menu>
            </Sidebar.Group>

            <div class="flex flex-col pt-2 pb-4">
                {#each groups as group (group.id)}
                    <Sidebar.Group collapsible bind:open={openGroups[group.id]} class="px-3 py-0">
                        <Sidebar.GroupLabel
                            class="h-10 overflow-visible px-0 [font-size:0.875rem] [font-weight:500] [letter-spacing:normal] text-foreground md:h-[30px] [&>button]:h-full [&>button]:w-full [&>button]:justify-between [&>button]:rounded-[var(--radius-md)] [&>button]:px-2.5 [&>button]:hover:bg-foreground/[0.06] [&_svg]:text-foreground-muted"
                        >
                            {group.heading}
                        </Sidebar.GroupLabel>
                        <Sidebar.GroupContent class="pb-1.5">
                            <Sidebar.Menu class="gap-0">
                                {#each group.links as link (link.href)}
                                    <Sidebar.Item>
                                        <Sidebar.ItemButton
                                            href={link.href}
                                            active={page.url.pathname === link.href}
                                            class={`${rowClass} pl-[22px] [font-weight:400] text-foreground-muted hover:text-foreground md:h-7`}
                                        >
                                            <Sidebar.ItemLabel>{link.label}</Sidebar.ItemLabel>
                                        </Sidebar.ItemButton>
                                    </Sidebar.Item>
                                {/each}
                            </Sidebar.Menu>
                        </Sidebar.GroupContent>
                    </Sidebar.Group>
                {/each}
            </div>
        </Sidebar.Content>
    </div>

    <Sidebar.Footer class="px-3 py-3">
        <nav aria-label="More" class="flex items-center gap-4 px-2.5 text-sm">
            {#each footerLinks as link (link.href)}
                <a
                    href={link.href}
                    aria-current={page.url.pathname === link.href ? 'page' : undefined}
                    class="rounded-[var(--radius-sm)] [font-weight:400] text-foreground-muted no-underline transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-[current=page]:text-foreground max-md:py-2.5"
                >
                    {link.label}
                </a>
            {/each}
        </nav>
    </Sidebar.Footer>
</Sidebar.Panel>
