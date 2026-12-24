<script lang="ts" module>
    import type { ComponentSlug } from '#lib/component-anatomy.js';

    const STATIC = [
        'alert-dialog',
        'avatar',
        'combobox',
        'command',
        'context-menu',
        'dropdown-menu',
        'fullscreen-nav',
        'hover-card',
        'modal',
        'navigation-menu',
        'popover',
        'select',
        'sheet',
        'skeleton',
        'toast',
        'tooltip'
    ] as const satisfies readonly ComponentSlug[];

    export type StaticSlug = (typeof STATIC)[number];

    export function isStaticSlug(slug: ComponentSlug): slug is StaticSlug {
        return STATIC.some((entry) => entry === slug);
    }
</script>

<script lang="ts">
    import Check from '@lucide/svelte/icons/check';
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import Search from '@lucide/svelte/icons/search';
    import X from '@lucide/svelte/icons/x';
    import * as Avatar from '@sivir-ui/svelte/components/avatar';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { Input } from '@sivir-ui/svelte/components/input';
    import { Skeleton } from '@sivir-ui/svelte/components/skeleton';
    import { cn } from '@sivir-ui/svelte/utils';
    import { ditherAvatar } from './dither-avatar';

    type MenuItem = {
        label: string;
        active?: boolean;
        checked?: boolean;
        separated?: boolean;
    };

    let { slug }: { slug: StaticSlug } = $props();

    const menus: Partial<Record<StaticSlug, MenuItem[]>> = {
        combobox: [
            { label: 'SvelteKit', active: true, checked: true },
            { label: 'Svelte with Vite' },
            { label: 'Svelte Native' }
        ],
        command: [
            { label: 'New issue', active: true },
            { label: 'New project' },
            { label: 'New label' }
        ],
        'context-menu': [
            { label: 'Open in new tab', active: true },
            { label: 'Copy link' },
            { label: 'Rename' },
            { label: 'Move to trash', separated: true }
        ],
        'dropdown-menu': [
            { label: 'Rename' },
            { label: 'Duplicate', active: true },
            { label: 'Archive', separated: true }
        ],
        select: [
            { label: 'Daily' },
            { label: 'Weekly', active: true, checked: true },
            { label: 'Monthly' }
        ]
    };
    const products = [
        { title: 'Issues', description: 'Plan and track the work' },
        { title: 'Docs', description: 'Write next to the work' }
    ];
    const pages = ['Product', 'Customers', 'Pricing', 'Changelog'];
    const avatar = ditherAvatar(['#0b5563', '#2a9d8f', '#b9e4c9']);
    const people = [
        { size: 'sm', src: ditherAvatar(['#d92d4a', '#ff6b4a', '#ffd166']) },
        { size: 'md', src: avatar },
        { size: 'lg', src: ditherAvatar(['#3b2b8c', '#7b61ff', '#f3a6c8']) }
    ] as const;

    const titleClass = 'm-0 text-[15px] leading-[1.35] [font-weight:600] text-foreground';
    const textClass = 'm-0 text-[14px] leading-[1.45] [font-weight:400] text-foreground-muted';
</script>

