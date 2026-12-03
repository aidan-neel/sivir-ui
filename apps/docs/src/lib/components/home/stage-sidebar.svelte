<script lang="ts">
    import Accessibility from '@lucide/svelte/icons/accessibility';
    import BookOpen from '@lucide/svelte/icons/book-open';
    import CircleDot from '@lucide/svelte/icons/circle-dot';
    import Component from '@lucide/svelte/icons/component';
    import Flag from '@lucide/svelte/icons/flag';
    import Folder from '@lucide/svelte/icons/folder';
    import GitPullRequest from '@lucide/svelte/icons/git-pull-request';
    import Inbox from '@lucide/svelte/icons/inbox';
    import Package from '@lucide/svelte/icons/package';
    import PenTool from '@lucide/svelte/icons/pen-tool';
    import Settings from '@lucide/svelte/icons/settings';
    import Tag from '@lucide/svelte/icons/tag';
    import UserRound from '@lucide/svelte/icons/user-round';
    import { cn } from '@sivir-ui/svelte/utils';

    type Item = {
        label: string;
        icon: typeof Inbox;
        count?: number;
        active?: boolean;
    };

    type Group = {
        label?: string;
        items: readonly Item[];
    };

    const groups: readonly Group[] = [
        {
            items: [
                { label: 'Inbox', icon: Inbox, count: 3 },
                { label: 'Issues', icon: CircleDot, active: true },
                { label: 'Reviews', icon: GitPullRequest, count: 2 },
                { label: 'Releases', icon: Tag }
            ]
        },
        {
            label: 'Teams',
            items: [
                { label: 'Design', icon: PenTool },
                { label: 'Components', icon: Component },
                { label: 'Docs', icon: BookOpen },
                { label: 'Registry', icon: Package }
            ]
        },
        {
            label: 'Views',
            items: [
                { label: 'Assigned to me', icon: UserRound },
                { label: 'Release blockers', icon: Flag },
                { label: 'Accessibility', icon: Accessibility }
            ]
        },
        {
            label: 'Projects',
            items: [
                { label: 'Theme studio', icon: Folder },
                { label: 'Overlay polish', icon: Folder },
                { label: 'Docs refresh', icon: Folder },
                { label: 'Agent skill', icon: Folder }
            ]
        }
    ];
</script>

<div
    class="flex w-[12.5rem] shrink-0 flex-col border-r border-border/70 bg-[var(--stage-rail)] text-label max-md:hidden"
>
    <!-- Groups that don't fit wrap into a clipped second column instead of cutting off mid-item. -->
    <div
        class="flex min-h-0 flex-1 flex-col flex-wrap content-start gap-x-2.5 gap-y-5 overflow-hidden px-2.5 py-3 *:w-full"
    >
        {#each groups as group, index (index)}
            <div class="flex flex-col gap-px">
                {#if group.label}
                    <div
                        class="flex h-[1.75rem] items-center px-2.5 [font-size:0.75rem] text-foreground-muted"
                    >
                        {group.label}
                    </div>
                {/if}
                {#each group.items as item (item.label)}
                    <div
                        class={cn(
                            'flex h-[1.875rem] items-center gap-2.5 rounded-[var(--radius-md)] px-2.5',
                            item.active
                                ? 'bg-foreground/[0.06] text-foreground'
                                : 'text-foreground-muted'
                        )}
                    >
                        <item.icon
                            size={14}
                            class={cn('shrink-0', item.active && 'text-primary')}
                        />
                        <span class="flex-1 truncate [font-weight:var(--font-weight-label)]">
                            {item.label}
                        </span>
                        {#if item.count}
                            <span class="[font-size:0.75rem] tabular-nums">{item.count}</span>
                        {/if}
                    </div>
                {/each}
            </div>
        {/each}
    </div>
    <div
        class="flex h-[2.75rem] shrink-0 items-center gap-2.5 border-t border-border/70 px-5 text-foreground-muted"
    >
        <span class="size-[0.4375rem] shrink-0 rounded-full bg-success"></span>
        <span class="flex-1 truncate [font-weight:var(--font-weight-label)]">All synced</span>
        <Settings size={14} class="shrink-0" />
    </div>
</div>
