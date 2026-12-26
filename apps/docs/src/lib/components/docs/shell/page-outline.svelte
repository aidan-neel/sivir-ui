<script lang="ts">
    import { tick } from 'svelte';
    import { page } from '$app/state';

    type OutlineEntry = {
        id: string;
        label: string;
        nested: boolean;
        heading: HTMLElement;
    };

    let { article }: { article: HTMLElement | undefined } = $props();

    const HEADINGS = '.docs-section-heading, .docs-subsection-heading, h2[id]';
    const ACTIVE_OFFSET = 96;

    let entries = $state.raw<OutlineEntry[]>([]);
    let activeId = $state<string>();

    function readOutline(root: HTMLElement) {
        const found = new Map<string, OutlineEntry>();

        for (const heading of root.querySelectorAll<HTMLElement>(HEADINGS)) {
            const id = heading.closest('[id]')?.id;
            const nested = heading.classList.contains('docs-subsection-heading');
            const inReference = nested && heading.closest('#api-reference') !== null;

            if (
                !id ||
                found.has(id) ||
                inReference ||
                heading.closest('[data-component-preview]')
            ) {
                continue;
            }

            found.set(id, {
                id,
                label: heading.textContent?.trim() ?? '',
                nested,
                heading
            });
        }

        return [...found.values()];
    }

    function findActive(scroller: HTMLElement) {
        const atEnd = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;

        if (atEnd && scroller.scrollTop > 0) {
            return entries.at(-1)?.id;
        }

        const line = scroller.getBoundingClientRect().top + ACTIVE_OFFSET;
        const passed = entries.filter((entry) => {
            return entry.heading.getBoundingClientRect().top <= line;
        });

        return (passed.at(-1) ?? entries[0])?.id;
    }

    $effect(() => {
        void page.url.pathname;
        const scroller = article?.closest<HTMLElement>('[data-docs-scroller]');

        if (!article || !scroller) {
            return;
        }

        let frame = 0;

        function update() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                if (scroller) {
                    activeId = findActive(scroller);
                }
            });
        }

        void tick().then(() => {
            if (article) {
                entries = readOutline(article);
                update();
            }
        });
        scroller.addEventListener('scroll', update, { passive: true });

        return () => {
            cancelAnimationFrame(frame);
            scroller.removeEventListener('scroll', update);
        };
    });
</script>

{#if entries.length > 1}
    <nav aria-label="On this page">
        <ul class="m-0 flex list-none flex-col p-0">
            {#each entries as entry (entry.id)}
                <li>
                    <a
                        href={`#${entry.id}`}
                        aria-current={entry.id === activeId ? 'location' : undefined}
                        class={[
                            'block truncate rounded-[var(--radius-sm)] text-sm leading-[30px] [font-weight:400] text-foreground-muted no-underline transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none aria-[current=location]:[font-weight:500] aria-[current=location]:text-foreground',
                            entry.nested && 'pl-3.5'
                        ]}
                    >
                        {entry.label}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>
{/if}
