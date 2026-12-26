<script lang="ts">
    import Ellipsis from '@lucide/svelte/icons/ellipsis';
    import { Checkbox } from '@sivir-ui/svelte/components/checkbox';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import DitherAvatar from '../dither-avatar.svelte';
    import { formatDay, formatMoney, isOpenStage, STAGE_LABELS, TODAY } from './crm-stages.js';
    import { getCrm, isStalled } from './crm-state.svelte.js';
    import type { Deal } from './crm-types.js';
    import StageMark from './stage-mark.svelte';

    let {
        deal
    }: {
        deal: Deal;
    } = $props();

    const crm = getCrm();
    const selected = $derived(crm.selected.includes(deal.id));
    const open = $derived(crm.openId === deal.id);
    const late = $derived(isOpenStage(deal.stage) && deal.closes < TODAY);
    let row = $state<HTMLElement>();
    const cellClass = 'h-11 px-3 align-middle';

    $effect(() => {
        if (open) {
            row?.scrollIntoView({
                block: 'nearest'
            });
        }
    });
</script>

<tr
    bind:this={row}
    class={[
        'group relative [font-size:var(--font-size-body)] transition-colors [transition-duration:var(--motion-duration-hover)]',
        open || selected ? 'bg-primary/[0.08]' : 'hover:bg-foreground/[0.03]'
    ]}
>
    <td class={[cellClass, 'relative z-10 hidden pr-0 pl-5 @lg:table-cell']}>
        <Checkbox
            checked={selected}
            aria-label={`Select ${deal.company}`}
            onCheckedChange={(checked) => crm.select(deal.id, checked)}
        />
    </td>
    <td class={[cellClass, '@max-lg:pl-4']}>
        <button
            type="button"
            data-deal={deal.id}
            aria-expanded={open}
            class="flex w-full min-w-0 items-center gap-2.5 rounded-[var(--radius-sm)] text-left font-medium outline-none after:absolute after:inset-0 focus-visible:after:rounded-[var(--radius-md)] focus-visible:after:shadow-[inset_0_0_0_2px_var(--color-primary)]"
            onclick={() => crm.showDeal(deal.id)}
        >
            <DitherAvatar name={deal.company} size="sm" shape="square" />
            <span class="truncate">{deal.company}</span>
        </button>
    </td>
    <td class={[cellClass, 'hidden truncate text-foreground-muted @5xl:table-cell']}>
        {deal.title}
    </td>
    <td class={[cellClass, '@max-lg:pl-0']}>
        <span class="flex items-center gap-2 whitespace-nowrap">
            <StageMark stage={deal.stage} />
            {STAGE_LABELS[deal.stage]}
        </span>
    </td>
    <td class={[cellClass, 'text-right tabular-nums @max-lg:pr-4 @max-lg:pl-1']}>
        {formatMoney(deal.value)}
    </td>
    <td class={[cellClass, 'hidden pl-8 @2xl:table-cell']}>
        <span class="flex items-center gap-2">
            <DitherAvatar name={deal.owner} size="sm" />
            {deal.owner}
        </span>
    </td>
    <td
        class={[
            cellClass,
            'hidden whitespace-nowrap tabular-nums @3xl:table-cell',
            late && 'text-[var(--color-error)]'
        ]}
    >
        {formatDay(deal.closes)}
    </td>
    <td
        class={[
            cellClass,
            'hidden whitespace-nowrap tabular-nums @4xl:table-cell',
            isStalled(deal) ? 'text-[var(--color-warning)]' : 'text-foreground-muted'
        ]}
    >
        {formatDay(deal.lastActivity)}
    </td>
    <td class={[cellClass, 'relative z-10 hidden pr-3 pl-0 text-right @lg:table-cell']}>
        <DropdownMenu.Root>
            <DropdownMenu.Trigger
                variant="ghost"
                size="icon"
                aria-label={`Actions for ${deal.company}`}
                class="text-foreground-muted"
            >
                <Ellipsis aria-hidden="true" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content>
                {#if isOpenStage(deal.stage)}
                    <DropdownMenu.Item callback={() => crm.moveTo([deal.id], 'won')}>
                        Mark as won
                    </DropdownMenu.Item>
                    <DropdownMenu.Item callback={() => crm.moveTo([deal.id], 'lost')}>
                        Mark as lost
                    </DropdownMenu.Item>
                {:else}
                    <DropdownMenu.Item callback={() => crm.moveTo([deal.id], 'negotiation')}>
                        Reopen
                    </DropdownMenu.Item>
                {/if}
                <DropdownMenu.Separator />
                <DropdownMenu.Item callback={() => crm.remove([deal.id])}>
                    <span class="text-[var(--color-error)]">Delete</span>
                </DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    </td>
</tr>
