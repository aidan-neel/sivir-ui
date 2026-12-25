<script lang="ts">
    import Search from '@lucide/svelte/icons/search';
    import X from '@lucide/svelte/icons/x';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import { Input } from '@sivir-ui/svelte/components/input';
    import * as Select from '@sivir-ui/svelte/components/select';
    import DitherAvatar from '../dither-avatar.svelte';
    import { OPEN_STAGES, OWNERS, STAGE_LABELS, STAGES } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import StageMark from './stage-mark.svelte';

    const crm = getCrm();
    const stageOptions = $derived(crm.view === 'closed' ? (['won', 'lost'] as const) : OPEN_STAGES);
    const selectedIds = $derived(crm.selectedDeals.map((deal) => deal.id));
</script>

<div role="toolbar" aria-label="Deals" class="flex h-12 shrink-0 items-start gap-2 px-4 sm:px-5">
    {#if selectedIds.length > 0}
        <div class="flex min-w-0 flex-1 items-center gap-2">
            <span class="mr-1 whitespace-nowrap tabular-nums [font-size:var(--font-size-body)]">
                {selectedIds.length}
                selected
            </span>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger variant="secondary">Move to</DropdownMenu.Trigger>
                <DropdownMenu.Content>
                    {#each STAGES as stage (stage)}
                        <DropdownMenu.Item callback={() => crm.moveTo(selectedIds, stage)}>
                            <span class="flex items-center gap-2">
                                <StageMark {stage} />
                                {STAGE_LABELS[stage]}
                            </span>
                        </DropdownMenu.Item>
                    {/each}
                </DropdownMenu.Content>
            </DropdownMenu.Root>
            <DropdownMenu.Root>
                <DropdownMenu.Trigger variant="secondary">Assign</DropdownMenu.Trigger>
                <DropdownMenu.Content>
                    {#each OWNERS as owner (owner)}
                        <DropdownMenu.Item callback={() => crm.assign(selectedIds, owner)}>
                            <span class="flex items-center gap-2">
                                <DitherAvatar name={owner} size="sm" />
                                {owner}
                            </span>
                        </DropdownMenu.Item>
                    {/each}
                </DropdownMenu.Content>
            </DropdownMenu.Root>
            <Button variant="destructive" onclick={() => crm.remove(selectedIds)}>Delete</Button>
            <Button
                variant="ghost"
                size="icon"
                aria-label="Clear selection"
                class="ml-auto text-foreground-muted"
                onclick={() => crm.selectAll(false)}
            >
                <X aria-hidden="true" />
            </Button>
        </div>
    {:else}
        <div
            class="min-w-0 flex-1 [--size-control-md:calc(var(--size-button-md,var(--sivir-space-10))-var(--size-hairline))] @2xl:max-w-72"
        >
            <Input
                bind:value={crm.query}
                type="search"
                aria-label="Search deals"
                placeholder="Search"
            >
                {#snippet leading()}
                    <Search aria-hidden="true" />
                {/snippet}
            </Input>
        </div>
        <Select.Root bind:value={crm.stage}>
            <Select.Trigger aria-label="Stage">
                {crm.stage === 'all' ? 'All stages' : STAGE_LABELS[crm.stage]}
            </Select.Trigger>
            <Select.Content>
                <Select.Item value="all" label="All stages">All stages</Select.Item>
                {#each stageOptions as stage (stage)}
                    <Select.Item value={stage} label={STAGE_LABELS[stage]}>
                        <span class="flex items-center gap-2">
                            <StageMark {stage} />
                            {STAGE_LABELS[stage]}
                        </span>
                    </Select.Item>
                {/each}
            </Select.Content>
        </Select.Root>
        {#if crm.view !== 'mine'}
            <div class="hidden @lg:block">
                <Select.Root bind:value={crm.owner}>
                    <Select.Trigger aria-label="Owner">
                        {crm.owner === 'all' ? 'All owners' : crm.owner}
                    </Select.Trigger>
                    <Select.Content>
                        <Select.Item value="all" label="All owners">All owners</Select.Item>
                        {#each OWNERS as owner (owner)}
                            <Select.Item value={owner} label={owner}>{owner}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </div>
        {/if}
    {/if}
</div>
