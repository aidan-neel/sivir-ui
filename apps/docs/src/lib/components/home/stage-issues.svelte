<script lang="ts">
    import ListFilter from '@lucide/svelte/icons/list-filter';
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Progress } from '@sivir-ui/svelte/components/progress';
    import { Switch } from '@sivir-ui/svelte/components/switch';
    import { cn } from '@sivir-ui/svelte/utils';
    import {
        activeCycle,
        focalIssue,
        nextCycle,
        type StageIssue,
        statusLabels
    } from './stage-data';
    import type { StageScene } from './stage-loop';
    import StageStatus from './stage-status.svelte';
    import StageStatusIcon from './stage-status-icon.svelte';

    let { scene }: { scene: StageScene } = $props();

    const total = activeCycle.issues.length;
    const focalEngaged = $derived(
        scene.menu === 'status' ||
            scene.hovered === 'focal-row' ||
            scene.hovered === 'status-trigger'
    );
    const completed = $derived(
        activeCycle.issues.filter((issue) => {
            const status = issue.id === focalIssue ? scene.status : issue.status;

            return status === 'done';
        }).length
    );
</script>

{#snippet row(issue: StageIssue, upcoming: boolean)}
    {@const focal = issue.id === focalIssue}
    <div
        data-target={focal ? 'focal-row' : undefined}
        class={cn(
            'grid h-[2.75rem] shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-border/60 px-4 text-label md:grid-cols-[3.75rem_minmax(0,1fr)_6.75rem_1.5rem] lg:grid-cols-[3.75rem_minmax(0,1fr)_6rem_7rem_1.5rem_3rem] lg:gap-x-4 md:px-5',
            focal && focalEngaged && 'bg-foreground/[0.03]'
        )}
    >
        <span
            class="font-mono [font-size:0.75rem] text-foreground-muted tabular-nums max-md:hidden"
        >
            {issue.id}
        </span>
        <span
            class={cn(
                'relative truncate [font-weight:var(--font-weight-label)]',
                upcoming ? 'text-foreground-muted' : 'text-foreground'
            )}
        >
            {issue.title}
            {#if focal}
                <span
                    data-target="aside"
                    class="absolute top-[40%] right-[0.75rem] lg:right-[6rem]"
                ></span>
            {/if}
        </span>
        <span class="truncate text-foreground-muted max-lg:hidden">{issue.area}</span>
        {#if focal}
            <StageStatus {scene} />
        {:else}
            <Badge
                variant="outline"
                class={cn('w-fit', upcoming && 'border-transparent text-foreground-muted')}
            >
                <StageStatusIcon status={issue.status} />
                {statusLabels[issue.status]}
            </Badge>
        {/if}
        <Avatar.Root
            class="size-[1.5rem] bg-foreground/[0.07] [font-size:0.53125rem] [font-weight:600] max-md:hidden"
        >
            <Avatar.Fallback>{issue.assignee}</Avatar.Fallback>
        </Avatar.Root>
        <span
            class="text-right [font-size:0.75rem] text-foreground-muted tabular-nums max-lg:hidden"
        >
            {issue.updated}
        </span>
    </div>
{/snippet}

<div class="flex min-w-0 flex-1 flex-col bg-[var(--stage-surface)]">
    <div
        class="flex h-[3rem] shrink-0 items-center gap-2.5 border-b border-border/60 px-4 text-label md:px-5"
    >
        <span class="[font-weight:600] text-foreground">{activeCycle.name}</span>
        <span class="text-foreground-muted tabular-nums">{total} issues</span>
        <span data-target="rest" class="ms-[12%] mt-2 self-center"></span>
        <div class="ms-auto flex items-center gap-2.5">
            <Progress
                value={completed}
                max={total}
                class="w-[5rem] bg-foreground/[0.1] [--motion-duration-panel:450ms] max-sm:hidden"
            />
            <span class="text-foreground-muted tabular-nums">{completed} of {total} done</span>
        </div>
        <div class="ms-5 flex items-center gap-4 max-lg:hidden">
            <div class="flex items-center gap-2 text-foreground-muted">
                Show done
                <Switch checked aria-label="Show done" />
            </div>
            <ListFilter size={14} class="text-foreground-muted" />
        </div>
    </div>

    <!-- Rows that don't fit wrap into a clipped second column, so the frame only shows whole rows. -->
    <div class="flex min-h-0 flex-1 flex-col flex-wrap content-start overflow-hidden *:w-full">
        {#each activeCycle.issues as issue (issue.id)}
            {@render row(issue, false)}
        {/each}
        <div
            class="flex h-[2.5rem] shrink-0 items-center gap-2.5 border-b border-border/60 bg-[var(--stage-rail)] px-4 text-label md:px-5"
        >
            <span class="[font-weight:600] text-foreground">{nextCycle.name}</span>
            <span class="text-foreground-muted tabular-nums">{nextCycle.issues.length} issues</span>
        </div>
        {#each nextCycle.issues as issue (issue.id)}
            {@render row(issue, true)}
        {/each}
    </div>
</div>
