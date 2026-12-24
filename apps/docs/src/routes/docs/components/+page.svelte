<script lang="ts">
    import Search from '@lucide/svelte/icons/search';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { onDestroy } from 'svelte';
    import type { ComponentSlug } from '#lib/component-anatomy.js';
    import { componentSummaries } from '#lib/component-summaries.js';
    import IndexPreview from '#lib/components/home/index-preview.svelte';
    import { components, sanitizeComponent } from '#lib/components.js';
    import { componentGroups } from '#lib/docs-nav.js';
    import { goto } from '$app/navigation';
    import { resolve } from '$app/paths';

    const HOVER_DELAY = 70;

    let query = $state('');
    let pointed = $state<ComponentSlug>();
    let hoverTimer: ReturnType<typeof setTimeout> | undefined;

    const needle = $derived(query.trim().toLowerCase());
    const visibleGroups = $derived(
        componentGroups
            .map((group) => {
                return {
                    ...group,
                    items: group.items.filter(matches)
                };
            })
            .filter((group) => {
                return group.items.length > 0;
            })
    );
    const visibleItems = $derived(
        visibleGroups.flatMap((group) => {
            return group.items;
        })
    );
    const active = $derived(pointed && visibleItems.includes(pointed) ? pointed : visibleItems[0]);
    const countLabel = $derived(
        needle === ''
            ? `${components.length} components`
            : `${visibleItems.length} of ${components.length}`
    );

    function matches(component: ComponentSlug) {
        if (needle === '') {
            return true;
        }

        const name = sanitizeComponent(component).toLowerCase();
        const summary = componentSummaries[component].toLowerCase();

        return component.includes(needle) || name.includes(needle) || summary.includes(needle);
    }

    function preview(component: ComponentSlug, delay = 0) {
        clearTimeout(hoverTimer);
        hoverTimer = setTimeout(() => {
            pointed = component;
        }, delay);
    }

    function handlePointerEnter(event: PointerEvent, component: ComponentSlug) {
        if (event.pointerType === 'mouse') {
            preview(component, HOVER_DELAY);
        }
    }

    function resetPreview() {
        clearTimeout(hoverTimer);
        pointed = undefined;
    }

    onDestroy(() => {
        clearTimeout(hoverTimer);
    });

    function componentHref(component: ComponentSlug) {
        return resolve(`/docs/components/${component}` as '/docs/components/accordion');
    }

    function handleSearchKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape' && query !== '') {
            event.preventDefault();
            query = '';
            resetPreview();
            return;
        }

        const first = visibleItems[0];

        if (event.key === 'Enter' && needle !== '' && first) {
            event.preventDefault();
            void goto(componentHref(first));
        }
    }
</script>

<svelte:head>
    <title>Sivir · Components</title>
    <meta
        name="description"
        content={`All ${components.length} Sivir UI components for Svelte 5, grouped by purpose.`}
    />
</svelte:head>

<div data-docs-page class="flex flex-col gap-10">
    <header>
        <Typography.H1 class="m-0">Components</Typography.H1>
        <Typography.Text variant="lead" class="mt-2 max-w-2xl">
            Everything in Sivir, grouped by what you would use it for.
        </Typography.Text>
    </header>

    <search class="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <div class="w-full sm:max-w-sm">
            <Input
                type="text"
                bind:value={query}
                placeholder="Filter by name or purpose"
                aria-label="Filter components"
                aria-describedby="component-count"
                autocomplete="off"
                spellcheck="false"
                oninput={resetPreview}
                onkeydown={handleSearchKeydown}
            >
                {#snippet leading()}
                    <Search size={15} aria-hidden="true" />
                {/snippet}
            </Input>
        </div>
        <Typography.Metadata
            id="component-count"
            class="whitespace-nowrap tabular-nums"
            aria-live="polite"
        >
            {countLabel}
        </Typography.Metadata>
    </search>

    {#if visibleItems.length === 0}
        <section aria-label="No matching components" class="flex flex-col items-start gap-3">
            <Typography.Text variant="supporting">
                No components match “{query.trim()}”.
            </Typography.Text>
            <Button
                variant="outline"
                size="md"
                onclick={() => {
                    query = '';
                }}
            >
                Clear filter
            </Button>
        </section>
    {:else}
        <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
            <section aria-label="Component list" class="flex flex-col gap-10">
                {#each visibleGroups as group (group.id)}
                    <section aria-labelledby={`group-${group.id}`} class="flex flex-col gap-2">
                        <Typography.H2
                            id={`group-${group.id}`}
                            class="m-0 scroll-mt-20 text-[15px] leading-6 [font-weight:600]"
                        >
                            {group.heading}
                        </Typography.H2>
                        <ul
                            class="m-0 grid list-none gap-x-8 gap-y-0.5 p-0 sm:grid-cols-2 lg:grid-cols-1"
                        >
                            {#each group.items as component (component)}
                                <li>
                                    <a
                                        href={componentHref(component)}
                                        onpointerenter={(event) => {
                                            handlePointerEnter(event, component);
                                        }}
                                        onfocus={() => {
                                            preview(component);
                                        }}
                                        class={[
                                            '-mx-3 flex flex-col gap-0.5 rounded-[var(--radius-lg)] px-3 py-2 no-underline outline-none transition-colors [transition-duration:var(--motion-duration-hover)] hover:bg-secondary/60 focus-visible:shadow-[var(--focus-ring)] motion-reduce:transition-none',
                                            component === active && 'lg:bg-secondary/60'
                                        ]}
                                    >
                                        <span
                                            class="[font-weight:var(--font-weight-label)] text-foreground"
                                        >
                                            {sanitizeComponent(component)}
                                        </span>
                                        <span class="text-sm text-foreground-muted">
                                            {componentSummaries[component]}
                                        </span>
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </section>
                {/each}
            </section>
            {#if active}
                <aside
                    aria-label={`${sanitizeComponent(active)} preview`}
                    class="sticky top-20 hidden self-start rounded-[14px] bg-secondary/60 p-[7px] lg:block"
                >
                    {#key active}
                        <IndexPreview slug={active} source="docs" copyTabindex={0} />
                    {/key}
                </aside>
            {/if}
        </div>
    {/if}
</div>
