<script lang="ts">
    import { getDock } from '#lib/studio/dock-state.svelte.js';
    import { getElementTokens } from '#lib/studio/element-tokens.svelte.js';
    import { allTokenRows, tokenRowMatches, tokenSections } from '#lib/studio/token-rows.js';
    import { getTokenValues } from '#lib/studio/token-values.svelte.js';
    import DockIcon from './dock-icon.svelte';
    import TokenRow from './token-row.svelte';

    const dock = getDock();
    const elements = getElementTokens();
    const values = getTokenValues();

    let filter = $state<HTMLInputElement>();
    let scroller = $state<HTMLElement>();

    const query = $derived(dock.tokenQuery.trim().toLowerCase());
    const searching = $derived(query !== '');
    /** Reading the preview is slow, so it happens once per search rather than on every keystroke. */
    const componentNames = $derived.by(() => {
        if (!searching) {
            return null;
        }

        return new Map(
            allTokenRows.map((row) => {
                const names = elements.componentNames(row.definition.name).join(' ').toLowerCase();

                return [row.definition.name, names];
            })
        );
    });
    const matches = $derived(
        new Set(
            searching
                ? allTokenRows
                      .filter((row) => {
                          return (
                              tokenRowMatches(row, query) ||
                              componentNames?.get(row.definition.name)?.includes(query)
                          );
                      })
                      .map((row) => row.definition.name)
                : []
        )
    );
    const groups = $derived(
        tokenSections
            .filter((section) => searching || section.id === dock.tokenSection)
            .flatMap((section) => {
                return section.groups.map((group) => {
                    return {
                        ...group,
                        id: `${section.id}-${group.label}`
                    };
                });
            })
            .map((group) => {
                return {
                    id: group.id,
                    label: group.label,
                    rows: searching
                        ? group.rows.filter((row) => matches.has(row.definition.name))
                        : group.rows
                };
            })
            .filter((group) => group.rows.length > 0)
    );
    const rail = $derived(
        tokenSections.map((section) => {
            return {
                id: section.id,
                label: section.label,
                changes: section.groups
                    .flatMap((group) => group.rows)
                    .filter((row) => values.changed(row)).length
            };
        })
    );

    $effect(() => {
        if (dock.filterRequest > 0) {
            filter?.focus({ preventScroll: true });
            filter?.select();
        }
    });

    function clearFilter() {
        dock.tokenQuery = '';
        filter?.focus();
    }
</script>

<div class="flex flex-col gap-3">
    <label
        class="flex h-9 shrink-0 cursor-text items-center gap-2 rounded-xl bg-foreground/[0.05] px-3 text-foreground-muted transition-shadow duration-100 focus-within:shadow-[var(--focus-ring)]"
    >
        <DockIcon name="tokens" />
        <input
            bind:this={filter}
            bind:value={dock.tokenQuery}
            type="text"
            aria-label="Search tokens"
            placeholder="Search tokens or components"
            spellcheck="false"
            autocomplete="off"
            class="w-full min-w-0 bg-transparent text-foreground placeholder:text-foreground-muted focus:outline-none"
            onkeydown={(event) => {
                if (event.key === 'Escape' && dock.tokenQuery !== '') {
                    event.stopPropagation();
                    clearFilter();
                }
            }}
        />
        {#if dock.tokenQuery !== ''}
            <button
                type="button"
                aria-label="Clear search"
                class="-me-1.5 grid size-7 shrink-0 cursor-[var(--ui-cursor-interactive)] place-items-center rounded-lg transition-colors duration-100 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                onclick={clearFilter}
            >
                <DockIcon name="close" size={13} />
            </button>
        {/if}
    </label>

    <div class={['grid gap-x-5 gap-y-3', !searching && 'sm:grid-cols-[132px_minmax(0,1fr)]']}>
        {#if !searching}
            <div
                role="group"
                aria-label="Token groups"
                class="hide-scrollbar-all flex gap-0.5 overflow-x-auto sm:flex-col sm:overflow-visible"
            >
                {#each rail as section (section.id)}
                    {@const current = section.id === dock.tokenSection}
                    <button
                        type="button"
                        aria-pressed={current}
                        class={[
                            'flex h-9 shrink-0 cursor-[var(--ui-cursor-interactive)] items-center justify-between gap-2 rounded-[10px] px-3 font-medium transition-colors duration-100 focus-visible:shadow-[inset_0_0_0_2px_var(--color-ring)] focus-visible:outline-none',
                            current
                                ? 'bg-foreground/[0.08] text-foreground'
                                : 'text-foreground/75 hover:bg-foreground/[0.045] hover:text-foreground'
                        ]}
                        onclick={() => {
                            dock.tokenSection = section.id;
                            scroller?.scrollTo({ top: 0 });
                        }}
                    >
                        {section.label}
                        {#if section.changes > 0}
                            <span
                                class="font-normal text-foreground-muted tabular-nums"
                                aria-label={`${section.changes} changed`}
                            >
                                {section.changes}
                            </span>
                        {/if}
                    </button>
                {/each}
            </div>
        {/if}

        <div
            bind:this={scroller}
            role="group"
            aria-label="Tokens"
            class="-me-3 h-72 min-w-0 overflow-y-auto overscroll-contain pe-3"
        >
            {#each groups as group (group.id)}
                <section class="pb-3">
                    <h3
                        class="sticky top-0 z-10 m-0 bg-background py-1.5 text-[13px] leading-5 font-medium"
                    >
                        {group.label}
                    </h3>
                    {#each group.rows as row (row.definition.name)}
                        <div
                            role="group"
                            onpointerenter={() => {
                                elements.highlight(row.definition.name);
                            }}
                            onpointerleave={() => {
                                elements.highlight(null);
                            }}
                        >
                            <TokenRow {row} showName />
                        </div>
                    {/each}
                </section>
            {:else}
                <p class="m-0 py-10 text-center text-foreground-muted">
                    No tokens match “{dock.tokenQuery.trim()}”.
                </p>
            {/each}
        </div>
    </div>
</div>
