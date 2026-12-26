<script lang="ts">
    import ArrowDown from '@lucide/svelte/icons/arrow-down';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import CrmDealRow from './crm-deal-row.svelte';
    import { getCrm } from './crm-state.svelte.js';
    import type { SortKey } from './crm-types.js';

    const crm = getCrm();
    const allSelected = $derived(
        crm.visibleDeals.length > 0 && crm.selectedDeals.length === crm.visibleDeals.length
    );
    const headClass =
        'sticky top-0 z-20 h-9 bg-card px-3 text-left align-middle font-[var(--font-weight-label)] whitespace-nowrap text-foreground-muted [font-size:var(--font-size-label)] shadow-[inset_0_calc(-1*var(--border-size))_0_var(--color-border)]';
</script>

{#snippet sortable(key: SortKey, label: string, className: string)}
    {@const active = crm.sortKey === key}
    <th
        scope="col"
        aria-sort={active ? (crm.sortAscending ? 'ascending' : 'descending') : undefined}
        class={[headClass, className]}
    >
        <button
            type="button"
            class="group inline-flex h-7 items-center gap-1 rounded-[var(--radius-sm)] transition-colors [transition-duration:var(--motion-duration-hover)] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none {active
                ? 'text-foreground'
                : ''}"
            onclick={() => crm.sortBy(key)}
        >
            {label}
            <ArrowDown
                aria-hidden="true"
                class={[
                    'size-3 transition-[rotate,opacity] [transition-duration:var(--motion-duration-hover)] motion-reduce:transition-none',
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-60',
                    active && crm.sortAscending && 'rotate-180'
                ]}
            />
        </button>
    </th>
{/snippet}

<div
    class="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain scroll-pt-9 scroll-pb-40 pb-40 sm:scroll-pb-24 sm:pb-24"
>
    {#if crm.visibleDeals.length > 0}
        <table class="w-full table-fixed border-separate border-spacing-0">
            <thead>
                <tr>
                    <th scope="col" class={[headClass, 'hidden w-12 pr-0 pl-5 @lg:table-cell']}>
                        <Checkbox
                            checked={allSelected}
                            aria-label="Select all deals"
                            onCheckedChange={crm.selectAll}
                        />
                    </th>
                    {@render sortable('company', 'Company', '@max-lg:pl-4')}
                    <th scope="col" class={[headClass, 'hidden @5xl:table-cell']}>Deal</th>
                    {@render sortable('stage', 'Stage', 'w-30 @max-lg:pl-0 @lg:w-36')}
                    {@render sortable('value', 'Value', 'w-24 text-right [&_button]:flex-row-reverse @max-lg:pr-4 @max-lg:pl-1 @lg:w-28')}
                    <th scope="col" class={[headClass, 'hidden w-32 pl-8 @2xl:table-cell']}>
                        Owner
                    </th>
                    {@render sortable('closes', crm.view === 'closed' ? 'Closed' : 'Closes', 'hidden w-28 @3xl:table-cell')}
                    <th scope="col" class={[headClass, 'hidden w-32 @4xl:table-cell']}>
                        Last activity
                    </th>
                    <th scope="col" class={[headClass, 'hidden w-14 @lg:table-cell']}>
                        <span class="sr-only">Actions</span>
                    </th>
                </tr>
            </thead>
            <tbody>
                {#each crm.visibleDeals as deal (deal.id)}
                    <CrmDealRow {deal} />
                {/each}
            </tbody>
        </table>
    {:else}
        <div class="flex flex-col items-center gap-4 px-4 pt-24">
            <Typography.Title level={3}>
                {crm.filtered ? 'No deals match' : 'No deals here'}
            </Typography.Title>
            {#if crm.filtered}
                <Button variant="secondary" onclick={crm.clearFilters}>Clear filters</Button>
            {/if}
        </div>
    {/if}
</div>
