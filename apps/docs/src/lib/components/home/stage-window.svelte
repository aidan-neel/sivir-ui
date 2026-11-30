<script lang="ts">
    import ChevronDown from '@lucide/svelte/icons/chevron-down';
    import Plus from '@lucide/svelte/icons/plus';
    import { Button } from '@sivir-ui/svelte/components/button';
    import { cn } from '@sivir-ui/svelte/utils';
    import StageIssues from './stage-issues.svelte';
    import type { StageOption, StageScene } from './stage-loop';
    import StageMenu from './stage-menu.svelte';
    import StageSidebar from './stage-sidebar.svelte';
    import { stagePresets } from './stage-theme';

    let {
        scene,
        class: className
    }: {
        scene: StageScene;
        class?: string;
    } = $props();

    const preset = $derived(stagePresets.find((option) => option.slug === scene.theme));
    const open = $derived(scene.menu === 'theme');
    const items = $derived(
        stagePresets.map((option) => ({
            target: `theme-${option.slug}` as const,
            label: option.name,
            selected: scene.theme === option.slug
        }))
    );

    function swatchOf(target: StageOption) {
        return stagePresets.find((option) => target === `theme-${option.slug}`)?.swatch;
    }
</script>

<div
    class={cn(
        'flex flex-col overflow-hidden rounded-t-[var(--radius-xl)] bg-[var(--stage-surface)] text-foreground [--elevation-button-outline:inset_0_0_0_1px_var(--color-border)] [--size-touch:0px] shadow-[0_0_0_1px_var(--color-border),0_12px_40px_-16px_rgb(0_0_0/0.1)] dark:shadow-[0_0_0_1px_var(--color-border)] motion-reduce:transition-none! [&_[data-ui=badge]]:transition-none! [&_button]:transition-none! [&_button_*]:transition-none!',
        className
    )}
    style={preset?.style}
>
    <div
        class="relative z-10 flex h-[2.75rem] shrink-0 items-center gap-2 border-b border-border/70 bg-[var(--stage-rail)] pe-2 ps-4 text-label dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]"
    >
        <div class="me-3 flex gap-[0.375rem] max-sm:hidden">
            {#each [0, 1, 2] as dot (dot)}
                <span class="size-[0.625rem] rounded-full bg-foreground/[0.12]"></span>
            {/each}
        </div>
        <span class="text-foreground-muted max-sm:hidden">Sivir</span>
        <span class="text-foreground-muted/60 max-sm:hidden">/</span>
        <span class="[font-weight:var(--font-weight-label)] whitespace-nowrap">Release 0.4.6</span>

        <div class="ms-auto flex items-center gap-1.5">
            <div class="relative">
                <div data-target="theme-trigger">
                    <Button
                        variant="outline"
                        size="sm"
                        data-state={open ? 'open' : 'closed'}
                        class={cn(
                            '[font-size:var(--font-size-label)]',
                            scene.hovered === 'theme-trigger' && 'bg-secondary',
                            scene.pressed === 'theme-trigger' && 'scale-[0.98]'
                        )}
                    >
                        <span
                            class="[font-weight:var(--font-weight-label)] text-foreground-muted max-sm:hidden"
                            >Theme</span
                        >
                        <span class="grid justify-items-start">
                            {#each stagePresets as option (option.slug)}
                                <span
                                    class={cn(
                                        'col-start-1 row-start-1 transition-opacity! duration-200! motion-reduce:transition-none!',
                                        option.slug === scene.theme ? 'opacity-100' : 'opacity-0'
                                    )}
                                >
                                    {option.name}
                                </span>
                            {/each}
                        </span>
                        <ChevronDown class="size-3.5 text-foreground-muted" />
                    </Button>
                </div>
                <StageMenu {scene} {open} {items} class="w-[11rem]">
                    {#snippet mark(target)}
                        <span class="size-[0.875rem] shrink-0" style={swatchOf(target)}></span>
                    {/snippet}
                </StageMenu>
            </div>
            <Button size="sm" class="gap-1.5 [font-size:var(--font-size-label)] max-sm:hidden">
                <Plus class="size-3.5" />
                New issue
            </Button>
            <Button size="sm" aria-label="New issue" class="w-[1.625rem] px-0 sm:hidden">
                <Plus class="size-3.5" />
            </Button>
        </div>
    </div>
    <div class="flex min-h-0 flex-1">
        <StageSidebar />
        <StageIssues {scene} />
    </div>
</div>
