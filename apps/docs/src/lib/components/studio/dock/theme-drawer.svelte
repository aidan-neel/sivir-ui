<script lang="ts">
    import { builtInThemePresets } from '@sivir-ui/svelte/themes/builtin-presets';
    import { getStudio } from '#lib/studio/studio-state.svelte.js';
    import type { StudioDraft } from '#lib/studio/theme-draft.js';
    import ThemeThumbnail from './theme-thumbnail.svelte';

    const studio = getStudio();

    let replacement = $state.raw<{
        draft: StudioDraft;
        message: string;
    }>();

    const replaced = $derived(replacement?.draft === studio.draft ? replacement : undefined);

    function countChanges(count: number) {
        return count === 1 ? '1 change' : `${count} changes`;
    }

    function select(slug: string) {
        const message = studio.dirty
            ? `Replaced ${countChanges(studio.changeCount)} to ${studio.presetName}`
            : '';

        studio.selectPreset(slug);
        replacement = message
            ? {
                  draft: studio.draft,
                  message
              }
            : undefined;
    }

    function showSelected(row: HTMLElement) {
        const selected = row.querySelector('[aria-pressed=true]')?.parentElement;

        if (selected) {
            row.scrollLeft = selected.offsetLeft - (row.clientWidth - selected.offsetWidth) / 2;
        }
    }
</script>

{#snippet statusAction(label: string, onclick: () => void)}
    <button
        type="button"
        class="h-8 cursor-[var(--ui-cursor-interactive)] rounded-[10px] px-2.5 font-medium transition-colors duration-100 hover:bg-foreground/[0.06] focus-visible:shadow-[var(--focus-ring)] focus-visible:outline-none"
        {onclick}
    >
        {label}
    </button>
{/snippet}

<div class="flex flex-col gap-3">
    <div
        {@attach showSelected}
        class="relative -mx-4 -my-1 flex [scrollbar-width:none] gap-2.5 overflow-x-auto px-4 py-1"
    >
        {#each builtInThemePresets as preset (preset.slug)}
            <ThemeThumbnail
                theme={preset}
                selected={preset.slug === studio.base.slug}
                onSelect={() => {
                    select(preset.slug);
                }}
            />
        {/each}
    </div>
    {#if studio.dirty || replaced}
        <div
            class="sticky -bottom-2.5 -mx-4 -mb-2.5 flex min-h-8 items-center justify-between gap-3 bg-background px-4 pt-1 pb-2.5"
        >
            <span role="status" class="text-foreground-muted tabular-nums">
                {replaced?.message ??
                    `${countChanges(studio.changeCount)} from ${studio.presetName}`}
            </span>
            {#if replaced}
                {@render statusAction('Undo', () => studio.undo())}
            {:else}
                {@render statusAction('Reset', () => studio.reset())}
            {/if}
        </div>
    {/if}
</div>
