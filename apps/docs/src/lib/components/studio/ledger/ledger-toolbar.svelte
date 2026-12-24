<script lang="ts">
    import Bell from '@lucide/svelte/icons/bell';
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import CreditCard from '@lucide/svelte/icons/credit-card';
    import LifeBuoy from '@lucide/svelte/icons/life-buoy';
    import LogOut from '@lucide/svelte/icons/log-out';
    import Settings from '@lucide/svelte/icons/settings';
    import User from '@lucide/svelte/icons/user';
    import { Badge } from '@sivir-ui/svelte/components/badge';
    import { Button } from '@sivir-ui/svelte/components/button';
    import * as DropdownMenu from '@sivir-ui/svelte/components/dropdown-menu';
    import * as Popover from '@sivir-ui/svelte/components/popover';
    import Shortcut from '@sivir-ui/svelte/components/shortcut';
    import * as Typography from '@sivir-ui/svelte/components/typography';
    import DitherAvatar from '../dither-avatar.svelte';
    import { getLedger, notify } from './ledger-state.svelte.js';

    const ledger = getLedger();
</script>

<div role="toolbar" class="flex flex-wrap items-center justify-between gap-2">
    <DropdownMenu.Root>
        <DropdownMenu.Trigger variant="quiet" class="min-w-0 justify-start px-0">
            <DitherAvatar name="Northline" size="sm" shape="square" />
            <Typography.Text variant="supporting" class="truncate text-foreground">
                {ledger.companyName}
            </Typography.Text>
            <ChevronDown size={14} class="text-foreground-muted" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content>
            <DropdownMenu.Label>Workspace</DropdownMenu.Label>
            <DropdownMenu.Item>Northstar Ledger</DropdownMenu.Item>
            <DropdownMenu.Item>Personal books</DropdownMenu.Item>
            <DropdownMenu.Item
                callback={() =>
            notify(
                'Workspace created',
                'A blank ledger is ready.'
            )}
            >
                Create workspace
            </DropdownMenu.Item>
        </DropdownMenu.Content>
    </DropdownMenu.Root>
    <div class="ml-auto flex items-center gap-1">
        <Popover.Root placement="bottom-end" inert={false}>
            <Popover.Trigger
                variant="ghost"
                size="icon"
                class="relative"
                aria-label="Notifications"
            >
                <Bell size={16} />
                {#if ledger.unreadNotificationCount > 0}
                    <Badge
                        variant="error"
                        class="pointer-events-none absolute top-0.5 right-0.5 size-3.5 min-w-3.5 bg-[var(--color-error)] p-0 text-[length:var(--font-size-meta)] text-[var(--color-on-primary)] leading-none"
                    >
                        {ledger.unreadNotificationCount}
                    </Badge>
                {/if}
            </Popover.Trigger>
            <Popover.Content class="w-80" surfaceClass="p-2" lockScroll={false}>
                <div class="flex items-center justify-between px-2 pt-1 pb-1.5">
                    <Popover.Title class="text-[length:var(--font-size-body)] leading-snug">
                        Notifications
                    </Popover.Title>
                    {#if ledger.unreadNotificationCount > 0}
                        <Typography.Metadata class="tabular-nums">
                            {ledger.unreadNotificationCount}
                            new
                        </Typography.Metadata>
                    {/if}
                </div>
                <div class="flex flex-col gap-0.5">
                    {#each ledger.notifications as notification (notification.id)}
                        <Button
                            unstyled
                            class="flex w-full items-start justify-start gap-3 rounded-[var(--radius-md)] px-2 py-2 text-left select-none transition-[background-color,border-color,color] [transition-duration:var(--motion-duration-hover)] hover:cursor-[var(--ui-cursor-interactive)] hover:bg-foreground/[0.08] focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]"
                            onclick={() => ledger.markNotificationRead(notification.id)}
                        >
                            <span class="flex min-w-0 flex-1 flex-col items-start gap-0.5">
                                <span
                                    class="w-full text-left text-[length:var(--font-size-body)] leading-snug text-pretty text-foreground {notification.read
                                ? 'font-normal'
                                : 'font-medium'}"
                                >
                                    {notification.title}
                                </span>
                                <Typography.Metadata class="tabular-nums">
                                    {notification.detail}
                                </Typography.Metadata>
                            </span>
                            {#if !notification.read}
                                <Badge variant="secondary" class="mt-0.5 shrink-0 self-start">
                                    New
                                </Badge>
                            {/if}
                        </Button>
                    {/each}
                </div>
            </Popover.Content>
        </Popover.Root>
        <DropdownMenu.Root>
            <DropdownMenu.Trigger variant="quiet" size="icon" aria-label="Open profile menu">
                <DitherAvatar name="Alex Nolan" size="sm" />
            </DropdownMenu.Trigger>
            <DropdownMenu.Content class="min-w-[16rem]">
                <DropdownMenu.Label>
                    <span class="text-[0.7rem] text-foreground-muted"> avery@northstar.dev </span>
                </DropdownMenu.Label>
                <DropdownMenu.Item callback={() => (ledger.view = 'settings')}>
                    <span class="flex items-center gap-2">
                        <User size={13} />
                        Profile
                    </span>
                    <Shortcut shortcut="shift+cmd+P" />
                </DropdownMenu.Item>
                <DropdownMenu.Item callback={() => (ledger.view = 'settings')}>
                    <span class="flex items-center gap-2">
                        <Settings size={13} />
                        Preferences
                    </span>
                    <Shortcut shortcut="cmd+," />
                </DropdownMenu.Item>
                <DropdownMenu.Item
                    callback={() =>
                notify(
                    'Billing opened',
                    'The billing portal is on its way.'
                )}
                >
                    <span class="flex items-center gap-2">
                        <CreditCard size={13} />
                        Billing
                    </span>
                    <Shortcut shortcut="cmd+B" />
                </DropdownMenu.Item>
                <DropdownMenu.Item
                    callback={() =>
                notify(
                    'Support pinged',
                    'We will follow up shortly.'
                )}
                >
                    <span class="flex items-center gap-2">
                        <LifeBuoy size={13} />
                        Help & feedback
                    </span>
                </DropdownMenu.Item>
                <DropdownMenu.Item
                    callback={() =>
                notify('Signed out', 'The session ended.')}
                >
                    <span class="flex items-center gap-2 text-[var(--color-error)]">
                        <LogOut size={13} />
                        Sign out
                    </span>
                    <Shortcut shortcut="shift+cmd+Q" />
                </DropdownMenu.Item>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    </div>
</div>
