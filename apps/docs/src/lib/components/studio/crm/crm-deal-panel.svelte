<script lang="ts">
    import X from '@lucide/svelte/icons/x';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { CopyButton } from '@sivir-ui/svelte/components/copy-button';
    import * as Select from '@sivir-ui/svelte/components/select';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import { onMount } from 'svelte';
    import DitherAvatar from '../dither-avatar.svelte';
    import CrmActivity from './crm-activity.svelte';
    import {
        formatDay,
        formatMoney,
        isOpenStage,
        nextStage,
        OWNERS,
        STAGE_LABELS,
        STAGES,
        TODAY
    } from './crm-stages.js';
    import { getCrm } from './crm-state.svelte.js';
    import type { Deal, OwnerName, StageId } from './crm-types.js';
    import StageMark from './stage-mark.svelte';

    let {
        deal,
        onClose
    }: {
        deal: Deal;
        onClose: () => void;
    } = $props();

    const crm = getCrm();
    const next = $derived(nextStage(deal.stage));
    const labelClass = 'w-20 shrink-0 text-foreground-muted';
    const fieldClass = '-ml-2.5 min-w-0 flex-1 px-2.5';
    let panel = $state<HTMLElement>();

    onMount(() => {
        panel?.focus({
            preventScroll: true
        });
    });

    function handleKeydown(event: KeyboardEvent) {
        if (event.key !== 'Escape') {
            return;
        }

        event.stopPropagation();
        onClose();
    }
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<aside
    bind:this={panel}
    aria-label={deal.company}
    tabindex="-1"
    class="flex w-96 shrink-0 flex-col overflow-hidden border-l-[length:var(--border-size)] border-border bg-card outline-none max-lg:absolute max-lg:inset-0 max-lg:z-30 max-lg:w-full max-lg:border-l-0"
    onkeydown={handleKeydown}
>
    <div class="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pb-40 sm:pb-24">
        <div class="flex items-start gap-3 px-5 pt-1 max-lg:pt-4">
            <DitherAvatar name={deal.company} shape="square" />
            <div class="flex min-w-0 flex-1 flex-col">
                <Typography.Title level={3} class="truncate leading-tight">
                    {deal.company}
                </Typography.Title>
                <span
                    class="truncate text-foreground-muted [font-size:var(--font-size-body)] leading-snug"
                >
                    {deal.title}
                </span>
            </div>
            <Button
                variant="ghost"
                size="icon"
                aria-label="Close deal"
                class="-mr-2 text-foreground-muted"
                onclick={onClose}
            >
                <X aria-hidden="true" />
            </Button>
        </div>

        <div class="flex gap-2 px-5 pt-4">
            {#if next}
                <Button class="flex-1" onclick={() => crm.moveTo([deal.id], next)}>
                    {next === 'won' ? 'Mark as won' : `Move to ${STAGE_LABELS[next]}`}
                </Button>
                <Button variant="secondary" onclick={() => crm.moveTo([deal.id], 'lost')}>
                    Mark as lost
                </Button>
            {:else}
                <Button
                    variant="secondary"
                    class="flex-1"
                    onclick={() => crm.moveTo([deal.id], 'negotiation')}
                >
                    Reopen deal
                </Button>
            {/if}
        </div>

        <div class="flex flex-col px-5 pt-4 [font-size:var(--font-size-body)]">
            <div class="flex h-9 items-center">
                <span class={labelClass}>Stage</span>
                <Select.Root
                    value={deal.stage}
                    onValueChange={(stage) => {
                        crm.moveTo([deal.id], stage as StageId);
                    }}
                >
                    <Select.Trigger variant="ghost" size="sm" class={fieldClass}>
                        <StageMark stage={deal.stage} />
                        {STAGE_LABELS[deal.stage]}
                    </Select.Trigger>
                    <Select.Content>
                        {#each STAGES as stage (stage)}
                            <Select.Item value={stage} label={STAGE_LABELS[stage]}>
                                <span class="flex items-center gap-2">
                                    <StageMark {stage} />
                                    {STAGE_LABELS[stage]}
                                </span>
                            </Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </div>
            <div class="flex h-9 items-center">
                <span class={labelClass}>Owner</span>
                <Select.Root
                    value={deal.owner}
                    onValueChange={(owner) => {
                        crm.assign([deal.id], owner as OwnerName);
                    }}
                >
                    <Select.Trigger variant="ghost" size="sm" class={fieldClass}>
                        {deal.owner}
                    </Select.Trigger>
                    <Select.Content>
                        {#each OWNERS as owner (owner)}
                            <Select.Item value={owner} label={owner}>{owner}</Select.Item>
                        {/each}
                    </Select.Content>
                </Select.Root>
            </div>
            <div class="flex h-9 items-center">
                <span class={labelClass}>Value</span>
                <span class="tabular-nums">{formatMoney(deal.value)}</span>
            </div>
            <div class="flex h-9 items-center">
                <span class={labelClass}>{isOpenStage(deal.stage) ? 'Closes' : 'Closed'}</span>
                <span
                    class={[
                        'tabular-nums',
                        isOpenStage(deal.stage) && deal.closes < TODAY && 'text-[var(--color-error)]'
                    ]}
                >
                    {formatDay(deal.closes)}
                </span>
            </div>
        </div>

        {#if deal.contact}
            <div class="flex items-center gap-3 px-5 pt-5 [font-size:var(--font-size-body)]">
                <DitherAvatar name={deal.contact.name} />
                <span class="flex min-w-0 flex-1 flex-col leading-snug">
                    <span class="truncate font-medium">{deal.contact.name}</span>
                    <span class="truncate text-foreground-muted">{deal.contact.role}</span>
                </span>
                <CopyButton
                    text={deal.contact.email}
                    label={`Copy ${deal.contact.email}`}
                    class="-mr-2 text-foreground-muted"
                />
            </div>
        {/if}

        <CrmActivity {deal} />
    </div>
</aside>