{#snippet menu(items: MenuItem[], className?: string)}
    <div
        class={cn(
            className,
            'sivir-modal-frame shadow-[var(--elevation-float)] [--sivir-modal-inset:2px]'
        )}
    >
        <div class="sivir-inset-surface p-1">
            {#each items as item (item.label)}
                {#if item.separated}
                    <div class="sivir-menu-separator"></div>
                {/if}
                <div class={cn('sivir-menu-item', item.active && 'bg-secondary')}>
                    {item.label}
                    {#if item.checked}
                        <Check />
                    {/if}
                </div>
            {/each}
        </div>
    </div>
{/snippet}

{#snippet dialog(title: string, description: string, cancel: string, confirm: string, destructive: boolean)}
    <div class="sivir-modal-frame w-full max-w-[300px] shadow-[var(--elevation-float)]">
        <div data-ui="modal-surface" class="p-4">
            <p class={titleClass}>{title}</p>
            <p class={cn(textClass, 'mt-1')}>{description}</p>
        </div>
        <div class="flex justify-end gap-2 p-1.5">
            <Button variant="ghost" size="sm">{cancel}</Button>
            <Button variant={destructive ? 'destructive' : 'primary'} size="sm">{confirm}</Button>
        </div>
    </div>
{/snippet}

{#if slug === 'dropdown-menu' || slug === 'select'}
    <div class="flex w-[190px] flex-col gap-1.5">
        <Button variant="outline" class="w-full justify-between">
            {slug === 'select' ? 'Weekly' : 'Options'}
            <ChevronDown class="text-foreground-muted" />
        </Button>
        {@render menu(menus[slug] ?? [])}
    </div>
{:else if slug === 'context-menu'}
    {@render menu(menus[slug] ?? [], 'w-[190px]')}
{:else if slug === 'combobox'}
    <div class="flex w-[280px] flex-col gap-1.5">
        <Button variant="outline" class="w-full justify-between border-primary ring-1 ring-primary">
            sv
            <ChevronDown class="text-foreground-muted" />
        </Button>
        {@render menu(menus[slug] ?? [])}
    </div>
{:else if slug === 'avatar'}
    <div class="flex items-center gap-3">
        {#each people as person (person.size)}
            <Avatar.Root size={person.size}>
                <Avatar.Image src={person.src} alt="" />
            </Avatar.Root>
        {/each}
    </div>
{:else if slug === 'command'}
    <div
        class="sivir-modal-frame w-[300px] shadow-[var(--elevation-float)] [--sivir-modal-inset:2px]"
    >
        <div class="sivir-inset-surface">
            <div
                class="flex h-[40px] items-center gap-2 border-b border-border px-3 text-[14px] text-foreground"
            >
                <Search size={15} class="text-foreground-muted" />
                new
            </div>
            <div class="p-1">
                {#each menus[slug] ?? [] as item (item.label)}
                    <div class={cn('sivir-menu-item', item.active && 'bg-secondary')}>
                        {item.label}
                    </div>
                {/each}
            </div>
        </div>
    </div>
{:else if slug === 'alert-dialog'}
    {@render dialog('Delete this project?', 'You can’t undo this.', 'Keep it', 'Delete', true)}
{:else if slug === 'modal'}
    <div class="sivir-modal-frame w-full max-w-[300px] shadow-[var(--elevation-float)]">
        <div data-ui="modal-surface" class="flex flex-col gap-3 p-4">
            <p class={titleClass}>Rename project</p>
            <Input value="Field notes" aria-label="Project name" />
        </div>
        <div class="flex justify-end gap-2 p-1.5">
            <Button variant="ghost" size="sm">Cancel</Button>
            <Button size="sm">Save</Button>
        </div>
    </div>
{:else if slug === 'sheet'}
    <div
        class="flex h-[176px] w-full justify-end overflow-hidden rounded-[7px] bg-foreground/[0.08] p-1.5"
    >
        <div class="sivir-modal-frame flex w-[190px] flex-col shadow-[var(--elevation-float)]">
            <div data-ui="modal-surface" class="flex-1 p-3.5">
                <div class="flex items-center justify-between">
                    <p class={titleClass}>Filters</p>
                    <X size={15} class="text-foreground-muted" />
                </div>
                <p class={cn(textClass, 'mt-1')}>Open issues, updated this week.</p>
            </div>
            <div class="flex justify-end p-1">
                <Button size="sm">Apply</Button>
            </div>
        </div>
    </div>
{:else if slug === 'popover'}
    <div class="flex flex-col items-center gap-1.5">
        <Button variant="outline">Share</Button>
        <div
            class="sivir-modal-frame w-[260px] shadow-[var(--elevation-float)] [--sivir-modal-inset:2px]"
        >
            <div class="sivir-inset-surface flex flex-col gap-2.5 p-3">
                <p class={titleClass}>Invite to project</p>
                <Input value="sam@example.com" aria-label="Email" />
            </div>
        </div>
    </div>
{:else if slug === 'hover-card'}
    <div class="flex flex-col items-start gap-1.5">
        <span class="text-[14px] text-foreground underline underline-offset-2">Mira</span>
        <div
            class="sivir-modal-frame w-[250px] shadow-[var(--elevation-float)] [--sivir-modal-inset:2px]"
        >
            <div class="sivir-inset-surface flex items-center gap-3 p-3">
                <Avatar.Root class="size-[40px]">
                    <Avatar.Image src={avatar} alt="" />
                </Avatar.Root>
                <div>
                    <p class={titleClass}>Mira</p>
                    <p class={textClass}>Design engineer</p>
                </div>
            </div>
        </div>
    </div>
{:else if slug === 'tooltip'}
    <div class="flex flex-col items-center gap-2">
        <span
            class="rounded-[var(--radius-md)] bg-foreground px-2.5 py-1.5 text-[13px] text-background"
        >
            Copy link
        </span>
        <Button variant="outline">Share</Button>
    </div>
{:else if slug === 'toast'}
    <div
        class="flex w-full max-w-[300px] items-start gap-3 rounded-[var(--radius-lg)] border border-border bg-panel p-4 shadow-[var(--elevation-float)]"
    >
        <span
            class="mt-px flex size-[20px] shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-success-soft text-[var(--color-success)]"
        >
            <Check size={13} />
        </span>
        <div class="min-w-0">
            <p class={titleClass}>Changes published</p>
            <p class={textClass}>Your site is live.</p>
        </div>
    </div>
{:else if slug === 'navigation-menu'}
    <div class="flex w-[270px] flex-col gap-1.5">
        <div class="flex gap-1">
            <Button variant="ghost" class="bg-foreground/[0.08]">
                Products
                <ChevronDown class="rotate-180" />
            </Button>
            <Button variant="ghost">Pricing</Button>
        </div>
        <div class="sivir-modal-frame shadow-[var(--elevation-float)] [--sivir-modal-inset:2px]">
            <div class="sivir-inset-surface p-1">
                {#each products as product, index (product.title)}
                    <div
                        class={cn(
                            'rounded-[var(--radius-lg)] px-2.5 py-1.5',
                            index === 0 && 'bg-secondary'
                        )}
                    >
                        <p class="m-0 text-[14px] leading-[1.35] text-foreground">
                            {product.title}
                        </p>
                        <p
                            class="m-0 text-[13px] leading-[1.4] [font-weight:400] text-foreground-muted"
                        >
                            {product.description}
                        </p>
                    </div>
                {/each}
            </div>
        </div>
    </div>
{:else if slug === 'fullscreen-nav'}
    <div
        class="flex h-[176px] w-[220px] flex-col rounded-[14px] border border-border bg-card px-4 py-3 shadow-[var(--elevation-float)]"
    >
        <X size={16} class="self-end text-foreground-muted" />
        <div class="mt-1 flex flex-col gap-1.5">
            {#each pages as entry (entry)}
                <span class="text-[19px] leading-[1.35] tracking-[-0.02em] text-foreground">
                    {entry}
                </span>
            {/each}
        </div>
    </div>
{:else if slug === 'skeleton'}
    <div class="flex w-[260px] items-center gap-3">
        <Skeleton w={44} h={44} class="shrink-0 rounded-full" />
        <div class="flex flex-1 flex-col gap-2.5">
            <Skeleton h={11} class="w-[60%]" />
            <Skeleton h={11} />
        </div>
    </div>
{/if}
