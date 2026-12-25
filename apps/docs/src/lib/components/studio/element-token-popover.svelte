<script lang="ts">
    import { CHROME_SCOPE } from '#lib/studio/chrome-theme.js';
    import { elementName, getElementTokens } from '#lib/studio/element-tokens.svelte.js';
    import { surfaceTransition } from '#lib/studio/studio-chrome.js';
    import DockIcon from './dock/dock-icon.svelte';
    import TokenRow from './dock/token-row.svelte';

    let {
        target
    }: {
        target: Element;
    } = $props();

    const elements = getElementTokens();

    const iconClass =
        'grid size-8 shrink-0 cursor-[var(--ui-cursor-interactive)] place-items-center rounded-[10px] text-foreground-muted transition-colors duration-100 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none';

    const GAP = 12;
    const LABEL_CLEARANCE = 24;
    const EDGE = 12;
    const DOCK_CLEARANCE = 84;

    let popover = $state<HTMLElement>();
    let tab = $state('');
    let top = $state(0);
    let left = $state(0);
    let above = $state(false);

    const name = $derived(elementName(target));
    const activeSection = $derived(
        elements.sections.find((section) => {
            return section.id === tab;
        }) ?? elements.sections[0]
    );

    function place() {
        if (!popover) {
            return;
        }

        const rect = target.getBoundingClientRect();
        const width = popover.offsetWidth;
        const height = popover.offsetHeight;
        const fitsBelow = rect.bottom + GAP + height <= window.innerHeight - DOCK_CLEARANCE;
        const fitsAbove = rect.top - GAP - LABEL_CLEARANCE - height >= EDGE;
        const maxLeft = window.innerWidth - width - EDGE;

        above = !fitsBelow && fitsAbove;
        left = Math.max(EDGE, Math.min(rect.left, maxLeft));

        if (fitsBelow) {
            top = rect.bottom + GAP;
            return;
        }

        if (fitsAbove) {
            top = rect.top - GAP - LABEL_CLEARANCE - height;
            return;
        }

        top = Math.max(EDGE, window.innerHeight - height - DOCK_CLEARANCE);
    }

    $effect(() => {
        void target;

        if (!popover) {
            return;
        }

        let pending = 0;

        function schedule() {
            cancelAnimationFrame(pending);
            pending = requestAnimationFrame(place);
        }

        const observer = new ResizeObserver(schedule);

        observer.observe(popover);
        observer.observe(target);
        place();
        window.addEventListener('scroll', schedule, true);
        window.addEventListener('resize', schedule);

        return () => {
            cancelAnimationFrame(pending);
            observer.disconnect();
            window.removeEventListener('scroll', schedule, true);
            window.removeEventListener('resize', schedule);
        };
    });
</script>

<div
    bind:this={popover}
    role="region"
    aria-label={`${name} tokens`}
    class={[
        CHROME_SCOPE,
        'fixed z-[60] flex max-h-[min(30rem,calc(100svh-6.5rem))] w-88 max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-[18px] bg-background font-sans text-[13px] leading-5 text-foreground shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_16px_40px_-12px_rgb(0_0_0/0.18),0_2px_6px_rgb(0_0_0/0.05)] dark:shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_16px_40px_-12px_rgb(0_0_0/0.6)]'
    ]}
    style:top={`${top}px`}
    style:left={`${left}px`}
    style:transform-origin={above ? 'bottom left' : 'top left'}
    in:surfaceTransition={{ y: above ? 6 : -6 }}
    out:surfaceTransition={{ y: above ? 6 : -6, direction: 'out' }}
>
    <header class="flex shrink-0 items-center gap-0.5 pt-2 pr-2 pb-1.5 pl-4">
        <div class="flex min-w-0 flex-1 items-baseline gap-2">
            <h2 class="m-0 shrink-0 text-[13px] leading-5 font-medium">{name}</h2>
            <span class="truncate text-foreground-muted tabular-nums">
                {elements.detail(target)}
            </span>
        </div>
        {#if elements.changedRows.length > 0}
            <button
                type="button"
                class="h-8 shrink-0 cursor-[var(--ui-cursor-interactive)] rounded-[10px] px-2.5 font-medium transition-colors duration-100 hover:bg-foreground/[0.06] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
                onclick={() => {
                    elements.resetChanges();
                }}
            >
                Reset
            </button>
        {/if}
        {#if elements.parent}
            <button
                type="button"
                aria-label="Select parent"
                title="Select parent"
                class={iconClass}
                onclick={() => {
                    elements.selectParent();
                }}
            >
                <DockIcon name="parent" />
            </button>
        {/if}
        <button
            type="button"
            aria-label="Close"
            title="Close"
            class={iconClass}
            onclick={() => {
                elements.close();
            }}
        >
            <DockIcon name="close" />
        </button>
    </header>

    {#if elements.sections.length > 1}
        <div
            role="group"
            aria-label="Token groups"
            class="hide-scrollbar-all flex shrink-0 gap-0.5 overflow-x-auto px-2 pb-2"
        >
            {#each elements.sections as section (section.id)}
                {@const current = section.id === activeSection?.id}
                <button
                    type="button"
                    aria-pressed={current}
                    class={[
                        'h-8 shrink-0 cursor-[var(--ui-cursor-interactive)] rounded-[10px] px-2.5 font-medium transition-colors duration-100 focus-visible:shadow-[inset_0_0_0_2px_var(--color-ring)] focus-visible:outline-none',
                        current
                            ? 'bg-foreground/[0.08] text-foreground'
                            : 'text-foreground/75 hover:bg-foreground/[0.045] hover:text-foreground'
                    ]}
                    onclick={() => {
                        tab = section.id;
                    }}
                >
                    {section.label}
                </button>
            {/each}
        </div>
    {/if}

    <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-3">
        {#if activeSection}
            {#each activeSection.rows as row (row.definition.name)}
                <div
                    role="group"
                    onpointerenter={() => {
                        elements.highlight(row.definition.name);
                    }}
                    onpointerleave={() => {
                        elements.highlight(null);
                    }}
                    onfocusin={() => {
                        elements.highlight(row.definition.name);
                    }}
                    onfocusout={() => {
                        elements.highlight(null);
                    }}
                >
                    <TokenRow {row} />
                </div>
            {/each}
        {:else}
            <p class="m-0 py-4 text-foreground-muted">Nothing to edit here. Try the parent.</p>
        {/if}
    </div>
</div>
